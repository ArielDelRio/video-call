import { VideoPlayerCard } from "@/package/components/VideoPlayerCard/VideoPlayerCard";
import {
  useVideoCall,
  useVideoCallDispatch,
} from "@/package/context/VideoCall/context";
import styles from "./FullScreenView.module.css";
import { useEffect } from "react";
import { VideoPlayerCardFloating } from "@/package/components/VideoPlayerCard/VideoPlayerCardFloating/VideoPlayerCardFloating";
import { VideoPlayerContainer } from "@/package/components";

export const FullScreenView = () => {
  const { participants, viewMode, currentParticipant } = useVideoCall();
  const { setViewMode } = useVideoCallDispatch();

  const activeSpeaker = participants.find(
    (participant) => viewMode.activeSpeaker == participant.userId
  );

  const isCurrentParticipantActiveSpeaker =
    activeSpeaker?.userId === currentParticipant?.userId;

  useEffect(() => {
    if (!activeSpeaker) {
      setViewMode({
        mode: "grid",
        activeSpeaker: undefined,
      });
    }
  }, [viewMode.activeSpeaker]);

  return (
    <VideoPlayerContainer className={styles.fullScreenVideoPlayerContainer}>
      {!isCurrentParticipantActiveSpeaker && (
        <VideoPlayerCardFloating participant={currentParticipant!} />
      )}

      <VideoPlayerCard
        className={styles.fullScreenVideoPlayerCard}
        participant={activeSpeaker!}
      />
    </VideoPlayerContainer>
  );
};
