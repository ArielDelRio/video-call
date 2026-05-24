import { useVideoCallDispatch } from "@/package/context/VideoCall/context";
import { CallEnd } from "@mui/icons-material";
import { IconButton, useTheme } from "@mui/material";

export const ControlLeaveSession = () => {
  const theme = useTheme();
  const { leaveSession } = useVideoCallDispatch();

  return (
    <IconButton
      aria-label="Leave session"
      onClick={leaveSession}
      color="error"
      sx={{
        border: `1px solid ${theme.palette.error.main}`,
        "&:hover": {
          bgcolor: theme.palette.error.main,
          color: theme.palette.getContrastText(theme.palette.error.main),
        },
        borderRadius: 2,
        color: theme.palette.error.main,
        bgcolor: theme.palette.background.paper,
        boxShadow: theme.shadows[1],
      }}
    >
      <CallEnd />
    </IconButton>
  );
};
