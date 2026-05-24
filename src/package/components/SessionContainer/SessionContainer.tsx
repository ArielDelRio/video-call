import { Box } from "@mui/material";
import { SessionTopBar } from "./SessionTopBar/SessionTopBar";
import { SessionBottomBar } from "./SessionBottomBar/SessionBottomBar";
import { SessionVideoContainer } from "./SessionVideoContainer/SessionVideoContainer";
import Collapse from "@mui/material/Collapse";
import { useHideBarsInFullscreenMode } from "@/package/hooks/useHideBarsInFullscreenMode";
import { VideoCallProps } from "@/package/VideoCall";
// import { SessionSideBar } from "./SessionSideBar/SessionSideBar";

interface SessionContainerProps {
  slots: VideoCallProps["slots"];
}

export const SessionContainer = ({ slots }: SessionContainerProps) => {
  const { areBarsHidden } = useHideBarsInFullscreenMode();

  return (
    <Box
      sx={{
        position: "relative",
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <Collapse in={!areBarsHidden}>
        <Box>
          <SessionTopBar>{slots?.topBar}</SessionTopBar>
        </Box>
      </Collapse>
      <Box sx={{ flex: 1, minHeight: 0, overflow: "hidden" }}>
        <SessionVideoContainer />
      </Box>
      <Collapse in={!areBarsHidden}>
        <Box>
          <SessionBottomBar
            slots={{
              fileTransferButton: slots?.sideBar?.fileTransferButton,
            }}
          />
        </Box>
      </Collapse>
      {slots?.sideBar?.sideBarPanel}
      {/* Hide Session Side Bar because send files feature is not managed by VideoCall package right now */}
      {/* <SessionSideBar /> */}
    </Box>
  );
};
