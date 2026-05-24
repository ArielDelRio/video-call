import {
  useVideoCall,
  useVideoCallDispatch,
} from "@/package/context/VideoCall/context";
import { ScreenShare } from "@mui/icons-material";
import {
  alpha,
  Badge,
  IconButton,
  keyframes,
  Tooltip,
  useTheme,
} from "@mui/material";
import { ParticipantPropertiesPayload } from "@zoom/videosdk";

interface VideoPlayerSharedScreenButtonProps {
  participant: ParticipantPropertiesPayload;
}

const pulseBorder = keyframes`
    0% {
        box-shadow: 0 0 0 0 rgba(76, 175, 80, 0.7);
    }
    50% {
        box-shadow: 0 0 10px 10px rgba(76, 175, 80, 0);
    }
    100% {
        box-shadow: 0 0 0 0 rgba(76, 175, 80, 0);
    }
 
`;

export const VideoPlayerSharedScreenButton = ({
  participant,
}: VideoPlayerSharedScreenButtonProps) => {
  const { currentParticipant } = useVideoCall();
  const { setViewMode } = useVideoCallDispatch();
  const theme = useTheme();

  const isCurrentParticipant =
    participant.userId === currentParticipant?.userId;

  const handleClickViewSharedScreen = (e: React.MouseEvent) => {
    e.stopPropagation();

    setViewMode({
      mode: "share-screen",
      activeSpeaker: participant.userId,
    });
  };

  if (!participant.sharerOn || isCurrentParticipant) {
    return null;
  }

  return (
    <Tooltip
      title={`View shared screen by ${participant.displayName}`}
      placement="top"
      arrow
    >
      <Badge
        overlap="circular"
        anchorOrigin={{ vertical: "top", horizontal: "right" }}
        variant="dot"
        color="error"
        sx={{
          "& .MuiBadge-dot": {
            height: 8,
            minWidth: 8,
          },
        }}
      >
        <IconButton
          aria-label="View shared screen"
          onClick={handleClickViewSharedScreen}
          sx={{
            transition: "all 0.3s ease",
            animation: `${pulseBorder} 2.4s ease-in-out infinite`,
            backgroundColor: alpha(theme.palette.grey[800], 0.5),
            backdropFilter: "blur(6px)",
            color: theme.palette.common.white,
            p: 0.5,
            borderRadius: 2,
            boxShadow: theme.shadows[2],
            border: `1px solid ${alpha(theme.palette.success.main, 0.6)}`,
            "&:hover": {
              backgroundColor: theme.palette.grey[900],
              backdropFilter: "none",
              opacity: 1,
            },
            [theme.breakpoints.down("sm")]: {
              p: 0.35,
              "& svg": {
                fontSize: "1.25rem",
              },
            },
          }}
        >
          <ScreenShare />
        </IconButton>
      </Badge>
    </Tooltip>
  );
};
