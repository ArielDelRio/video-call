import {
  useVideoCall,
  useVideoCallDispatch,
} from "@/package/context/VideoCall/context";
import { useChatSendFiles } from "@/package/hooks/useChatFiles";
import styled from "@emotion/styled";
import { AttachFile } from "@mui/icons-material";
import { Button, CircularProgress, useTheme } from "@mui/material";

const VisuallyHiddenInput = styled("input")({
  clip: "rect(0 0 0 0)",
  clipPath: "inset(50%)",
  height: 1,
  overflow: "hidden",
  position: "absolute",
  bottom: 0,
  left: 0,
  whiteSpace: "nowrap",
  width: 1,
});

export function getSendFileButtonStatus({
  participantsToSend,
  isUploading,
}: {
  participantsToSend: number[];
  isUploading: boolean;
}): {
  disabled: boolean;
  label: string;
  busy: boolean;
} {
  if (participantsToSend.length === 0) {
    return {
      disabled: true,
      label: "No participants to send",
      busy: false,
    };
  }

  if (isUploading) {
    return {
      disabled: true,
      label: "Uploading...",
      busy: true,
    };
  }

  return {
    disabled: false,
    label: "Send File to all",
    busy: false,
  };
}

export const SendFileButton = () => {
  const theme = useTheme();
  const { participants, currentParticipant } = useVideoCall();
  const { setNotification } = useVideoCallDispatch();
  const { sendFiles, isUploading } = useChatSendFiles();

  const participantsToSend = participants
    .filter((p) => p.userId !== currentParticipant?.userId)
    .map((p) => p.userId);

  const handleSendFile = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const target = event.target;
    const { files } = target;
    if (files && files?.length > 0) {
      await sendFiles(Array.from(files), participantsToSend[0]);

      setNotification({
        type: "success",
        message: `File sent to all participants`,
      });
    }
    target.value = "";
  };

  const { label, disabled, busy } = getSendFileButtonStatus({
    participantsToSend,
    isUploading,
  });

  return (
    <Button
      component="label"
      role={undefined}
      variant="contained"
      tabIndex={-1}
      fullWidth
      disabled={disabled}
      aria-busy={busy}
      startIcon={
        isUploading ? (
          <CircularProgress
            size={24}
            sx={{ color: theme.palette.primary.contrastText }}
          />
        ) : (
          <AttachFile />
        )
      }
      sx={{
        bgcolor: theme.palette.primary.main,
        color: theme.palette.primary.contrastText,
        "&:hover": {
          bgcolor: theme.palette.primary.dark,
        },
      }}
    >
      {label}
      <VisuallyHiddenInput type="file" onChange={handleSendFile} multiple />
    </Button>
  );
};
