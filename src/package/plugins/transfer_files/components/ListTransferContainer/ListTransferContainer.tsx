import { Box, List, Typography } from "@mui/material";
import InsertDriveFileIcon from "@mui/icons-material/InsertDriveFile";
import { TransferRecord } from "../../context/FileTransfer/types";
import { ListTransferItem } from "./ListTransferItem/ListTransferItem";

interface ListFilesContainerProps {
  transfers: TransferRecord[];
  onDownloadFile?: (transfer: TransferRecord, fileId: string) => Promise<void>;
}

export const ListTransferContainer = ({
  transfers,
  onDownloadFile,
}: ListFilesContainerProps) => {
  if (!transfers?.length) {
    return (
      <Box
        display="flex"
        flexDirection="column"
        alignItems="center"
        justifyContent="center"
        textAlign="center"
        height="100%"
        py={6}
        px={3}
      >
        <InsertDriveFileIcon
          fontSize="large"
          color="disabled"
          sx={{ fontSize: 48, mb: 1 }}
        />
        <Typography variant="body1" color="text.secondary">
          No files have been shared yet.
        </Typography>
      </Box>
    );
  }

  return (
    <List dense disablePadding>
      {transfers.map((transfer) => (
        <ListTransferItem
          key={transfer.bid}
          transfer={transfer}
          onDownload={onDownloadFile}
        />
      ))}
    </List>
  );
};
