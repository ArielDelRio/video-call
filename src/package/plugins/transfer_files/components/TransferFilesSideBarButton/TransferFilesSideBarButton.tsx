import { Badge, IconButton, useTheme } from "@mui/material";
import PermMediaIcon from "@mui/icons-material/PermMedia";
import {
  useFileTransferDispatch,
  useFileTransferState,
} from "../../context/FileTransfer/context";

export const TransferFilesSideBarButton = () => {
  const theme = useTheme();
  const { transfers } = useFileTransferState();
  const { openSidebar } = useFileTransferDispatch();

  return (
    <IconButton
      onClick={openSidebar}
      sx={{
        bgcolor: theme.palette.background.paper,
        boxShadow: theme.shadows[1],
        borderRadius: 2,
      }}
    >
      <Badge
        badgeContent={transfers.length || 0}
        color="primary"
        overlap="circular"
        max={99}
      >
        <PermMediaIcon />
      </Badge>
    </IconButton>
  );
};
