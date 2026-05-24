import { type VideoPlayer, type VideoPlayerContainer } from "@zoom/videosdk";
import { DetailedHTMLProps, DOMAttributes, HTMLAttributes } from "react";
type CustomElement<T> = Partial<T & DOMAttributes<T> & { children: any }>;

export { default as VideoCallProvider } from "./context/VideoCall/provider";
export { DEFAULT_CONFIG } from "./context/VideoCall/constants";
export * from "./components";
export * from "./types";
export * from "./utils";
export * from "./hooks";

export { VideoCallWidget } from "./VideoCallWidget/VideoCallWidget";
export { useVideoCall } from "./useVideoCall";
export { default as VideoCall } from "./VideoCall";

declare global {
  namespace JSX {
    interface IntrinsicElements {
      ["video-player"]: DetailedHTMLProps<
        HTMLAttributes<VideoPlayer>,
        VideoPlayer
      > & { class?: string };
      ["video-player-container"]: CustomElement<VideoPlayerContainer> & {
        class?: string;
      };
    }
  }
}
