import {
  Box,
  Stack,
  Typography,
  IconButton,
  useTheme,
  useMediaQuery,
  Tooltip,
} from "@mui/material";
import InsertDriveFileIcon from "@mui/icons-material/InsertDriveFile";
import DownloadIcon from "@mui/icons-material/Download";
import { Delete as DeleteIcon } from "@mui/icons-material";
import { useVideoCall } from "@/package";
import { useMemo } from "react";
import { FileItem, TransferRecord } from "../../../context/FileTransfer/types";
import { useFileTransferDispatch } from "../../../context/FileTransfer/context";

const formatTimestamp = (timestamp: number) => {
  return new Date(timestamp).toLocaleString(undefined, {
    hour: "2-digit",
    minute: "2-digit",
    day: "2-digit",
    month: "short",
  });
};

const formatSize = (bytes: number) => {
  if (bytes >= 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  if (bytes >= 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${bytes} B`;
};

interface ListFileItemProps {
  transfer: TransferRecord;
  onDownload?: (transfer: TransferRecord, fileId: string) => void;
}

export const ListTransferItem = ({
  transfer,
  onDownload,
}: ListFileItemProps) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const { participants } = useVideoCall();
  const { removeTransferFile } = useFileTransferDispatch();

  const handleRemoveTransferFile = (file: FileItem) => {
    removeTransferFile(transfer.bid, file.id);
  };

  const senderName = useMemo(() => {
    if (!transfer.senderId) return "Unknown";
    const p = participants.find(
      (pp: any) => `${pp.userId}` === `${transfer.senderId}`
    );
    return p?.displayName ?? `User ${transfer.senderId}`;
  }, [participants, transfer.senderId]);

  const receiverName = useMemo(() => {
    if (!transfer.receiverId) return "Unknown";
    const p = participants.find(
      (pp: any) => `${pp.userId}` === `${transfer.receiverId}`
    );
    return p?.displayName ?? `User ${transfer.receiverId}`;
  }, [participants, transfer.receiverId]);

  return (
    <Box
      sx={{
        py: 1.5,
        borderBottom: `1px solid ${theme.palette.divider}`,
        display: "flex",
        flexDirection: "column",
        gap: 1,
      }}
    >
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          flexWrap: isMobile ? "wrap" : "nowrap",
          gap: 1,
        }}
      >
        <Typography variant="body2" sx={{ fontWeight: 600 }}>
          {transfer.direction === "sent" ? "Sent to" : "Sent by"}{" "}
          {transfer.direction === "sent" ? receiverName : senderName}
        </Typography>

        <Typography variant="caption" color="text.secondary">
          {formatTimestamp(transfer.createdAt)}
        </Typography>
      </Box>

      <Stack spacing={1}>
        {transfer.files.map((file) => {
          return (
            <Box
              key={file.id}
              sx={{
                display: "flex",
                alignItems: "flex-start",
                justifyContent: "space-between",
                gap: 2,
                flexWrap: isMobile ? "wrap" : "nowrap",
              }}
            >
              <Box sx={{ display: "flex", flex: 1, gap: 1.5, minWidth: 0 }}>
                <InsertDriveFileIcon
                  sx={{
                    fontSize: 32,
                    color: theme.palette.text.secondary,
                    mt: 0.5,
                  }}
                />

                <Box sx={{ minWidth: 0 }}>
                  <Tooltip title={file.name}>
                    <Typography
                      variant="body2"
                      sx={{
                        fontWeight: 500,
                        wordBreak: "break-word",
                        maxWidth: "100%",
                      }}
                    >
                      {file.name}
                    </Typography>
                  </Tooltip>

                  <Box display="flex" flexDirection="column">
                    <Typography
                      variant="caption"
                      color="text.secondary"
                      sx={{ mt: 0.2 }}
                    >
                      {transfer.direction === "sent"
                        ? "From you"
                        : `From ${senderName}`}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      {formatSize(file.size)} · {file.type || "unknown"}
                    </Typography>
                  </Box>
                </Box>
              </Box>

              <Stack
                direction="row"
                spacing={1}
                alignItems="center"
                sx={{ mt: isMobile ? 1 : 0 }}
              >
                {onDownload && (
                  <IconButton
                    onClick={() => onDownload(transfer, file.id)}
                    aria-label="Download"
                    color="primary"
                    size="small"
                  >
                    <DownloadIcon />
                  </IconButton>
                )}

                <IconButton
                  onClick={() => handleRemoveTransferFile(file)}
                  aria-label="Remove"
                  color="error"
                  size="small"
                >
                  <DeleteIcon />
                </IconButton>
              </Stack>
            </Box>
          );
        })}
      </Stack>
    </Box>
  );
};
