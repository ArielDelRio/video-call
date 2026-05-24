import {
  useVideoCall,
  useVideoCallDispatch,
} from "@/package/context/VideoCall/context";
import { Box, Typography } from "@mui/material";
import ScreenShareIcon from "@mui/icons-material/ScreenShare";
import { useEffect } from "react";

// import VideoPlayerCardStyles from "../../VideoPlayerCard/VideoPlayerCard.module.css";
// import ActiveSharedScreenStyles from "../ActiveSharedScreen.module.css";
import styles from "@/package/views/shared-screen/SharedScreenView.module.css";

interface VideoSharedScreenCurrentParticipantProps {
  isFullScreen: boolean;
}

export const VideoSharedScreenCurrentParticipant = ({
  isFullScreen,
}: VideoSharedScreenCurrentParticipantProps) => {
  const { shareScreenElementRef, currentParticipant, device } = useVideoCall();
  const { setViewMode } = useVideoCallDispatch();

  useEffect(() => {
    const startShareScreen = async () => {
      if (device.stream) {
        try {
          if (device.stream.isStartShareScreenWithVideoElement()) {
            await device.stream.startShareScreen(
              shareScreenElementRef?.current?.querySelector(
                `#share-screen-${currentParticipant?.userId}`
              )!
            );
          } else {
            await device.stream.startShareScreen(
              shareScreenElementRef?.current?.querySelector(
                `#share-screen-canvas-${currentParticipant?.userId}`
              )!
            );
          }
        } catch (error) {
          setViewMode({
            mode: "grid",
            activeSpeaker: undefined,
          });
        }
      }
    };

    if (!currentParticipant?.sharerOn) {
      startShareScreen();
    }

    return () => {
      if (currentParticipant?.sharerOn) {
        if (device.stream) {
          device.stream.stopShareScreen();
        }
      }
    };
  }, [currentParticipant?.sharerOn]);

  return (
    <Box
      className={`
        ${styles.sharedScreenVideoPlayerContainer} 
        ${styles.activeSharedScreenVideoPlayerCard}
        ${isFullScreen ? styles.sharedScreenFullscreen : ""}`}
    >
      <Box
        ref={shareScreenElementRef}
        sx={{
          display: "flex",
          width: "100%",
          height: "100%",
        }}
      >
        <>
          <video
            id={`share-screen-${currentParticipant?.userId}`}
            style={{
              width: "100%",
              height: "100%",
              aspectRatio: "16/9",
              objectFit: "contain",
            }}
          />

          <canvas
            id={`share-screen-canvas-${currentParticipant?.userId}`}
            style={{
              width: "100%",
              height: "100%",
              aspectRatio: "16/9",
              objectFit: "contain",
            }}
          />
        </>
      </Box>

      <Box
        sx={{
          position: "absolute",
          left: 5,
          bottom: 5,
          zIndex: 1,
          backgroundColor: "rgba(0, 0, 0, 0.5)",
          color: "white",
          borderRadius: "10px",
          display: "flex",
          alignItems: "center",
          gap: 1,
        }}
      >
        <ScreenShareIcon />
        <Typography variant="body2">
          {currentParticipant?.displayName} (You)
        </Typography>
      </Box>
    </Box>
  );
};
