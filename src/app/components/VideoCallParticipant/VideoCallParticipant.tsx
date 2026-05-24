import {
  Events,
  Handlers,
  ParticipantPropertiesPayload,
  useVideoCall,
  VideoCall,
} from "@/package";
import { InspectionModeTopBar } from "./InspectionMode/InspectionModeTopBar/InspectionModeTopBar";
import { useFilePicker } from "@/package/hooks/useFilePicker";
import {
  TransferFilesSideBarPanel,
  TransferFilesSideBarButton,
} from "@/package/plugins/transfer_files";
import { TransferRecord } from "@/package/plugins/transfer_files/context/FileTransfer/types";
import { downloadFile, resolveFiles, uploadFiles } from "@/app/services";
import {
  useFileTransferOnReceiveReadyFilesCommand,
  useFileTransferSendReadyFilesCommand,
} from "@/package/plugins/transfer_files/hooks/useFileTransfer";

export const VideoCallParticipant = () => {
  const { session, setWidgetView, currentParticipant } = useVideoCall();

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

      if (!session?.sessionId || !currentParticipant) return;

      const { bid, files: uploadedFiles } = await uploadFiles({
        url: `${import.meta.env.VIDEO_CALL_AUTH_ENDPOINT}/files/upload`,
        files,
        receiverId: participant.userId,
        senderId: currentParticipant.userId,
        sessionId: session.sessionId,
      });

      sendReadyFilesCommand({
        bid,
        receiverId: participant.userId,
        files: uploadedFiles,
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

    // Download file through browser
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
        key: "send_file_local",
        type: "default",
        label: "Send file",
        action: () => onSendFiles(participant),
        hide: isCurrentParticipant,
      },
    ];
  };

  return (
    <VideoCall
      handlers={{
        onRenderMenuOptions,
      }}
      events={{
        onEndSession,
      }}
      slots={{
        topBar: <InspectionModeTopBar />,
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
