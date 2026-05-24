import { IconButton, useTheme } from "@mui/material";
import ScreenShareIcon from "@mui/icons-material/ScreenShare";
import StopScreenShareIcon from "@mui/icons-material/StopScreenShare";
import {
  useVideoCall,
  useVideoCallDispatch,
} from "@/package/context/VideoCall/context";

const isScreenSharingSupported = () =>
  !!(
    navigator.mediaDevices &&
    typeof navigator.mediaDevices.getDisplayMedia === "function"
  );

export const ControlShareScreen = () => {
  const { currentParticipant, viewMode, device } = useVideoCall();
  const { setViewMode } = useVideoCallDispatch();
  const theme = useTheme();

  const isSharingScreenCurrentParticipant =
    currentParticipant?.sharerOn &&
    viewMode.activeSpeaker === currentParticipant?.userId;

  const handleShareScreen = async () => {
    if (isSharingScreenCurrentParticipant) {
      await device.stream?.stopShareScreen();
      setViewMode({ mode: "grid" });
    } else {
      setViewMode({
        mode: "share-screen",
        activeSpeaker: currentParticipant?.userId,
      });
    }
  };

  if (!isScreenSharingSupported()) {
    return null;
  }

  return (
    <IconButton
      onClick={handleShareScreen}
      color={isSharingScreenCurrentParticipant ? "primary" : "default"}
      sx={{
        bgcolor: theme.palette.background.paper,
        boxShadow: theme.shadows[1],
        borderRadius: 2,
      }}
    >
      {isSharingScreenCurrentParticipant ? (
        <StopScreenShareIcon color="error" />
      ) : (
        <ScreenShareIcon />
      )}
    </IconButton>
  );
};
