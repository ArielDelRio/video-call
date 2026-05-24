import { ActionButton, useVideoCall } from "@/package";
import { ParticipantPropertiesPayload } from "@zoom/videosdk";
import { useEffect } from "react";
import { InspectionView } from "../InspectionView/InspectionView";
import { CameraIndoor } from "@mui/icons-material";
import { useCommandChannelSendMessage } from "@/package/hooks/useCommandChannel";
import { ControlManagement } from "./ControlManagement/ControlManagement";
import { Box } from "@mui/material";
interface InspectionModeTopBarProps {
  participantToInspect: ParticipantPropertiesPayload;
  onCloseInspectionMode: () => void;
}

export const InspectionModeTopBar = ({
  participantToInspect,
  onCloseInspectionMode,
}: InspectionModeTopBarProps) => {
  const { setViewMode } = useVideoCall();
  const { sendCommand } = useCommandChannelSendMessage();

  useEffect(() => {
    setViewMode({
      mode: "custom",
      activeSpeaker: participantToInspect.userId,
      barsState: {
        mode: "shown",
      },
      viewComponent: <InspectionView />,
    });

    sendCommand("start-inspection-mode", {}, participantToInspect.userId);

    return () => {
      setViewMode({
        mode: "grid",
      });
      sendCommand("stop-inspection-mode", {}, participantToInspect.userId);
    };
  }, []);

  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        width: "100%",
      }}
    >
      <ControlManagement participantToInspect={participantToInspect} />
      <ActionButton
        onClick={onCloseInspectionMode}
        startIcon={<CameraIndoor />}
      >
        {"Stop Inspection"}
      </ActionButton>
    </Box>
  );
};
