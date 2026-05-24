import { Close } from "@mui/icons-material";
import {
  Box,
  Drawer,
  IconButton,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import { ListTransferContainer } from "../ListTransferContainer/ListTransferContainer";
import { TransferRecord } from "../../context/FileTransfer/types";
import {
  useFileTransferDispatch,
  useFileTransferState,
} from "../../context/FileTransfer/context";

interface TransferFilesSideBarPanelProps {
  onDownloadFile?: (transfer: TransferRecord, fileId: string) => Promise<void>;
}

export const TransferFilesSideBarPanel = ({
  onDownloadFile,
}: TransferFilesSideBarPanelProps) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  const { transfers, sidebarOpen } = useFileTransferState();
  const { closeSidebar } = useFileTransferDispatch();

  return (
    <Drawer
      open={sidebarOpen}
      sx={{
        "& .MuiDrawer-paper": {
          width: isMobile ? "100%" : 400,
          bgcolor: theme.palette.background.default,
          borderRight: "none",
        },
      }}
      onClose={closeSidebar}
    >
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          height: "100%",
        }}
      >
        <Box
          sx={{
            width: "100%",
            display: "flex",
            justifyContent: "space-between",
          }}
        >
          <span />
          <IconButton onClick={closeSidebar}>
            <Close />
          </IconButton>
        </Box>

        {/* Drawer Content */}
        <Box
          sx={{
            flexGrow: 1,
            overflowY: "auto",
            backgroundColor: theme.palette.grey[900],
            p: 2,
          }}
        >
          <ListTransferContainer
            transfers={transfers || []}
            onDownloadFile={onDownloadFile}
          />
        </Box>

        <Box sx={{ mt: "auto" }}>
          {/* Send File button */}
          {/* <SendFileButton /> */}
        </Box>
      </Box>
    </Drawer>
  );
};
