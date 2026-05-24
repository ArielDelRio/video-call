import {
  useSideBar,
  useSideBarDispatch,
} from "@/package/context/SideBar/context";
import {
  ChatOnMessageHandler,
  useChatOnMessage,
} from "@/package/hooks/useChatFiles";
import { Close } from "@mui/icons-material";
import {
  Box,
  Drawer,
  IconButton,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import { SendFileButton } from "./components/SendFileButton/SendFileButton";
import { ListFilesContainer } from "./components/ListFilesContainer/ListFilesContainer";
import { useVideoCall } from "@/package/context/VideoCall/context";
import { useEffect } from "react";

export const SessionSideBar = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const { currentParticipant } = useVideoCall();
  const { isOpen } = useSideBar();
  const { setIsOpen, addChatMessage, clearChatMessages } = useSideBarDispatch();

  const onChatMessage: ChatOnMessageHandler = (msg) => {
    // Only add messages from other participants
    if (currentParticipant?.userId !== msg.sender.userId) {
      addChatMessage(msg);
    }
  };

  useChatOnMessage(onChatMessage);

  const handleCloseSideBar = () => {
    setIsOpen(false);
  };

  useEffect(() => {
    return () => {
      clearChatMessages();
    };
  }, []);

  return (
    <Drawer
      open={isOpen}
      sx={{
        "& .MuiDrawer-paper": {
          width: isMobile ? "100%" : 400,
          bgcolor: theme.palette.background.default,
          borderRight: "none",
        },
      }}
      onClose={handleCloseSideBar}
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
          <IconButton onClick={handleCloseSideBar}>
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
          <ListFilesContainer />
        </Box>

        <Box sx={{ mt: "auto" }}>
          {/* Send File button */}
          <SendFileButton />
        </Box>
      </Box>
    </Drawer>
  );
};
