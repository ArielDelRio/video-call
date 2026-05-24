import { Stack } from "@/package/layouts/Stack";
import { VideoCallWidgetHandlers } from "@/package/types";
import { Button, CircularProgress, Tab, Tabs, TextField } from "@mui/material";
import { useEffect, useState } from "react";
import { ActionButton } from "../components/ActionButton/ActionButton";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import {
  useVideoCall,
  useVideoCallDispatch,
} from "@/package/context/VideoCall/context";

interface ActiveViewProps {
  onCreateSession: VideoCallWidgetHandlers["onCreateSession"];
  onJoinSession: VideoCallWidgetHandlers["onJoinSession"];
}

const CreateJoinSessionView = ({
  onCreateSession,
  onJoinSession,
}: ActiveViewProps) => {
  const { widgetView } = useVideoCall();
  const { setWidgetView } = useVideoCallDispatch();

  const [isJoining, setIsJoining] = useState(false);
  const [sessionName, setSessionName] = useState<string>("");
  const [sessionPasscode, setSessionPasscode] = useState<string>("");
  const [tabValue, setTabValue] = useState(0);

  useEffect(() => {
    if (widgetView.context) {
      setSessionName(widgetView.context.sessionName || "");
      setSessionPasscode(widgetView.context.sessionPasscode || "");
      setTabValue(widgetView.context.tabValue || 0);
    }
  }, [widgetView.context]);

  const handleCreateSession = async () => {
    const randomSessionName = `session-${Math.random()
      .toString(36)
      .substring(2, 15)}`;
    const randomSessionPasscode = Math.random().toString(36).substring(2, 8);

    setIsJoining(true);

    try {
      await onCreateSession({
        sessionName: randomSessionName,
        sessionPasscode: randomSessionPasscode,
      });
    } catch (error) {
      console.error("Error creating session:", error);
    }
    setIsJoining(false);
  };

  const handleJoinSession = async () => {
    setIsJoining(true);
    try {
      await onJoinSession({
        sessionName,
        sessionPasscode,
      });
    } catch (error) {
      console.error("Error joining session:", error);
    }
    setIsJoining(false);
  };

  return (
    <Stack>
      <Stack.Segment flex={0.2}>
        <Tabs
          variant="fullWidth"
          value={tabValue}
          onChange={(_event, newValue) => setTabValue(newValue)}
          aria-label="basic tabs example"
        >
          <Tab label="Create Session" disabled={isJoining} />
          <Tab label="Join Session" disabled={isJoining} />
        </Tabs>
      </Stack.Segment>
      <Stack.Segment
        flex={0.6}
        display={"flex"}
        justifyContent={"center"}
        alignItems={"center"}
        flexDirection={"column"}
        gap={2}
        px={5}
      >
        {tabValue === 0 && (
          <Button
            variant="contained"
            color="primary"
            onClick={handleCreateSession}
            disabled={isJoining}
            sx={{ width: 180, height: 40, position: "relative" }}
          >
            {isJoining ? (
              <CircularProgress
                size={24}
                color="inherit"
                sx={{ position: "absolute" }}
              />
            ) : (
              "Create Session"
            )}
          </Button>
        )}

        {tabValue === 1 && (
          <>
            {/* Session Name Input */}
            <TextField
              label="Session Name"
              value={sessionName}
              onChange={(e) => setSessionName(e.target.value)}
              fullWidth
            />
            {/* Session Passcode Input (optional) */}
            <TextField
              label="Session Passcode (optional)"
              value={sessionPasscode}
              onChange={(e) => setSessionPasscode(e.target.value)}
              fullWidth
            />
            <Button
              variant="contained"
              color="primary"
              onClick={handleJoinSession}
              disabled={!sessionName || isJoining}
              sx={{ width: 180, height: 40, position: "relative" }}
            >
              {isJoining ? (
                <CircularProgress
                  size={24}
                  color="inherit"
                  sx={{ position: "absolute" }}
                />
              ) : (
                "Join Session"
              )}
            </Button>
          </>
        )}
      </Stack.Segment>
      <Stack.Segment flex={0.2}>
        <ActionButton
          color="primary"
          onClick={() => setWidgetView({ view: "active" })}
          icon={<ArrowBackIcon fontSize="large" />}
          disabled={isJoining}
        />
      </Stack.Segment>
    </Stack>
  );
};
export default CreateJoinSessionView;
