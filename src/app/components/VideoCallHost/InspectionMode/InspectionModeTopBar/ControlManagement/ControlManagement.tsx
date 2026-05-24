import {
  Listener,
  useCommandChannelOnMessage,
  useCommandChannelSendMessage,
  ParticipantPropertiesPayload,
} from "@/package";
import { ArrowDropDown, Videocam, VideocamOff } from "@mui/icons-material";
import {
  Box,
  ButtonGroup,
  IconButton,
  Menu,
  MenuItem,
  Typography,
  useTheme,
} from "@mui/material";
import { useState } from "react";

interface ControlManagementProps {
  participantToInspect: ParticipantPropertiesPayload;
}

export const ControlManagement = ({
  participantToInspect,
}: ControlManagementProps) => {
  const theme = useTheme();
  const [inspectionCameras, setInspectionCameras] = useState<{
    cameraLabels: string[];
    activeCameraLabel: string;
  }>({
    cameraLabels: [],
    activeCameraLabel: "",
  });
  const { sendCommand } = useCommandChannelSendMessage();

  // Handlers for command channel messages
  const onCamerasInspectionMode: Listener["handler"] = async (payload) => {
    setInspectionCameras({
      cameraLabels: payload.cameras,
      activeCameraLabel: payload.activeCamera || "",
    });
  };

  useCommandChannelOnMessage([
    {
      type: "cameras-inspection-mode",
      handler: onCamerasInspectionMode,
    },
  ]);

  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);

  const handleMenuOpen = async (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);

    await sendCommand(
      "request-cameras-inspection-mode",
      {},
      participantToInspect.userId
    );
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleToggleVideo = async () => {
    sendCommand("toggle-video", {}, participantToInspect.userId);
  };

  const handleOptionSelect = (cameraLabel: string) => {
    if (activeCameraLabel !== cameraLabel) {
      sendCommand(
        "switch-camera",
        { cameraLabel },
        participantToInspect.userId
      );
    }
    handleMenuClose();
  };

  const { cameraLabels, activeCameraLabel } = inspectionCameras;

  return (
    <>
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
        }}
      >
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            mr: 2,
          }}
        >
          <Typography variant="subtitle1" fontWeight="bold">
            Remote Camera Control
          </Typography>
          <Typography
            variant="caption"
            sx={{
              color: theme.palette.text.secondary,
              textAlign: "center",
              maxWidth: 240,
            }}
          >
            Manage the remote participant's camera during inspection mode.
          </Typography>
        </Box>
        <ButtonGroup
          variant="outlined"
          disableElevation
          sx={{
            borderRadius: 2,
            overflow: "hidden",
            bgcolor: theme.palette.background.paper,
            boxShadow: theme.shadows[1],
            alignItems: "center",
          }}
        >
          <IconButton
            onClick={handleToggleVideo}
            color={participantToInspect?.bVideoOn ? "primary" : "default"}
            sx={{
              borderRight: `1px solid ${theme.palette.divider}`,
              borderRadius: 0,
            }}
          >
            {participantToInspect?.bVideoOn ? <Videocam /> : <VideocamOff />}
          </IconButton>

          <IconButton
            onClick={handleMenuOpen}
            color={"default"}
            sx={{
              borderRight: `1px solid ${theme.palette.divider}`,
              borderRadius: 0,
            }}
            // disabled={!cameras.length}
          >
            <ArrowDropDown />
          </IconButton>
        </ButtonGroup>
      </Box>

      <Menu anchorEl={anchorEl} open={open} onClose={handleMenuClose}>
        {cameraLabels.length === 0 && (
          <MenuItem disabled>No cameras available</MenuItem>
        )}

        {cameraLabels.map((cameraLabel, index) => (
          <MenuItem
            key={cameraLabel}
            onClick={() => handleOptionSelect(cameraLabel)}
            selected={
              ((!activeCameraLabel || activeCameraLabel === "default") &&
                index === 0) ||
              activeCameraLabel === cameraLabel
            }
          >
            {cameraLabel || "Camera"}
          </MenuItem>
        ))}
      </Menu>
    </>
  );
};
