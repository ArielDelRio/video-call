import { Contact } from "@/package/types";
import { State, VideoCallDispatch } from "./types";
import ZoomVideo from "@zoom/videosdk";

export const ZOOM_CLIENT = ZoomVideo.createClient();

export const INITIAL_STATE: State = {
  client: ZOOM_CLIENT,
  device: {
    stream: null,
    cameras: [],
    microphones: [],
    audioSpeakers: [],
    activeCamera: "",
    activeMic: "",
    activeSpeaker: "",
  },

  participants: [],
  activeSpeakers: [],
  contact: new Contact({ identity: "" }),
  viewMode: {
    mode: "grid",
    barsState: {
      mode: "shown",
    },
  },
  events: {},
  widgetView: {
    view: "active",
    viewComponent: undefined,
    context: {},
  },
};

export const VIDEO_CALL_DISPATCH: VideoCallDispatch = {
  initializeVideoCall: () => {},
  setAlert: () => {},
  clearAlert: () => {},
  setNotification: () => {},
  clearNotification: () => {},
  // openPreview: () => {},
  joinSession: async () => {
    throw new Error("joinSession is not implemented");
  },
  leaveSession: () => {},
  setViewMode: () => {},
  setWidgetView: () => {},
};

export const DEFAULT_CONFIG = {
  //: CustomizationOptions = {
  videoSDKJWT: "",
  userName: "",
  sessionName: "",
  sessionPasscode: "",
  featuresOptions: {
    video: {
      enable: true,
      enforceMultipleVideos: true,
    },
    audio: {
      enable: true,
      backgroundNoiseSuppression: true,
      syncButtonsOnHeadset: true,
    },
    share: { enable: true },
    chat: {
      enable: false,
      enableEmoji: false,
    },
    users: {
      enable: true,
    },
    settings: {
      enable: true,
    },
    invite: {
      enable: false,
    },
    theme: {
      enable: true,
      defaultTheme: "dark",
    },
    viewMode: {
      enable: true,
      defaultViewMode: "gallery", // as SuspensionViewType,
      viewModes: ["speaker", "gallery"], // as SuspensionViewType[],
    },
    phone: {
      enable: true,
    },
    preview: {
      enable: false,
      isAllowModifyName: false,
    },
    feedback: {
      enable: false,
    },
    troubleshoot: {
      enable: false,
    },
    caption: {
      enable: false,
    },
    subsession: {
      enable: false,
    },
    leave: {
      enable: true,
    },
    virtualBackground: {
      enable: true,
      virtualBackgrounds: [
        {
          url: "https://images.unsplash.com/photo-1715490187538-30a365fa05bd?q=80&w=1945&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
          displayName: "Default Background",
        },
      ],
      allowVirtualBackgroundUpload: true,
      enforceVirtualBackground: true,
    },
    header: {
      enable: true,
    },
    footer: {
      enable: true,
    },
    screenshot: {
      video: {
        enable: false,
      },
      share: {
        enable: false,
      },
    },
  },
};
