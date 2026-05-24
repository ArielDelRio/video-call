import { Alert, Box, Collapse, IconButton } from "@mui/material";
import { useEffect, useState } from "react";
import CloseIcon from "@mui/icons-material/Close";
import { log } from "../../../utils";
import { useVideoCall } from "@/package/context/VideoCall/context";

interface AlertState {
  open: boolean;
  severity: "error" | "warning" | "info" | "success";
  message?: string;
}

export const AlertSnackBar = () => {
  const { alert: videoCallAlert } = useVideoCall();

  const [alert, setAlert] = useState<AlertState>({
    open: false,
    severity: "info",
    message: "",
  });

  useEffect(() => {
    if (videoCallAlert) {
      setAlert({
        open: true,
        severity: videoCallAlert.type,
        message: videoCallAlert.message,
      });
      if (videoCallAlert.type === "error") {
        log("error", videoCallAlert);
      }
    } else {
      setAlert({ open: false, severity: "info", message: "" });
    }
  }, [videoCallAlert]);

  return (
    <Box position={"relative"} zIndex={1000}>
      <Collapse
        in={alert.open}
        sx={{ position: "absolute", bottom: "0", width: "100%" }}
      >
        <Alert
          elevation={3}
          sx={{
            borderTopLeftRadius: 8,
            borderTopRightRadius: 8,
          }}
          severity={alert.severity}
          variant="filled"
          action={
            <IconButton
              aria-label="close"
              color="inherit"
              size="small"
              onClick={() => {
                setAlert({ ...alert, open: false });
              }}
            >
              <CloseIcon fontSize="inherit" />
            </IconButton>
          }
        >
          {alert.message}
        </Alert>
      </Collapse>
    </Box>
  );
};
