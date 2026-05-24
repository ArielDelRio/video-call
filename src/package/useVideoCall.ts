import {
  useVideoCall as _useVideoCall,
  useVideoCallDispatch,
} from "./context/VideoCall/context";

export const useVideoCall = () => {
  const {
    client,
    contact,
    session,
    connection,
    viewMode,
    currentParticipant,
    participants,
    device,
    commandChannel,
    widgetView,
  } = _useVideoCall();

  const {
    joinSession: _joinSession,
    leaveSession,
    setViewMode,
    setNotification,
    setWidgetView,
    setAlert,
  } = useVideoCallDispatch();

  const joinSession = async ({
    videoSDKJWT,
    userName,
    sessionName,
    sessionPasscode,
  }: {
    videoSDKJWT: string;
    userName: string;
    sessionName: string;
    sessionPasscode?: string;
  }) => {
    try {
      if (!videoSDKJWT) {
        throw new Error("videoSDKJWT is required");
      }

      if (!userName) {
        throw new Error("user name is required");
      }

      if (!sessionName) {
        throw new Error("session name is required");
      }

      await _joinSession({
        videoSDKJWT,
        userName,
        sessionName,
        sessionPasscode,
      });
    } catch (error) {
      const err = error as Error;
      setAlert({
        type: "error",
        message: `Failed to join the session.`,
      });
      throw new Error(`Failed to join the session: ${err.message}`);
    }
  };

  const prepareSession = async ({
    sessionName,
    sessionPasscode,
  }: {
    sessionName: string;
    sessionPasscode?: string;
  }) => {
    setWidgetView({
      view: "create-join-session",
      context: {
        sessionName,
        sessionPasscode,
        tabValue: 1,
      },
    });
  };

  return {
    client,
    contact,
    session,
    connection,
    currentParticipant,
    participants,
    viewMode,
    device,
    commandChannel,
    widgetView,
    joinSession,
    leaveSession,
    setViewMode,
    setNotification,
    setWidgetView,
    prepareSession,
  };
};
