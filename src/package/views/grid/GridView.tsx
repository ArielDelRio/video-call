import { VideoPlayerCard } from "@/package/components/VideoPlayerCard/VideoPlayerCard";
import {
  useVideoCall,
  useVideoCallDispatch,
} from "@/package/context/VideoCall/context";
import { ParticipantPropertiesPayload } from "@zoom/videosdk";
import React from "react";
import { VideoPlayerContainer } from "@/package/components";

export const GridView = () => {
  const { participants } = useVideoCall();
  const { setViewMode } = useVideoCallDispatch();

  const handleClickVideoPlayerCard = (
    participant: ParticipantPropertiesPayload
  ) => {
    setViewMode({
      mode: "speaker",
      activeSpeaker: participant.userId,
    });
  };

  return (
    <VideoPlayerContainer>
      {participants.map((participant) => {
        return (
          <React.Fragment key={participant.userId}>
            <VideoPlayerCard
              participant={participant}
              onClick={handleClickVideoPlayerCard}
            />
          </React.Fragment>
        );
      })}
    </VideoPlayerContainer>
  );
};
