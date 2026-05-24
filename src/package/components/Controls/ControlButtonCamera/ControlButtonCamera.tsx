import {
  IconButton,
  ButtonGroup,
  Menu,
  MenuItem,
  useTheme,
} from "@mui/material";
import { ArrowDropDown, Videocam, VideocamOff } from "@mui/icons-material";
import { useEffect, useState } from "react";
import {
  useVideoCall,
  useVideoCallDispatch,
} from "@/package/context/VideoCall/context";

export const ControlButtonCamera = () => {
  const { device, currentParticipant } = useVideoCall();
  const { setNotification } = useVideoCallDispatch();
  const theme = useTheme();

  const [activeCamera, setActiveCamera] = useState("default");

  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);

  const handleMenuOpen = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleOptionSelect = (cameraDeviceId: string) => {
    if (activeCamera !== cameraDeviceId) {
      try {
        device.stream?.switchCamera(cameraDeviceId);
        setActiveCamera(cameraDeviceId);
      } catch (error) {
        setNotification({
          message: "Failed to switch camera",
          type: "error",
          autoHideDuration: 3000,
        });
      }
    }
    handleMenuClose();
  };

  const handleToggleVideo = async () => {
    if (!currentParticipant) {
      return;
    }

    if (currentParticipant.bVideoOn) {
      await device.stream?.stopVideo();
    } else {
      try {
        await device.stream?.startVideo();
      } catch (error: any) {
        if (
          error.name === "NotAllowedError" ||
          error.name === "NotFoundError"
        ) {
          setNotification({
            message:
              "Camera access was blocked. Please enable it manually in your browser settings and refresh the page.",
            type: "error",
          });
          return;
        }

        setNotification({
          message: `Failed to start video: ${error.message}.`,
          type: "error",
        });
      }
    }
  };

  useEffect(() => {
    if (
      device.activeCamera === "user" ||
      device.activeCamera === "environment"
    ) {
      // If the active camera is set to 'user' or 'environment' is a mobile device, just keep the selected active camera
      // This is because the mobile device always uses 'user' or 'environment' as the device.activeCamera, but device.cameras will contain different information
      // Example: device.cameras = [{ deviceId: "123xxx...", label: "Front Camera" }, { deviceId: "234xx..", label: "Back Camera", }]
      //          device.activeCamera will be "user" or "environment"

      return;
    }

    if (activeCamera !== device.activeCamera) {
      setActiveCamera(device.activeCamera);
    }
  }, [device.activeCamera]);

  return (
    <>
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
          color={currentParticipant?.bVideoOn ? "primary" : "default"}
          sx={{
            borderRight: `1px solid ${theme.palette.divider}`,
            borderRadius: 0,
          }}
        >
          {currentParticipant?.bVideoOn ? <Videocam /> : <VideocamOff />}
        </IconButton>

        <IconButton
          onClick={handleMenuOpen}
          color={"default"}
          sx={{
            borderRight: `1px solid ${theme.palette.divider}`,
            borderRadius: 0,
          }}
          disabled={!device.cameras.length}
        >
          <ArrowDropDown />
        </IconButton>
      </ButtonGroup>

      <Menu anchorEl={anchorEl} open={open} onClose={handleMenuClose}>
        {device.cameras.map((camera, index) => (
          <MenuItem
            key={camera.deviceId}
            onClick={() => handleOptionSelect(camera.deviceId)}
            selected={
              ((!activeCamera || activeCamera === "default") && index === 0) ||
              activeCamera === camera.deviceId
            }
          >
            {camera.label || "Camera"}
          </MenuItem>
        ))}
      </Menu>
    </>
  );
};
