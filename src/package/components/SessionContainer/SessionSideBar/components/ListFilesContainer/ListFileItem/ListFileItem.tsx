import {
  Box,
  Stack,
  Typography,
  IconButton,
  useTheme,
  CircularProgress,
  useMediaQuery,
} from "@mui/material";
import InsertDriveFileIcon from "@mui/icons-material/InsertDriveFile";
import DownloadIcon from "@mui/icons-material/Download";
import { ChatFileDownloadStatus, ChatMessage } from "@zoom/videosdk";
import { Delete } from "@mui/icons-material";
import { useSideBarDispatch } from "@/package/context/SideBar/context";
import { useChatDownloadFiles } from "@/package/hooks/useChatFiles";

const formatTimestamp = (timestamp: number) => {
  return new Date(timestamp).toLocaleString(undefined, {
    hour: "2-digit",
    minute: "2-digit",
    day: "2-digit",
    month: "short",
  });
};

interface ListFileItemProps {
  chatMessage: ChatMessage;
}

export const ListFileItem = ({ chatMessage }: ListFileItemProps) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const { removeChatMessage } = useSideBarDispatch();
  const { fileDownloadProgress, downloadFile } = useChatDownloadFiles();

  if (!chatMessage.id || !chatMessage.file) {
    return null;
  }

  const handleDownloadFile = () => {
    if (!chatMessage.id || !chatMessage?.file?.fileUrl) {
      return;
    }

    downloadFile(chatMessage.id, chatMessage.file.fileUrl);
  };

  const handleRemove = () => {
    if (chatMessage.id) {
      removeChatMessage(chatMessage.id);
    }
  };

  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "flex-start",
        justifyContent: "space-between",
        py: 1.5,
        borderBottom: `1px solid ${theme.palette.divider}`,
        gap: 2,
        flexWrap: isMobile ? "wrap" : "nowrap",
      }}
    >
      {/* Left side: icon + file info */}
      <Box sx={{ display: "flex", flex: 1, gap: 1.5, minWidth: 0 }}>
        <InsertDriveFileIcon
          sx={{ fontSize: 32, color: theme.palette.text.secondary, mt: 0.5 }}
        />
        <Box sx={{ minWidth: 0 }}>
          <Typography
            variant="body2"
            sx={{
              fontWeight: 500,
              wordBreak: "break-word",
              maxWidth: "100%",
            }}
            title={chatMessage.file.name}
          >
            {chatMessage.file.name}
          </Typography>

          <Box display={"flex"} flexDirection="column">
            <Typography
              variant="caption"
              color="text.secondary"
              sx={{ mt: 0.2 }}
            >
              Sent by {chatMessage.sender.name}
            </Typography>
            <Typography variant="caption" color="text.secondary">
              {formatTimestamp(chatMessage.timestamp)} ·
              {Math.round(chatMessage.file.size / 1024)} KB
            </Typography>
          </Box>
        </Box>
      </Box>

      {/* Right side: download + delete buttons */}
      <Stack
        direction="row"
        spacing={1}
        alignItems="center"
        sx={{ mt: isMobile ? 1 : 0 }}
      >
        {fileDownloadProgress[chatMessage.id]?.status ===
        ChatFileDownloadStatus.InProgress ? (
          <Box sx={{ width: 24, height: 24, position: "relative" }}>
            <CircularProgress
              variant="determinate"
              value={fileDownloadProgress[chatMessage.id].progress || 0}
              size={24}
              thickness={4}
              sx={{
                color: theme.palette.primary.main,
                position: "absolute",
                top: 0,
                left: 0,
              }}
            />
          </Box>
        ) : (
          <IconButton
            onClick={handleDownloadFile}
            aria-label="Download"
            color="primary"
          >
            <DownloadIcon />
          </IconButton>
        )}
        <IconButton onClick={handleRemove} aria-label="Remove" color="error">
          <Delete />
        </IconButton>
      </Stack>
    </Box>
  );
};
