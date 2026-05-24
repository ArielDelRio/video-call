import { useVideoCall, VideoPlayerCard, VideoPlayerContainer } from "@/package";
import styles from "./InspectionView.module.css";
import {
  CaptureButton,
  Counter,
  PreviewPhotosButton,
} from "../components/Camera/Camera.style";
import { CameraAlt } from "@mui/icons-material";
import { CircularProgress } from "@mui/material";
import { useTakePhoto } from "../hooks/useTakePhoto";
import { useState } from "react";
import { PreviewPhotosModal } from "../components/PreviewPhotosModal/PreviewPhotosModal";

export const InspectionView = () => {
  const { setNotification, participants, viewMode } = useVideoCall();
  const [openPreviewPhotosModal, setOpenPreviewPhotosModal] = useState(false);

  const participantToInspect = participants.find(
    (p) => p.userId === viewMode.activeSpeaker
  );

  if (!participantToInspect) {
    setNotification({
      type: "error",
      message: "Participant to inspect not found.",
    });
    return null;
  }

  const {
    photos,
    isCapturingPhoto,
    selectedPhoto,
    onCapture,
    selectPhoto,
    removePhoto,
  } = useTakePhoto(participantToInspect);

  const lastPhoto = photos[photos.length - 1];

  return (
    <VideoPlayerContainer
      className={`${styles.fullScreenVideoPlayerContainer}`}
    >
      <VideoPlayerCard
        className={`${styles.fullScreenVideoPlayerCard}`}
        participant={participantToInspect}
        slots={{
          fullScreenButton: <></>,
          menu: <></>,
        }}
      />

      {lastPhoto && (
        <PreviewPhotosButton
          onClick={() => setOpenPreviewPhotosModal(true)}
          // disabled={isSubmittingPhotos}
          data-ignore-interaction
        >
          {/* {isSubmittingPhotos && (
                  <CircularProgress
                    size={56}
                    sx={{
                      position: "absolute",
                      color: "white",
                    }}
                  />
                )} */}
          <img src={lastPhoto.photoBase64} alt="Preview" />
          {photos.length > 0 && <Counter>{photos.length}</Counter>}
        </PreviewPhotosButton>
      )}

      <CaptureButton
        disabled={isCapturingPhoto}
        onClick={onCapture}
        data-ignore-interaction
      >
        {isCapturingPhoto && (
          <CircularProgress
            color="primary"
            size={56}
            sx={{
              position: "absolute",
            }}
          />
        )}
        <CameraAlt
          fontSize="large"
          color={isCapturingPhoto ? "info" : "inherit"}
        />
      </CaptureButton>

      <PreviewPhotosModal
        photos={photos}
        selectPhoto={selectPhoto}
        removePhoto={removePhoto}
        selectedPhoto={selectedPhoto}
        handleSubmitPhotos={async () => {}}
        // photos={photos}
        // selectedPhoto={selectedPhoto}
        // removePhoto={removePhoto}
        // selectPhoto={selectPhoto}
        open={openPreviewPhotosModal}
        onClose={() => setOpenPreviewPhotosModal(false)}
        // handleSubmitPhotos={handleSubmitPhotos}
      />
    </VideoPlayerContainer>
  );
};
