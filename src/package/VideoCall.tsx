import "./app.css";

import { Handlers } from "./types";
import { createTheme, CssBaseline, ThemeProvider } from "@mui/material";
import {
  useVideoCall,
  useVideoCallDispatch,
} from "./context/VideoCall/context";
import { useEffect } from "react";
import { defaultVideoCallSettings, Events } from "./types/VideoCallSettings";
import { Main } from "./layouts/main";

export interface VideoCallProps {
  events?: Events;
  handlers?: Handlers;
  slots?: {
    topBar?: React.ReactNode;
    sideBar?: {
      fileTransferButton?: React.ReactNode;
      sideBarPanel?: React.ReactNode;
    };
  };
}

const darkTheme = createTheme({
  palette: {
    mode: "dark",
  },
});

const VideoCall = ({ events, handlers, slots }: VideoCallProps) => {
  const { session } = useVideoCall();
  const { initializeVideoCall } = useVideoCallDispatch();

  useEffect(() => {
    const videoCallSettings = {
      ...defaultVideoCallSettings,
      events: events || defaultVideoCallSettings.events,
    };

    initializeVideoCall(videoCallSettings);
  }, []);

  if (!session) {
    return null;
  }

  return (
    <ThemeProvider theme={darkTheme}>
      <CssBaseline />
      <Main handlers={handlers} slots={slots} />
    </ThemeProvider>
  );
};

export default VideoCall;
