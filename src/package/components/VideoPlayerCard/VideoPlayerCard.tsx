import { Box, useTheme } from "@mui/material";
import { ParticipantPropertiesPayload } from "@zoom/videosdk";
import { PropsWithChildren } from "react";
import { VideoSlot } from "./VideoSlot/VideoSlot";
import { VideoPlayerCardActionInfo } from "./VideoPlayerCardActionInfo/VideoPlayerCardActionInfo";
import { VideoPlayerCardMenu } from "./VideoPlayerCardMenu/VideoPlayerCardMenu";
import { useVideoCall } from "@/package/context/VideoCall/context";
import { VideoPlayerCardFullScreenButton } from "./VideoPlayerCardFullScreenButton/VideoPlayerCardFullScreenButton";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import { VideoPlayerSharedScreenButton } from "./VideoPlayerSharedScreenButton/VideoPlayerSharedScreenButton";
import styles from "./VideoPlayerCard.module.css";
export interface VideoPlayerCardProps extends PropsWithChildren {
  participant: ParticipantPropertiesPayload;
  onClick?: (participant: ParticipantPropertiesPayload) => void;
  className?: string;
  slots?: {
    actionInfo?: React.ReactNode;
    menu?: React.ReactNode;
    fullScreenButton?: React.ReactNode;
  };
}

export const VideoPlayerCard = ({
  participant,
  onClick,
  className,
  slots,
}: VideoPlayerCardProps) => {
  const { activeSpeakers } = useVideoCall();
  const theme = useTheme();

  const isActiveSpeaker = activeSpeakers.some(
    (speaker) => speaker.userId === participant.userId
  );

  return (
    <Box
      onClick={() => onClick?.(participant)}
      className={`${styles.videoPlayerCardContainer} ${className}`}
      sx={{
        cursor: onClick ? "pointer" : "default",
        backgroundColor: participant.bVideoOn
          ? "transparent"
          : theme.palette.mode === "dark"
          ? "#2a2a2a"
          : "#f0f0f0",
        boxShadow: isActiveSpeaker
          ? `0 0 0 3px ${theme.palette.success.main}`
          : theme.shadows[1],
        outline: isActiveSpeaker
          ? `2px solid ${theme.palette.success.main}`
          : "none",
      }}
    >
      <Box
        sx={{
          position: "absolute",
          right: 5,
          top: 5,
          zIndex: 1,
        }}
      >
        {slots?.fullScreenButton ?? (
          <VideoPlayerCardFullScreenButton participantId={participant.userId} />
        )}
      </Box>

      <Box
        sx={{
          position: "absolute",
          left: 5,
          bottom: 5,
          zIndex: 1,
        }}
      >
        {slots?.actionInfo ?? (
          <VideoPlayerCardActionInfo
            participant={participant}
            isActiveSpeaker={isActiveSpeaker}
          />
        )}
      </Box>

      <Box
        sx={{
          position: "absolute",
          right: 5,
          bottom: 5,
          zIndex: 1,
          display: "flex",
          flexDirection: "column",
          gap: 0.5,
        }}
      >
        {slots?.menu ?? (
          <>
            <VideoPlayerSharedScreenButton participant={participant} />
            <VideoPlayerCardMenu participant={participant} />
          </>
        )}
      </Box>

      {/* Show placeholder when video is off */}
      {!participant?.bVideoOn && (
        <Box
          sx={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
          }}
        >
          <AccountCircleIcon
            sx={{
              fontSize: { xs: 64, sm: 80 },
              color: theme.palette.text.disabled,
            }}
          />
        </Box>
      )}

      <VideoSlot
        userId={participant.userId}
        bVideoOn={participant?.bVideoOn!!}
      />
    </Box>
  );
};
