import {
  CommandChannelMessage,
  useCommandChannelOnMessage,
  useCommandChannelSendMessage,
} from "@/package/hooks";
import { COMMANDS } from "../config";
import { FileItem, FileReadyPayload } from "../context/FileTransfer/types";
import { useFileTransferDispatch } from "../context/FileTransfer/context";
import { useVideoCall } from "@/package/context/VideoCall/context";
import { useMemo } from "react";

export const useFileTransferSendReadyFilesCommand = () => {
  const { currentParticipant } = useVideoCall();

  const currentUserId = useMemo(() => {
    return currentParticipant ? currentParticipant.userId : -1;
  }, [currentParticipant]);

  const { addTransfer } = useFileTransferDispatch();
  const { sendCommand } = useCommandChannelSendMessage();

  const sendReadyFilesCommand = ({
    bid,
    receiverId,
    files,
  }: {
    bid: string;
    receiverId: number;
    files: FileItem[];
  }) => {
    addTransfer({
      bid,
      files,
      receiverId,
      direction: "sent",
      count: files.length,
      createdAt: Date.now(),
      senderId: currentUserId,
    });

    sendCommand(COMMANDS.FILE_READY, { bid }, receiverId);
  };

  return { sendReadyFilesCommand };
};

export const useFileTransferOnReceiveReadyFilesCommand = (
  onResolveFiles: (
    data: FileReadyPayload,
    raw: CommandChannelMessage
  ) => Promise<FileItem[] | void>
) => {
  const { currentParticipant } = useVideoCall();

  const currentUserId = useMemo(() => {
    return currentParticipant ? currentParticipant.userId : -1;
  }, [currentParticipant]);

  const { addTransfer } = useFileTransferDispatch();

  useCommandChannelOnMessage([
    {
      type: COMMANDS.FILE_READY,
      handler: async (data: FileReadyPayload, raw: CommandChannelMessage) => {
        const files = await onResolveFiles(data, raw);

        if (!files) {
          return;
        }

        addTransfer({
          bid: data.bid,
          files,
          senderId: Number(raw.senderId),
          createdAt: Date.now(),
          count: files.length,
          direction: "received",
          receiverId: currentUserId,
        });
      },
    },
  ]);
};
