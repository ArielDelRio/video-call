import {
  useVideoCall,
  useVideoCallDispatch,
} from "@/package/context/VideoCall/context";
import { Alert, Snackbar, SnackbarOrigin, Typography } from "@mui/material";

const defaultConfig: NotificationProps["config"] = {
  anchorOrigin: {
    vertical: "top",
    horizontal: "center",
  },
  autoHideDuration: 6000,
};

interface NotificationProps {
  config?: {
    anchorOrigin?: SnackbarOrigin | undefined;
    autoHideDuration?: number | null | undefined;
  };
}

export const Notification = ({ config = defaultConfig }: NotificationProps) => {
  const { notification } = useVideoCall();
  const { clearNotification } = useVideoCallDispatch();

  if (!notification) return null;

  return (
    <Snackbar
      open={!!notification}
      autoHideDuration={
        notification?.autoHideDuration || config.autoHideDuration
      }
      onClose={clearNotification}
      anchorOrigin={notification.anchorOrigin || config.anchorOrigin}
    >
      <Alert
        onClose={clearNotification}
        severity={notification?.type || "info"}
        variant="filled"
        sx={{
          display: "flex",
          alignItems: "center",
          gap: 1.5,
        }}
      >
        <Typography variant="body1" sx={{}}>
          {notification?.message}
        </Typography>
      </Alert>
    </Snackbar>
  );
};
