import {
  Events,
  Handlers,
  useVideoCall,
  VideoCall,
  SessionInfoIcon,
  ParticipantPropertiesPayload,
} from "@/package";
import { useState } from "react";
import { InspectionModeTopBar } from "./InspectionMode/InspectionModeTopBar/InspectionModeTopBar";
import { Box } from "@mui/material";
import { useFilePicker } from "@/package/hooks/useFilePicker";
import {
  TransferFilesSideBarButton,
  TransferFilesSideBarPanel,
} from "@/package/plugins/transfer_files";
import { TransferRecord } from "@/package/plugins/transfer_files/context/FileTransfer/types";
import { downloadFile, resolveFiles, uploadFiles } from "@/app/services";
import {
  useFileTransferOnReceiveReadyFilesCommand,
  useFileTransferSendReadyFilesCommand,
} from "@/package/plugins/transfer_files/hooks/useFileTransfer";

export const VideoCallHost = () => {
  const { session, currentParticipant, participants, setWidgetView } =
    useVideoCall();
  const [inspectionMode, setInspectionMode] = useState<{
    isActive: boolean;
    participantToInspectId?: number;
  }>({
    isActive: false,
    participantToInspectId: undefined,
  });

  // files plugin
  const { pickFiles } = useFilePicker();

  const { sendReadyFilesCommand } = useFileTransferSendReadyFilesCommand();
  useFileTransferOnReceiveReadyFilesCommand(async (data, raw) => {
    const { files } = await resolveFiles({
      url: `${import.meta.env.VIDEO_CALL_AUTH_ENDPOINT}/files/resolve`,
      sessionId: session!.sessionId,
      bid: data.bid,
      count: data.count,
      senderId: Number(raw.senderId),
    });

    return files;
  });

  const onSendFiles = async (participant: ParticipantPropertiesPayload) => {
    try {
      const files = await pickFiles();
      if (!files || files.length === 0) return;

      const { bid, files: filesUploaded } = await uploadFiles({
        url: `${import.meta.env.VIDEO_CALL_AUTH_ENDPOINT}/files/upload`,
        files,
        receiverId: participant.userId,
        senderId: currentParticipant!.userId,
        sessionId: session!.sessionId,
      });

      sendReadyFilesCommand({
        bid,
        receiverId: participant.userId,
        files: filesUploaded,
      });
    } catch (error) {
      console.error("Error sending files:", error);
    }
  };

  const onDownloadFile = async (transfer: TransferRecord, fileId: string) => {
    if (!session?.sessionId || !transfer.senderId) return;

    const { blob, fileName } = await downloadFile({
      url: `${import.meta.env.VIDEO_CALL_AUTH_ENDPOINT}/files/download`,
      sessionId: session.sessionId,
      senderId: transfer.senderId.toString(),
      bid: transfer.bid,
      fileId,
    });

    const blobUrl = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = blobUrl;
    a.download = fileName;
    a.click();

    URL.revokeObjectURL(blobUrl);
  };

  const onEndSession: Events["onEndSession"] = (reason) => {
    setWidgetView({ view: "active" });
    if (reason) {
      alert(`Session ended: ${reason}`);
    }
  };

  const onRenderMenuOptions: Handlers["onRenderMenuOptions"] = ({
    participant,
    defaultOptions,
  }) => {
    const isCurrentParticipant =
      currentParticipant?.userId === participant.userId;

    return [
      ...defaultOptions,
      {
        key: "start-inspection-mode",
        type: "default",
        label: "Start inspection mode",
        hide: isCurrentParticipant || !currentParticipant?.isHost,
        action: () => {
          setInspectionMode({
            isActive: true,
            participantToInspectId: participant.userId,
          });
        },
      },
      {
        key: "send_file_local",
        type: "default",
        label: "Send file",
        action: () => onSendFiles(participant),
        hide: isCurrentParticipant,
      },
      // {
      //   key: "send_file",
      //   type: "custom",
      //   label: "Send file",
      //   element: (
      //     <SendFilesMenuOption participant={participant} onClose={closeMenu} />
      //   ),
      //   hide: isCurrentParticipant,
      // },
    ];
  };

  const handleCloseInspectionMode = () => {
    setInspectionMode({
      isActive: false,
      participantToInspectId: undefined,
    });
  };

  const participantToInspect = participants.find(
    (p) => p.userId === inspectionMode.participantToInspectId
  );

  return (
    <VideoCall
      events={{
        onEndSession,
      }}
      handlers={{
        onRenderMenuOptions,
      }}
      slots={{
        topBar: (
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 2,
              width: "100%",
            }}
          >
            {currentParticipant?.isHost && <SessionInfoIcon />}
            {inspectionMode.isActive && participantToInspect && (
              <InspectionModeTopBar
                participantToInspect={participantToInspect}
                onCloseInspectionMode={handleCloseInspectionMode}
              />
            )}
          </Box>
        ),
        sideBar: {
          fileTransferButton: <TransferFilesSideBarButton />,
          sideBarPanel: (
            <TransferFilesSideBarPanel onDownloadFile={onDownloadFile} />
          ),
        },
      }}
    />
  );
};
