import { useCallback, useReducer, useRef } from "react";
import { VideoCallContext, VideoCallDispatchContext } from "./context";
import { DEFAULT_CONFIG, INITIAL_STATE } from "./constants";
import { Alert, Notification, State } from "./types";
import { defaultVideoCallSettings, VideoCallSettings } from "@/package/types";
import { videoCallReducer } from "./reducer";

import { ZoomEventHandler } from "./handlers/zoomEvents";
import ZoomVideo, { ExecutedFailure } from "@zoom/videosdk";
import { SideBarProvider } from "../SideBar/provider";
import { FileTransferProvider } from "@/package/plugins/transfer_files";
import { Plugin } from "@/package/plugins/types";
import { ConditionalWrapper } from "@/package/components";

export const VideoCallProvider = ({
  children,
  config,
  plugins = [],
}: {
  children: React.ReactNode;
  config?: Partial<typeof DEFAULT_CONFIG>;
  plugins?: Plugin[];
}) => {
  const CONFIG = { ...DEFAULT_CONFIG, ...config };

  const [videoCall, dispatch] = useReducer(videoCallReducer, INITIAL_STATE);

  const videoCallRef = useRef<State>(videoCall);
  videoCallRef.current = videoCall;

  const zoomEventHandlerRef = useRef<ZoomEventHandler | null>(null);
  const shareScreenElementRef = useRef<HTMLDivElement>(null);

  const initializeVideoCall = async (
    videoCallSettings: VideoCallSettings = defaultVideoCallSettings
  ) => {
    const { events } = videoCallSettings;
    dispatch({ type: "SET_EVENTS", payload: events });
  };

  const joinSession = async ({
    videoSDKJWT,
    sessionName,
    userName,
    sessionPasscode,
  }: {
    videoSDKJWT: string;
    sessionName: string;
    userName: string;
    sessionPasscode?: string;
  }) => {
    if (
      !ZoomVideo.checkSystemRequirements().video ||
      !ZoomVideo.checkSystemRequirements().audio
    ) {
      setNotification({
        type: "error",
        message:
          "Your device does not meet the system requirements for video and audio.",
      });
      return;
    }

    await videoCall.client.init("en-US", "Global", {
      enforceMultipleVideos:
        CONFIG.featuresOptions.video.enforceMultipleVideos &&
        !window.crossOriginIsolated,
      enforceVirtualBackground: false,

      patchJsMedia: true,
      stayAwake: true,
      leaveOnPageUnload: true,
    });

    if (!zoomEventHandlerRef.current) {
      zoomEventHandlerRef.current = new ZoomEventHandler(
        videoCall.client,
        dispatch,
        () => videoCallRef.current
      );

      zoomEventHandlerRef.current?.subscribeToEvents();
    }

    try {
      dispatch({
        type: "SET_SESSION",
        payload: videoCall.client.getSessionInfo(),
      });

      await videoCall.client.join(
        sessionName,
        videoSDKJWT,
        userName,
        sessionPasscode
      );

      const mediaStream = await videoCall.client.getMediaStream();
      mediaStream.enableBackgroundNoiseSuppression(true);
      mediaStream.startAudio({
        mute: true,
      });

      dispatch({
        type: "SET_SESSION",
        payload: videoCall.client.getSessionInfo(),
      });
    } catch (error) {
      const err = error as ExecutedFailure;

      setNotification({
        type: "error",
        message: `Failed to join the session: ${err.reason} `,
      });

      dispatch({
        type: "SET_SESSION",
        payload: undefined,
      });
    }
  };

  const leaveSession = async () => {
    const { currentParticipant, client } = videoCallRef.current;

    await client.leave(currentParticipant?.isHost ?? false);
    await ZoomVideo.destroyClient();

    if (zoomEventHandlerRef.current) {
      zoomEventHandlerRef.current.unsubscribeFromEvents();
      zoomEventHandlerRef.current = null;
    }
  };

  const setAlert = useCallback((alert: Alert) => {
    dispatch({ type: "SET_ALERT", payload: alert });
  }, []);

  const clearAlert = useCallback(() => {
    dispatch({ type: "CLEAR_ALERT" });
  }, []);

  const setNotification = useCallback((notification: Notification) => {
    dispatch({ type: "SET_NOTIFICATION", payload: notification });
  }, []);

  const clearNotification = useCallback(() => {
    dispatch({ type: "CLEAR_NOTIFICATION" });
  }, []);

  const setViewMode = (viewMode: State["viewMode"]) => {
    if (viewMode.mode === "custom" && !viewMode.viewComponent) {
      dispatch({
        type: "SET_NOTIFICATION",
        payload: {
          type: "error",
          message: "Custom view mode requires a view component.",
        },
      });
      return;
    }

    if (
      !["grid"].includes(viewMode.mode) &&
      viewMode.activeSpeaker === undefined
    ) {
      dispatch({
        type: "SET_NOTIFICATION",
        payload: {
          type: "error",
          message: "Please select a viewer to switch to this view mode.",
        },
      });
    }

    dispatch({
      type: "SET_VIEW_MODE",
      payload: viewMode,
    });
  };

  const setWidgetView = (widgetView: State["widgetView"]) => {
    dispatch({
      type: "SET_WIDGET_VIEW",
      payload: widgetView,
    });
  };

  return (
    <SideBarProvider>
      <VideoCallContext.Provider
        value={{ ...videoCall, shareScreenElementRef }}
      >
        <VideoCallDispatchContext.Provider
          value={{
            initializeVideoCall,
            setAlert,
            clearAlert,
            setNotification,
            clearNotification,
            joinSession,
            leaveSession,
            setViewMode,
            setWidgetView,
          }}
        >
          <ConditionalWrapper
            condition={plugins.some((p) => p.name === "file-transfer")}
            wrapper={(c) => <FileTransferProvider>{c}</FileTransferProvider>}
          >
            {children}
          </ConditionalWrapper>
        </VideoCallDispatchContext.Provider>
      </VideoCallContext.Provider>
    </SideBarProvider>
  );
};

export default VideoCallProvider;
