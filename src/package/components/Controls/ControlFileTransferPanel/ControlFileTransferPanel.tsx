import { Badge, IconButton, useTheme } from "@mui/material";
import PermMediaIcon from "@mui/icons-material/PermMedia";
import {
  useSideBar,
  useSideBarDispatch,
} from "@/package/context/SideBar/context";

export const ControlFileTransferPanel = () => {
  const theme = useTheme();
  const { chatMessages } = useSideBar();
  const { setIsOpen } = useSideBarDispatch();

  const handleOpenFileTransferPanel = () => {
    setIsOpen(true);
  };

  return (
    <IconButton
      onClick={handleOpenFileTransferPanel}
      sx={{
        bgcolor: theme.palette.background.paper,
        boxShadow: theme.shadows[1],
        borderRadius: 2,
      }}
    >
      <Badge
        badgeContent={chatMessages.length || 0}
        color="primary"
        overlap="circular"
        max={99}
      >
        <PermMediaIcon />
      </Badge>
    </IconButton>
  );
};
