import { Contact, VideoCallSettings } from "@/package/types";
import type {
  ActiveSpeaker,
  CommandChannel,
  ConnectionChangePayload,
  ConnectionState,
  MediaDevice,
  ParticipantPropertiesPayload,
  Stream,
  VideoClient,
  CommandChannelMsg,
  ChatClient,
  ChatPrivilege,
  SessionInfo,
} from "@zoom/videosdk";

export type State = {
  connection?: ConnectionChangePayload;
  participants: Array<ParticipantPropertiesPayload>;
  currentParticipant?: ParticipantPropertiesPayload;
  activeSpeakers: Array<ActiveSpeaker>;
  shareScreenElementRef?: React.RefObject<HTMLDivElement>;
  device: {
    stream: typeof Stream | null;
    cameras: Array<MediaDevice>;
    backCamera?: MediaDevice;
    microphones: Array<MediaDevice>;
    audioSpeakers: Array<MediaDevice>;
    activeCamera: string;
    activeMic: string;
    activeSpeaker: string;
  };
  commandChannel?: CommandChannel;
  chatChannel?: ChatChannel;
  devicePermission?: {
    microphone: {
      state: "denied" | "granted" | "prompt";
    };
    camera: {
      state: "denied" | "granted" | "prompt";
    };
  };
  client: typeof VideoClient;
  session?: SessionInfo;
  contact: Contact;
  viewMode: {
    mode: "grid" | "speaker" | "fullscreen" | "share-screen" | "custom";
    viewComponent?: React.ReactNode;
    activeSpeaker?: number;
    barsState?: {
      mode: "shown" | "hidden" | "auto";
    };
  };
  widgetView: {
    view: WidgetViews;
    viewComponent?: React.ReactNode;
    context?: Record<string, any>;
  };

  // Alert and Notification state
  alert?: Alert;
  notification?: Notification;

  events: VideoCallSettings["events"];
};

export type Action =
  | { type: "SET_CONNECTION"; payload?: ConnectionChangePayload }
  | { type: "SET_PARTICIPANTS"; payload: Array<ParticipantPropertiesPayload> }
  | { type: "SET_CURRENT_PARTICIPANT"; payload?: ParticipantPropertiesPayload }
  | { type: "SET_ACTIVE_SPEAKERS"; payload: Array<ActiveSpeaker> }
  | { type: "SET_DEVICE"; payload: State["device"] }
  | { type: "SET_DEVICE_PERMISSION"; payload: State["devicePermission"] }
  | { type: "SET_SESSION"; payload?: SessionInfo }
  | { type: "SET_PERMISIONS"; payload: typeof VideoClient }
  | { type: "SET_CONTACT"; payload: Contact }
  | { type: "SET_VIEW_MODE"; payload: State["viewMode"] }
  | { type: "SET_ALERT"; payload: Alert }
  | { type: "CLEAR_ALERT" }
  | { type: "SET_NOTIFICATION"; payload?: Notification }
  | { type: "CLEAR_NOTIFICATION" }
  | {
      type: "RENDER_VIDEO";
      payload: { action: "Start" | "Stop"; userId: number };
    }
  | { type: "SET_EVENTS"; payload: VideoCallSettings["events"] }
  | { type: "SET_COMMAND_CHANNEL"; payload?: CommandChannel }
  | {
      type: "ADD_COMMAND_CHANNEL_MESSAGE";
      payload: CommandChannel["messages"][number];
    }
  | { type: "SET_CHAT_CHANNEL"; payload?: ChatChannel }
  | {
      type: "SET_WIDGET_VIEW";
      payload: State["widgetView"];
    };

export type VideoCallDispatch = {
  initializeVideoCall: (settings: VideoCallSettings) => void;
  setAlert: (alert: Alert) => void;
  clearAlert: () => void;
  setNotification: (notification: Notification) => void;
  clearNotification: () => void;
  joinSession: (params: {
    videoSDKJWT: string;
    sessionName: string;
    userName: string;
    sessionPasscode?: string;
  }) => Promise<void>;
  leaveSession: () => void;
  setViewMode: (viewMode: State["viewMode"]) => void;
  setWidgetView: (widgetView: State["widgetView"]) => void;
};

export type Alert = {
  message: string;
  context?: string;
  severity?: "critical" | "regular";
  type: "error" | "warning" | "info" | "success";
};

export type Notification = {
  anchorOrigin?: {
    vertical: "top" | "bottom";
    horizontal: "left" | "center" | "right";
  };
  autoHideDuration?: number;
  message: string;
  type: "success" | "error" | "warning" | "info";
};

export type CommandChannel = {
  client: typeof CommandChannel | null;
  status: ConnectionState;
  messages: Array<CommandChannelMsg>;
};

export type ChatChannel = {
  client: typeof ChatClient | null;
  privilege: ChatPrivilege;
};

export type WidgetViews = "active" | "create-join-session" | "on-video-call";
