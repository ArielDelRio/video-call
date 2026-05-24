import {
  useVideoCall,
  Listener,
  useCommandChannelOnMessage,
  useCommandChannelSendMessage,
  type ParticipantPropertiesPayload,
} from "@/package";
import { InspectionView } from "../InspectionView/InspectionView";
import { Box, Typography, useTheme } from "@mui/material";
import { useState } from "react";

export const InspectionModeTopBar = () => {
  const theme = useTheme();
  const {
    setViewMode,
    currentParticipant,
    device,
    participants,
    setNotification,
  } = useVideoCall();
  const { sendCommand } = useCommandChannelSendMessage();
  const [inspectionMode, setInspectionMode] = useState<{
    isActive: boolean;
    inspectionHost: ParticipantPropertiesPayload | null;
  }>({
    isActive: false,
    inspectionHost: null,
  });
  const [activeCameraId, setActiveCameraId] = useState("");

  // Handlers for command channel messages
  const onStartInspectionMode: Listener["handler"] = async (_payload, raw) => {
    const inspectionHost = participants.find(
      (p) => p.userId === Number(raw.senderId)
    );

    if (!inspectionHost) {
      throw new Error("Inspection host not found");
    }

    setViewMode({
      mode: "custom",
      activeSpeaker: currentParticipant?.userId,
      barsState: {
        mode: "auto",
      },
      viewComponent: <InspectionView />,
    });

    setInspectionMode({
      isActive: true,
      inspectionHost,
    });

    const cameras = device?.cameras?.map((camera) => camera.label) || [];
    const activeCamera = device?.cameras?.find(
      (camera) => camera.deviceId === activeCameraId
    );

    sendCommand(
      "cameras-inspection-mode",
      {
        cameras,
        activeCamera,
      },
      inspectionHost.userId
    );
  };

  const onStopInspectionMode: Listener["handler"] = async () => {
    setViewMode({
      mode: "grid",
    });
    setInspectionMode({
      isActive: false,
      inspectionHost: null,
    });
  };

  const onToggleVideo: Listener["handler"] = async () => {
    if (currentParticipant?.bVideoOn) {
      await device.stream?.stopVideo();
    } else {
      await device.stream?.startVideo();
    }
  };

  const onSwitchCamera: Listener["handler"] = async (payload: {
    cameraLabel: string;
  }) => {
    const camera = device?.cameras?.find(
      (cam) => cam.label === payload.cameraLabel
    );

    if (activeCameraId !== camera?.deviceId) {
      try {
        await device.stream?.switchCamera(camera?.deviceId || "");
        setActiveCameraId(camera?.deviceId || "");
      } catch (error) {
        console.error("Failed to switch camera:", error);
      }
    }
  };

  const onRequestCamerasInspectionMode: Listener["handler"] = async (
    _payload,
    raw
  ) => {
    try {
      const cameras = device?.cameras?.map((camera) => camera.label) || [];
      const activeCamera =
        device?.cameras?.find((camera) => camera.deviceId === activeCameraId)
          ?.label || "";

      await sendCommand(
        "cameras-inspection-mode",
        {
          cameras,
          activeCamera,
        },
        inspectionMode.inspectionHost?.userId || Number(raw.senderId)
      );
    } catch (error) {
      setNotification({
        type: "error",
        message: "Failed to request cameras inspection mode.",
      });
    }
  };

  useCommandChannelOnMessage([
    {
      type: "start-inspection-mode",
      handler: onStartInspectionMode,
    },
    {
      type: "stop-inspection-mode",
      handler: onStopInspectionMode,
    },
    {
      type: "toggle-video",
      handler: onToggleVideo,
    },
    {
      type: "switch-camera",
      handler: onSwitchCamera,
    },
    {
      type: "request-cameras-inspection-mode",
      handler: onRequestCamerasInspectionMode,
    },
  ]);

  return (
    <>
      {inspectionMode.isActive && (
        <Box
          sx={{
            width: "100%",
            backgroundColor: theme.palette.warning.main,
            color: theme.palette.warning.contrastText,
            px: 2,
            py: 1.2,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center",
            boxShadow: theme.shadows[2],
          }}
        >
          <Typography
            variant="body1"
            fontWeight="bold"
            sx={{ lineHeight: 1.3 }}
          >
            Inspection Mode
          </Typography>
          <Typography variant="body2" sx={{ fontWeight: 400, lineHeight: 1.3 }}>
            {inspectionMode.inspectionHost?.displayName} is controlling your
            camera.
          </Typography>
        </Box>
      )}
    </>
  );
};
