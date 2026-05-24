import { useVideoCallDispatch } from "@/package/context/VideoCall/context";
import { useChatSendFiles } from "@/package/hooks";
import { useFilePicker } from "@/package/hooks/useFilePicker";
import { MenuItem } from "@mui/material";
import { ParticipantPropertiesPayload } from "@zoom/videosdk";

interface SendFilesMenuOptionProps {
  participant: ParticipantPropertiesPayload;
  onClose: () => void;
}

export const SendFilesMenuOption = ({
  participant,
  onClose,
}: SendFilesMenuOptionProps) => {
  const { setNotification } = useVideoCallDispatch();
  const { sendFiles } = useChatSendFiles();
  const { pickFiles } = useFilePicker();

  const action = async () => {
    const files = await pickFiles();

    if (files && files.length > 0) {
      try {
        await sendFiles(Array.from(files), participant.userId);
        setNotification({
          type: "success",
          message: `Files sent to ${participant.displayName}`,
        });
      } catch (err: any) {
        setNotification({
          type: "error",
          message: `Failed to send files to ${participant.userId}: ${err.message}`,
        });
      }
    }

    onClose();
  };

  return (
    <MenuItem
      onClick={(e) => {
        e.stopPropagation();
        action();
      }}
    >
      Send file
    </MenuItem>
  );
};
