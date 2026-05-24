import { alpha, IconButton, useTheme } from "@mui/material";
import {
  useVideoCall,
  useVideoCallDispatch,
} from "@/package/context/VideoCall/context";
import CloseFullscreenIcon from "@mui/icons-material/CloseFullscreen";
import OpenInFullIcon from "@mui/icons-material/OpenInFull";

interface VideoPlayerCardFullScreenButtonProps {
  participantId?: number;
}

export const VideoPlayerCardFullScreenButton = ({
  participantId,
}: VideoPlayerCardFullScreenButtonProps) => {
  const { viewMode } = useVideoCall();
  const { setViewMode } = useVideoCallDispatch();
  const theme = useTheme();

  const handleToggleFullScreenMode = (
    e: React.MouseEvent<HTMLButtonElement, MouseEvent>
  ) => {
    e.stopPropagation();

    if (viewMode.mode === "fullscreen") {
      setViewMode({
        mode: "grid",
        activeSpeaker: undefined,
      });
    } else {
      setViewMode({
        mode: "fullscreen",
        activeSpeaker: participantId,
        barsState: {
          mode: "auto",
        },
      });
    }
  };

  return (
    <IconButton
      onClick={handleToggleFullScreenMode}
      sx={{
        backgroundColor: alpha(theme.palette.grey[800], 0.5),
        backdropFilter: "blur(6px)",
        color: theme.palette.common.white,
        p: 0.5,
        borderRadius: 2,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        boxShadow: theme.shadows[2],
        transition: "all 0.3s ease",
        [theme.breakpoints.down("sm")]: {
          p: 0.25,
          "& svg": {
            fontSize: "1.5rem",
          },
        },
        "&:hover": {
          backgroundColor: theme.palette.grey[900],
          backdropFilter: "none",
          opacity: 1,
        },
      }}
    >
      {viewMode.mode === "fullscreen" ? (
        <CloseFullscreenIcon />
      ) : (
        <OpenInFullIcon />
      )}
    </IconButton>
  );
};
