import { Box, useTheme } from "@mui/material";
import { useVideoCall } from "@/package/context/VideoCall/context";
import { SharedScreenView } from "@/package/views/shared-screen/SharedScreenView";
import { GridView } from "@/package/views/grid/GridView";
import { SpeakerView } from "@/package/views/speaker/SpeakerView";
import { FullScreenView } from "@/package/views/fullscreen/FullScreenView";
import styles from "./SessionVideoContainer.module.css";

export const SessionVideoContainer = () => {
  const { viewMode } = useVideoCall();
  const theme = useTheme();

  return (
    <Box
      className={styles.container}
      sx={{
        backgroundColor: theme.palette.mode === "dark" ? "#121212" : "#eaeaea",
        backdropFilter: "blur(4px)",
      }}
    >
      {viewMode.mode === "grid" && (viewMode.viewComponent ?? <GridView />)}
      {viewMode.mode === "speaker" &&
        (viewMode.viewComponent ?? <SpeakerView />)}
      {viewMode.mode === "fullscreen" &&
        (viewMode.viewComponent ?? <FullScreenView />)}
      {viewMode.mode === "share-screen" &&
        (viewMode.viewComponent ?? <SharedScreenView />)}
      {viewMode.mode === "custom" && viewMode.viewComponent}
    </Box>
  );
};
