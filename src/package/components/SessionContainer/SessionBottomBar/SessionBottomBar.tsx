import { Box, useTheme } from "@mui/material";
import { ControlButtonCamera } from "../../Controls/ControlButtonCamera/ControlButtonCamera";
import { ControlButtonMic } from "../../Controls/ControlButtonMic/ControlButtonMic";
import { ControlShareScreen } from "../../Controls/ControlShareScreen/ControlShareScreen";
import { ControlLeaveSession } from "../../Controls/ControlLeaveSession/ControlLeaveSession";

interface SessionBottomBarProps {
  slots: {
    fileTransferButton?: React.ReactNode;
  };
}

export const SessionBottomBar = ({ slots }: SessionBottomBarProps) => {
  const theme = useTheme();

  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        position: "relative",
        px: 3,
        py: 1,
        borderTop: `1px solid ${theme.palette.divider}`,
        boxShadow: theme.shadows[2],
        bgcolor: theme.palette.background.paper,
        color: theme.palette.text.primary,
      }}
    >
      <Box
        sx={{
          position: "absolute",
          left: 16,
        }}
      >
        {slots?.fileTransferButton}
        {/* File Transfer Panel Button */}
        {/* <ControlFileTransferPanel /> */}
      </Box>

      <Box
        sx={{
          display: "flex",
          gap: 2,
          justifyContent: "center",
          alignItems: "center",
          maxWidth: 600,
        }}
      >
        {/* Switch Camera Button */}
        <ControlButtonCamera />

        {/* Mic Button */}
        <ControlButtonMic />

        {/* Share Screen Button */}
        <ControlShareScreen />
      </Box>

      <Box
        sx={{
          position: "absolute",
          right: 16,
        }}
      >
        {/* Leave Session Button */}
        <ControlLeaveSession />
      </Box>
    </Box>
  );
};
