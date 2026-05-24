import ControlPanel from "./components/ControlPanel";
import { contactList } from "./contacts.mock";
import { ContactInput } from "@/package/types/Contact";
import { useState } from "react";
import { VideoCallHost } from "./components/VideoCallHost/VideoCallHost";
import { VideoCallParticipant } from "./components/VideoCallParticipant/VideoCallParticipant";
import {
  useVideoCall,
  VideoCallWidgetHandlers,
  VideoCallWidget,
} from "@/package";
import { Box, styled } from "@mui/material";

const Layout = styled("div")`
  display: flex;
  align-items: center;
  height: 100vh;
  justify-content: space-evenly;

  @media (max-width: 768px) {
    flex-direction: column;
  }
`;

const getVideoSDKJWT = async (sessionName: string, role: string) => {
  try {
    const response = await fetch(
      `${import.meta.env.VIDEO_CALL_AUTH_ENDPOINT}/token`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          sessionName,
          role,
        }),
      }
    );
    const { data } = await response.json();
    return data.token;
  } catch (error) {
    console.error("Error:", error);
  }
};

function App() {
  const [contact, setContact] = useState<ContactInput>();
  const { session, joinSession, setWidgetView } = useVideoCall();

  const handleSetContact = (contact: ContactInput | undefined) => {
    if (!contact) {
      return setContact(undefined);
    }
    setContact(contact);
  };

  const handleOnCreateSession: VideoCallWidgetHandlers["onCreateSession"] =
    async ({ sessionName, sessionPasscode }) => {
      try {
        const videoSDKJWT = await getVideoSDKJWT(sessionName, "1");

        await joinSession({
          videoSDKJWT: videoSDKJWT.signature,
          userName: contact?.label || contact?.identity || "",
          sessionName,
          sessionPasscode,
        });

        setWidgetView({ view: "on-video-call" });
      } catch (error) {
        console.error("Error creating session:", error);
        setWidgetView({ view: "active" });
      }
    };

  const handleOnJoinSession: VideoCallWidgetHandlers["onJoinSession"] = async ({
    sessionName,
    sessionPasscode,
  }) => {
    try {
      const videoSDKJWT = await getVideoSDKJWT(
        sessionName,
        contact?.data?.isHost ? "1" : "0"
      );

      await joinSession({
        videoSDKJWT: videoSDKJWT.signature,
        userName: contact?.label || contact?.identity || "",
        sessionName,
        sessionPasscode,
      });

      setWidgetView({ view: "on-video-call" });
    } catch (error) {
      console.error("Error joining session:", error);
      setWidgetView({ view: "active" });
    }
  };

  return (
    <Layout>
      <ControlPanel
        contactList={contactList}
        contact={contact}
        handleSetContact={handleSetContact}
      />

      <VideoCallWidget
        handlers={{
          onCreateSession: handleOnCreateSession,
          onJoinSession: handleOnJoinSession,
        }}
      />

      {/* VideoCall on absolute layout */}
      {session?.isInMeeting && (
        <Box
          sx={{
            width: "100%",
            height: "100%",
            position: "absolute",
            zIndex: 1000,
          }}
        >
          {contact?.data?.isHost ? <VideoCallHost /> : <VideoCallParticipant />}
        </Box>
      )}
    </Layout>
  );
}

export default App;
