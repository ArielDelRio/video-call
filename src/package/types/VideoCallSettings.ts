import { type ConnectionChangePayload } from "@zoom/videosdk";

export type Events = {
  onEndSession?: (reason?: ConnectionChangePayload["reason"]) => void;
};

export type VideoCallSettings = {
  events: Events;
};

export const defaultVideoCallSettings: VideoCallSettings = {
  events: {
    onEndSession: () => {},
  },
};
