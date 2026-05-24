import { Box } from "@mui/material";
import { VideoCallHandlersProvider } from "../context/VideoCallHandlers/provider";
import { Handlers } from "../types";
import { Notification, SessionContainer } from "../components";

interface Props {
  handlers?: Handlers;
  slots?: {
    topBar?: React.ReactNode;
  };
}

export const Main = ({ handlers, slots }: Props) => {
  return (
    <VideoCallHandlersProvider handlers={handlers}>
      <Box sx={{ width: "100%", height: "100%" }}>
        <Notification
          config={{
            anchorOrigin: {
              vertical: "top",
              horizontal: "right",
            },
            autoHideDuration: 6000,
          }}
        />
        <SessionContainer slots={slots} />
      </Box>
    </VideoCallHandlersProvider>
  );
};
