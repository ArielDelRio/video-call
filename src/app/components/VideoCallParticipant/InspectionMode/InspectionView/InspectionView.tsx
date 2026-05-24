import styles from "./InspectionView.module.css";
import { useState } from "react";
import {
  convertBase64ToBlob,
  getPhotoUriByCanvas,
  getPhotoUriByImageCapture,
} from "../utils/capture";
import { Box, Typography } from "@mui/material";
import {
  useVideoCall,
  VideoPlayerCard,
  VideoPlayerContainer,
  Listener,
  useChatSendFiles,
  useCommandChannelOnMessage,
  useCommandChannelSendMessage,
} from "@/package";

export const InspectionView = () => {
  const { currentParticipant, setNotification } = useVideoCall();
  const [captureCountdown, setCaptureCountdown] = useState<number | null>(null);
  const { sendCommand } = useCommandChannelSendMessage();
  const { sendFiles } = useChatSendFiles();

  const onCapturePhoto: Listener["handler"] = async (_payload, raw) => {
    if (!currentParticipant?.bVideoOn) {
      setNotification({
        type: "warning",
        message: "Please turn on the camera to take a photo.",
      });
      return;
    }

    try {
      let photoUri: string | undefined;

      const videoPlayerEl = document.querySelector(
        `video-player[node-id="${currentParticipant?.userId}"]`
      );
      const videoEl = videoPlayerEl?.querySelector("video");

      setCaptureCountdown(3);

      const countdown = [3, 2, 1];
      for (let i = 0; i < countdown.length; i++) {
        await new Promise((resolve) => {
          setTimeout(() => {
            setCaptureCountdown(countdown[i + 1] ?? null);
            resolve(true);
          }, 1000);
        });
      }

      if (!photoUri) {
        if ("ImageCapture" in window) {
          photoUri = await getPhotoUriByImageCapture(
            videoEl?.srcObject as MediaStream
          );
        }
      }

      if (!photoUri) {
        photoUri = getPhotoUriByCanvas(videoEl as HTMLVideoElement);
      }

      if (!photoUri) {
        throw new Error("Could not capture photo");
      }

      const blob = await convertBase64ToBlob(photoUri);
      const file = new File([blob], `photo-${Date.now()}.png`, {
        type: "image/png",
      });

      await sendCommand(
        "capture-photo-response",
        { status: "success" },
        Number(raw.senderId)
      );

      await sendFiles([file], Number(raw.senderId));
    } catch (error) {
      const errorMessage = new Error(error as string);
      console.log("Error capturing photo:", error);
      setNotification({
        message: `Error taking photo ${errorMessage.message}`,
        type: "error",
      });
    }
  };

  useCommandChannelOnMessage([
    {
      type: "capture-photo",
      handler: onCapturePhoto,
    },
  ]);

  return (
    <VideoPlayerContainer
      className={`${styles.fullScreenVideoPlayerContainer} `}
    >
      <VideoPlayerCard
        className={`${styles.fullScreenVideoPlayerCard}`}
        participant={currentParticipant!}
        slots={{
          fullScreenButton: <></>,
          menu: <></>,
        }}
      />

      {captureCountdown !== null && (
        <Box
          sx={{
            position: "absolute",
            inset: 0,
            backgroundColor: "rgba(0, 0, 0, 0.5)",
            zIndex: 9999,
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            pointerEvents: "none",
          }}
        >
          <Typography
            variant="h1"
            sx={{
              color: "#fff",
              fontWeight: "bold",
              fontSize: { xs: "3rem", sm: "6rem" },
              textShadow: "0 0 10px rgba(0,0,0,0.6)",
            }}
          >
            {captureCountdown}
          </Typography>
        </Box>
      )}
    </VideoPlayerContainer>
  );
};
