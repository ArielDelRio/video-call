import {
  ChatFileDownloadStatus,
  ChatFileUploadStatus,
  ChatMessage,
  ChatPrivilege,
  event_chat_file_download_progress,
  event_chat_file_upload_progress,
} from "@zoom/videosdk";
import { useVideoCall } from "../context/VideoCall/context";
import { useEffect, useRef, useState } from "react";

export type UploadProgress = {
  fileName: string;
  progress: number;
  status: ChatFileUploadStatus;
  retryToken?: string;
};

export const useChatSendFiles = () => {
  const { client, chatChannel } = useVideoCall();

  const [fileUploadProgress, setFileUploadProgress] = useState<
    Record<string, UploadProgress>
  >({});

  const cancelRefMap = useRef<Record<string, () => void>>({});

  const sendFiles = async (files: File[], to: number) => {
    if (!chatChannel?.client) {
      throw new Error("Chat channel is not available");
    }

    if (chatChannel.privilege !== ChatPrivilege.All) {
      throw new Error(
        "You do not have permission to send files in this chat channel"
      );
    }

    const results = await Promise.all(
      files.map((file) => chatChannel?.client?.sendFile(file, to))
    );

    const errors = results.filter((result) => result instanceof Error);
    if (errors.length > 0) {
      throw new Error(
        `Failed to send files: ${errors.map((e) => e.message).join(", ")}`
      );
    }

    results.forEach((result, index) => {
      if (result instanceof Function) {
        cancelRefMap.current[files[index].name] = result;
      }
    });
  };

  const retryUpload = async (fileName: string, userId: number) => {
    const progress = fileUploadProgress[fileName];
    if (
      chatChannel?.client &&
      progress?.status === ChatFileUploadStatus.Fail &&
      progress.retryToken
    ) {
      const result = await chatChannel.client.sendFile(
        progress.retryToken,
        userId
      );

      if (!(result instanceof Error)) {
        cancelRefMap.current[fileName] = result;
      }
    }
  };

  const cancelUpload = (fileName?: string) => {
    if (fileName && cancelRefMap.current[fileName]) {
      cancelRefMap.current[fileName]?.();
      delete cancelRefMap.current[fileName];
      setFileUploadProgress((prev) => {
        const { [fileName]: _, ...rest } = prev;
        return rest;
      });
    } else {
      Object.values(cancelRefMap.current).forEach((cancel) => cancel?.());
      cancelRefMap.current = {};
      setFileUploadProgress({});
    }
  };

  const fileUploadProgressList = Object.values(fileUploadProgress);

  const isUploading =
    fileUploadProgressList.length > 0 &&
    fileUploadProgressList.some(
      (progress) => progress.status === ChatFileUploadStatus.InProgress
    );

  const isComplete =
    fileUploadProgressList.length > 0 &&
    fileUploadProgressList.every(
      (progress) => progress.status === ChatFileUploadStatus.Complete
    );

  useEffect(() => {
    if (!client) return;

    const handleUploadProgress: typeof event_chat_file_upload_progress = (
      payload
    ) => {
      const { fileName, progress, status, retryToken } = payload;

      setFileUploadProgress((prev) => ({
        ...prev,
        [fileName]: { fileName, progress, status, retryToken },
      }));
    };

    client.on("chat-file-upload-progress", handleUploadProgress);

    return () => {
      client.off("chat-file-upload-progress", handleUploadProgress);
    };
  }, [client]);

  return {
    sendFiles,
    retryUpload,
    cancelUpload,
    fileUploadProgress,
    isUploading,
    isComplete,
  };
};

export type ChatFileDownloadProgressPayload = Parameters<
  typeof event_chat_file_download_progress
>[0];

export type OnDownloadStatusChange = (
  payload: ChatFileDownloadProgressPayload
) => void;

export const useChatDownloadFiles = (
  onDownloadStatusChange?: OnDownloadStatusChange
) => {
  const { client, chatChannel } = useVideoCall();

  const [fileDownloadProgress, setFileDownloadProgress] = useState<
    Record<string, ChatFileDownloadProgressPayload>
  >({});

  const cancelRefMap = useRef<Record<string, () => void>>({});

  const downloadFile = async (
    msgId: string,
    fileUrl: string,
    blob?: boolean
  ) => {
    if (!chatChannel?.client) {
      throw new Error("Chat channel is not available");
    }

    const result = await chatChannel.client.downloadFile(msgId, fileUrl, blob);

    if (!(result instanceof Error)) {
      cancelRefMap.current[msgId] = result;
    }
  };

  const cancelDownload = (msgId?: string) => {
    if (msgId && cancelRefMap.current[msgId]) {
      cancelRefMap.current[msgId]?.();
      delete cancelRefMap.current[msgId];
      setFileDownloadProgress((prev) => {
        const { [msgId]: _, ...rest } = prev;
        return rest;
      });
    } else {
      Object.values(cancelRefMap.current).forEach((cancel) => cancel?.());
      cancelRefMap.current = {};
      setFileDownloadProgress({});
    }
  };

  const isAnyDownloading = Object.values(fileDownloadProgress).some(
    (dp) => dp.status === ChatFileDownloadStatus.InProgress
  );

  useEffect(() => {
    if (!client) return;

    const handleDownloadProgress: typeof event_chat_file_download_progress = (
      payload
    ) => {
      setFileDownloadProgress((prev) => ({
        ...prev,
        [payload.id]: payload,
      }));

      if (onDownloadStatusChange) {
        onDownloadStatusChange(payload);
      }
    };

    client.on("chat-file-download-progress", handleDownloadProgress);

    return () => {
      client.off("chat-file-download-progress", handleDownloadProgress);
    };
  }, [client]);

  return {
    downloadFile,
    cancelDownload,
    fileDownloadProgress,
    isAnyDownloading,
  };
};

export type ChatOnMessageHandler = (msg: ChatMessage) => void;

export const useChatOnMessage = (handler: ChatOnMessageHandler) => {
  const { client } = useVideoCall();

  useEffect(() => {
    if (!client) return;

    client.on("chat-on-message", handler);
    return () => {
      client.off("chat-on-message", handler);
    };
  }, [client, handler]);
};
