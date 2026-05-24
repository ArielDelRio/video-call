import { VideoSharedScreenCurrentParticipant } from "@/package/components/ActiveSharedScreen/VideoSharedScreenCurrentParticipant/VideoSharedScreenCurrentParticipant";
import { VideoShareScreen } from "@/package/components/ActiveSharedScreen/VideoShareScreen/VideoShareScreen";
import { VideoPlayerCard } from "@/package/components/VideoPlayerCard/VideoPlayerCard";
import {
  useVideoCall,
  useVideoCallDispatch,
} from "@/package/context/VideoCall/context";
import { Box } from "@mui/material";
import { ParticipantPropertiesPayload } from "@zoom/videosdk";
import React, { useState } from "react";
import styles from "./SharedScreenView.module.css";
import { VideoPlayerContainer } from "@/package/components";

export const SharedScreenView = () => {
  const [isFullScreen, setIsFullScreen] = useState(false);

  const { viewMode, currentParticipant, participants } = useVideoCall();
  const { setViewMode } = useVideoCallDispatch();

  const activeSharerParticipant = participants.find(
    (participant) => participant.userId === viewMode.activeSpeaker
  );

  const isSharingScreenCurrentParticipant =
    activeSharerParticipant?.userId === currentParticipant?.userId;

  const handleClickVideoPlayerCard = (
    participant: ParticipantPropertiesPayload
  ) => {
    if (isSharingScreenCurrentParticipant) {
      return;
    }

    setViewMode({
      mode: "speaker",
      activeSpeaker: participant.userId,
    });
  };

  return (
    <VideoPlayerContainer
      className={`
        ${styles.sharedScreenVideoPlayerContainer} 
        ${isFullScreen ? styles.sharedScreenFullscreen : ""}`}
    >
      {/* Active Shared Screen speaker */}
      {isSharingScreenCurrentParticipant ? (
        <>
          <VideoSharedScreenCurrentParticipant isFullScreen={isFullScreen} />
          <Box
            sx={{
              display: "flex",
              gap: 1,
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {participants.map((participant) => (
              <React.Fragment key={participant.userId}>
                <VideoPlayerCard
                  participant={participant}
                  slots={{
                    fullScreenButton: <></>,
                  }}
                />
              </React.Fragment>
            ))}
          </Box>
        </>
      ) : (
        <>
          <VideoShareScreen
            isFullScreen={isFullScreen}
            setIsFullScreen={setIsFullScreen}
            participant={activeSharerParticipant!}
            className={`
              ${styles.activeSharedScreenVideoPlayerCard}
              ${isFullScreen ? styles.sharedScreenFullscreen : ""}
            `}
          />
          <Box
            className={styles.sharedScreenVideoRowContainer}
            sx={{ display: isFullScreen ? "none" : "flex" }}
          >
            {participants.map((participant) => (
              <React.Fragment key={participant.userId}>
                <VideoPlayerCard
                  className={`${styles.sharedScreenVideoPlayerCard}`}
                  participant={participant}
                  onClick={handleClickVideoPlayerCard}
                />
              </React.Fragment>
            ))}
          </Box>
        </>
      )}
    </VideoPlayerContainer>
  );
};
