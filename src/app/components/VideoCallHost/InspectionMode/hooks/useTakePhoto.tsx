import {
  useVideoCall,
  useCommandChannelSendMessage,
  useCommandChannelOnMessage,
  useChatDownloadFiles,
  useChatOnMessage,
  type ParticipantPropertiesPayload,
  ChatFileDownloadStatus,
} from "@/package";
import { useState } from "react";
import { Photo } from "../types/Photo";

export const useTakePhoto = (
  participantToInspect: ParticipantPropertiesPayload
) => {
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [selectedPhoto, setSelectedPhoto] = useState<Photo | undefined>();
  const [isCapturingPhoto, setIsCapturingPhoto] = useState(false);
  const { setNotification } = useVideoCall();
  const { sendCommand } = useCommandChannelSendMessage();

  //   Handle the command channel message for photo capture
  const { downloadFile } = useChatDownloadFiles((payload) => {
    if (payload.status === ChatFileDownloadStatus.Success && payload.fileBlob) {
      const newPhoto: Photo = {
        photoBlob: payload.fileBlob,
        photoBase64: URL.createObjectURL(payload.fileBlob),
      };
      setPhotos((prevPhotos) => [...prevPhotos, newPhoto]);
    }
  });

  //   Handle the command channel message for photo capture response
  useCommandChannelOnMessage([
    {
      type: "capture-photo-response",
      handler: async (payload: { status: "success" | "fail" }) => {
        if (payload.status === "fail") {
          setNotification({
            type: "error",
            message: "Failed to capture photo. Please try again.",
          });
        }

        setIsCapturingPhoto(false);
      },
    },
  ]);

  //   Handle incoming chat messages to download files
  useChatOnMessage(async (msg) => {
    // Only handle messages from the participant being inspected
    if (participantToInspect?.userId === msg.sender.userId) {
      const { id, file } = msg;

      if (id && file?.fileUrl) {
        await downloadFile(id, file.fileUrl, true);
      }
    }
  });

  const onCapture = async () => {
    if (!participantToInspect.bVideoOn) {
      setNotification({
        type: "warning",
        message: `Please turn on ${participantToInspect.displayName}'s camera to take a photo.`,
      });
      return;
    }

    setIsCapturingPhoto(true);
    await sendCommand("capture-photo", {}, participantToInspect.userId);
  };

  const selectPhoto = (photo: Photo) => {
    setSelectedPhoto(photo);
  };

  const removePhoto = (photo: Photo) => {
    setPhotos((prevPhotos) => prevPhotos.filter((p) => p !== photo));
  };

  return {
    photos,
    isCapturingPhoto,
    selectedPhoto,
    onCapture,
    selectPhoto,
    removePhoto,
  };
};
