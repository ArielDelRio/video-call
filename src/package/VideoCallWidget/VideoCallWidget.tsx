import Layout from "@/package/layouts/Layout";
import { Box } from "@mui/material";
import { ContainerStyles } from "../components/Container/styles";
import { VideoCallWidgetHandlers } from "@/package/types";
import ActiveView from "./views/active";
import { useVideoCall } from "../context/VideoCall/context";
import CreateJoinSessionView from "./views/create-join-session";
import { OnVideoCallView } from "./views/on-video-call";
import { AlertSnackBar } from "./components/AlertSnackBar/AlertSnackBar";

interface VideoCallWidgetProps extends React.PropsWithChildren {
  styles?: ContainerStyles;
  handlers: VideoCallWidgetHandlers;
}

export const VideoCallWidget = ({ styles, handlers }: VideoCallWidgetProps) => {
  const { widgetView } = useVideoCall();

  const { onCreateSession, onJoinSession } = handlers;

  return (
    <Layout styles={styles}>
      <Box
        sx={{
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          gap: 2,
        }}
      >
        <Layout.View
          styles={{
            width: "100%",
          }}
        >
          {widgetView.view === "active" &&
            (widgetView.viewComponent ?? <ActiveView />)}

          {widgetView.view === "create-join-session" &&
            (widgetView.viewComponent ?? (
              <CreateJoinSessionView
                onCreateSession={onCreateSession}
                onJoinSession={onJoinSession}
              />
            ))}

          {widgetView.view === "on-video-call" &&
            (widgetView.viewComponent ?? <OnVideoCallView />)}

          <AlertSnackBar />
        </Layout.View>
      </Box>
    </Layout>
  );
};
