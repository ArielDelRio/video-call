import { createContext, useContext } from "react";
import { State, VideoCallDispatch } from "./types";
import { INITIAL_STATE, VIDEO_CALL_DISPATCH } from "./constants";

export const VideoCallContext = createContext<State>(INITIAL_STATE);

export const VideoCallDispatchContext =
  createContext<VideoCallDispatch>(VIDEO_CALL_DISPATCH);

export function useVideoCall() {
  const context = useContext(VideoCallContext);
  if (!context)
    throw new Error("useVideoCall must be used within a VideoCallProvider");
  return context;
}

export function useVideoCallDispatch() {
  const context = useContext(VideoCallDispatchContext);
  if (!context)
    throw new Error(
      "useVideoCallDispatch must be used within a VideoCallProvider"
    );
  return context;
}
