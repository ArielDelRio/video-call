import { createContext, useContext } from "react";
import { Handlers } from "./types";

export const VideoCallHandlersContext = createContext<Handlers | undefined>(
  undefined
);

export const useVideoCallHandlers = () => {
  const context = useContext(VideoCallHandlersContext);
  if (!context) {
    throw new Error(
      "useVideoCallHandlers must be used within VideoCallHandlersContext.Provider"
    );
  }
  return context;
};
