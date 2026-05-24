import {
  useVideoCall,
  useVideoCallDispatch,
} from "@/package/context/VideoCall/context";
import { ContentCopy, Info, Share } from "@mui/icons-material";
import { Box, Icon, IconButton, Tooltip, Typography } from "@mui/material";

interface SessionInvitationIconProps {
  extraActions?: React.ReactNode;
  onInvite?: (invitationText: string) => void;
}

export const SessionInfoIcon = ({
  extraActions,
  onInvite,
}: SessionInvitationIconProps) => {
  const { session } = useVideoCall();
  const { setNotification } = useVideoCallDispatch();

  const invitationText = `Join my video session: ${
    session?.topic || "Untitled Session"
  }\nPasscode: ${session?.password || "None"}`;

  const handleDefaultShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: "Video Session Invitation",
          text: invitationText,
          url: window.location.href,
        });
        setNotification({
          message: "Session link shared successfully",
          type: "success",
        });
      } catch (error) {
        setNotification({
          message: "Failed to share session link",
          type: "error",
        });
      }
    } else {
      await navigator.clipboard.writeText(invitationText);
      setNotification({
        message: "Session link copied to clipboard",
        type: "success",
      });
    }
  };

  const handleCopy = async () => {
    await navigator.clipboard.writeText(invitationText);
    setNotification({
      message: "Session info copied to clipboard",
      type: "success",
    });
  };

  const handleShare = () => {
    if (onInvite) {
      onInvite(invitationText);
    } else {
      handleDefaultShare();
    }
  };

  return (
    <Tooltip
      title={
        <Box display="flex" flexDirection="column" gap={0.5}>
          <Box display="flex" flexDirection="row" alignItems="center" gap={1}>
            <Typography variant="body2" fontWeight="bold">
              Session Name:
            </Typography>
            <Typography variant="body2">{session?.topic}</Typography>
          </Box>

          {session?.password && (
            <Box display="flex" flexDirection="row" alignItems="center" gap={1}>
              <Typography variant="body2" fontWeight="bold">
                Passcode:
              </Typography>
              <Typography variant="body2">{session.password}</Typography>
            </Box>
          )}

          <Box
            display="flex"
            flexDirection="row"
            alignItems="center"
            justifyContent="flex-end"
            gap={1}
          >
            <IconButton size="small" onClick={handleCopy}>
              <ContentCopy fontSize="small" />
            </IconButton>
            <IconButton size="small" onClick={handleShare}>
              <Share fontSize="small" />
            </IconButton>
            {extraActions}
          </Box>
        </Box>
      }
      arrow
    >
      <Icon>
        <Info fontSize="small" />
      </Icon>
    </Tooltip>
  );
};
