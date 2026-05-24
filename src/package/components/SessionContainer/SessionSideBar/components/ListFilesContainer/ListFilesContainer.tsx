import { useSideBar } from "@/package/context/SideBar/context";
import { Box, List, Typography } from "@mui/material";
import InsertDriveFileIcon from "@mui/icons-material/InsertDriveFile";
import { ListFileItem } from "./ListFileItem/ListFileItem";

export const ListFilesContainer = () => {
  const { chatMessages } = useSideBar();

  if (!chatMessages?.length) {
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
      {chatMessages.map((msg) => (
        <ListFileItem key={msg.id} chatMessage={msg} />
      ))}
    </List>
  );
};
