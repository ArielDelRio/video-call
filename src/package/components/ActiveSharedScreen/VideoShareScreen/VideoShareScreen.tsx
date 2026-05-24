import {
  useVideoCall,
  useVideoCallDispatch,
} from "@/package/context/VideoCall/context";
import { Box, IconButton, Typography } from "@mui/material";
import { ParticipantPropertiesPayload } from "@zoom/videosdk";
import ScreenShareIcon from "@mui/icons-material/ScreenShare";
import { useEffect, useRef } from "react";
import { CloseFullscreen, OpenInFull } from "@mui/icons-material";

interface VideoShareScreenProps {
  participant: ParticipantPropertiesPayload;
  isFullScreen: boolean;
  setIsFullScreen: React.Dispatch<React.SetStateAction<boolean>>;
  className?: string;
}

export const VideoShareScreen = ({
  participant,
  isFullScreen,
  setIsFullScreen,
  className = "",
}: VideoShareScreenProps) => {
  const { device, viewMode } = useVideoCall();
  const { setViewMode } = useVideoCallDispatch();

  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (participant.sharerOn) {
      startShareView(participant.userId);
    } else {
      stopShareView();
      setViewMode({ mode: "grid" });
    }
    return () => {
      stopShareView();
    };
  }, [participant]);

  const handleFullScreenToggle = () => {
    if (!isFullScreen) {
      setViewMode({
        ...viewMode,
        barsState: {
          mode: "auto",
        },
      });
    }
    setIsFullScreen((prev) => !prev);
  };

  const startShareView = (sharingUserIdToView: number) => {
    try {
      const activeShareUserId = device.stream?.getActiveShareUserId();

      if (!canvasRef.current || !activeShareUserId) {
        return;
      }

      device.stream?.startShareView(canvasRef.current, activeShareUserId);
      device.stream?.switchShareView(sharingUserIdToView);
    } catch (error) {
      console.error("Error starting share view:", error);
    }
  };

  const stopShareView = () => {
    try {
      device.stream?.stopShareView();
    } catch (error) {
      console.error("Error stopping share view:", error);
    }
  };

  return (
    <Box className={`${className}`}>
      <Box
        sx={{
          position: "absolute",
          right: 5,
          top: 5,
          zIndex: 1,
        }}
      >
        <IconButton
          onClick={handleFullScreenToggle}
          sx={{
            backgroundColor: "rgba(0, 0, 0, 0.5)",
            color: "white",
            py: 0.5,
            borderRadius: "10px",
            display: "flex",
            alignItems: "center",
            gap: 1,
            transition: "background-color 0.3s ease",
            "&:hover": {
              backgroundColor: "rgba(0, 0, 0, 0.7)",
            },
          }}
          className="video-player-card-fullscreen-button"
        >
          {isFullScreen ? <CloseFullscreen /> : <OpenInFull />}
        </IconButton>
      </Box>
      <Box
        sx={{
          width: "100%",
          height: "100%",
          display: participant.sharerOn ? "flex" : "none",
        }}
      >
        <canvas
          ref={canvasRef}
          id={`share-screen-canvas`}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "contain",
            aspectRatio: "16/9",
          }}
        />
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
        <Typography variant="body2">{participant.displayName}</Typography>
      </Box>
    </Box>
  );
};
