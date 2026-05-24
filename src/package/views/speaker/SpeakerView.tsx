import {
  useVideoCall,
  useVideoCallDispatch,
} from "@/package/context/VideoCall/context";
import { ParticipantPropertiesPayload } from "@zoom/videosdk";
import React from "react";
import { VideoPlayerCard, VideoPlayerContainer } from "@/package/components";
import styles from "./SpeakerViewContainer.module.css";
import { Box } from "@mui/material";

export const SpeakerView = () => {
  const { participants, viewMode } = useVideoCall();
  const { setViewMode } = useVideoCallDispatch();

  const handleClickVideoPlayerCard = (
    participant: ParticipantPropertiesPayload
  ) => {
    if (participant.userId === viewMode.activeSpeaker) {
      setViewMode({ mode: "grid" });
    } else {
      setViewMode({
        mode: "speaker",
        activeSpeaker: participant.userId,
      });
    }
  };

  const activeSpeakerParticipant = participants.find(
    (participant) => participant.userId === viewMode.activeSpeaker
  );

  return (
    <VideoPlayerContainer className={styles.speakerViewContainer}>
      {/* Active Speaker Video Player Card */}
      <VideoPlayerCard
        className={styles.activeSpeakerVideoPlayerCard}
        onClick={handleClickVideoPlayerCard}
        participant={activeSpeakerParticipant!}
      />

      <Box className={styles.speakerVideoRowContainer}>
        {participants.map((participant) => (
          <React.Fragment key={participant.userId}>
            {participant.userId !== viewMode.activeSpeaker && (
              <VideoPlayerCard
                className={styles.speakerVideoPlayerCard}
                participant={participant}
                onClick={handleClickVideoPlayerCard}
              />
            )}
          </React.Fragment>
        ))}
      </Box>
    </VideoPlayerContainer>
  );
};
