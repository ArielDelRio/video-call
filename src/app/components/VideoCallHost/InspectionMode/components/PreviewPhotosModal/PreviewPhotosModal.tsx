import { Box, Dialog, Slide } from "@mui/material";
import { forwardRef, JSXElementConstructor, useEffect } from "react";
import CloseIcon from "@mui/icons-material/Close";
import DeleteForeverIcon from "@mui/icons-material/DeleteForever";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";

import {
  MainPhoto,
  StyledCloseButton,
  StyledPreviewItem,
  StyledPreviewList,
  StyledRemovePhotoButton,
  StyledSubmitButton,
} from "./PreviewPhotosModal.styles";
import { TransitionProps } from "@mui/material/transitions";
import { Photo } from "../../types/Photo";

interface PreviewPhotosModalProps {
  open: boolean;
  onClose: () => void;
  handleSubmitPhotos: () => Promise<unknown>;
  photos: Photo[];
  selectedPhoto: Photo | undefined;
  removePhoto: (photo: Photo) => void;
  selectPhoto: (photo: Photo) => void;
}

const Transition = forwardRef(function Transition(
  props: TransitionProps & {
    children: React.ReactElement<
      unknown,
      string | JSXElementConstructor<unknown>
    >;
  },
  ref: React.Ref<unknown>
) {
  return <Slide direction="up" ref={ref} {...props} />;
});

export const PreviewPhotosModal = ({
  photos,
  selectedPhoto,
  removePhoto,
  selectPhoto,
  open,
  onClose,
  handleSubmitPhotos,
}: PreviewPhotosModalProps) => {
  useEffect(() => {
    if (open && photos.length > 0 && !selectedPhoto) {
      selectPhoto(photos[0]);
    }
  }, [open]);

  const handleDeletePhotoClick = (photo: Photo) => {
    if (selectedPhoto === photo) {
      const nextPhotoIndex = photos.indexOf(photo) + 1;
      const prevPhotoIndex = photos.indexOf(photo) - 1;
      const photoToSelect = photos[nextPhotoIndex] || photos[prevPhotoIndex];

      if (photoToSelect) {
        selectPhoto(photoToSelect);
      } else {
        onClose();
      }
    }

    removePhoto(photo);
  };

  return (
    <Dialog
      data-ignore-interaction
      open={open}
      onClose={onClose}
      fullScreen
      sx={{
        zIndex: 1000000,
      }}
      slots={{
        transition: Transition,
      }}
      slotProps={{
        paper: {
          sx: {
            backgroundColor: "rgba(255, 255, 255, 0.1)",
            WebkitBackdropFilter: "blur(5px)",
            backdropFilter: "blur(5px)",
          },
        },
      }}
    >
      <StyledCloseButton onClick={onClose}>
        <CloseIcon fontSize="large" />
      </StyledCloseButton>
      <Box
        display="flex"
        flexDirection="column"
        alignItems="center"
        justifyContent="center"
        height="100vh"
      >
        {/* Main Photo selected */}
        <MainPhoto>
          <img src={selectedPhoto?.photoBase64} alt="Selected Photo" />
          <StyledRemovePhotoButton
            onClick={() => handleDeletePhotoClick(selectedPhoto!)}
            color="error"
          >
            <DeleteForeverIcon fontSize="large" />
          </StyledRemovePhotoButton>
        </MainPhoto>

        {/* Preview Images List */}
        <StyledPreviewList>
          {photos.map((photo, index) => (
            <StyledPreviewItem
              key={photo.photoBase64}
              onClick={() => selectPhoto(photo)}
              selected={selectedPhoto === photo}
            >
              <img src={photo.photoBase64} alt={`Preview ${index}`} />
            </StyledPreviewItem>
          ))}
        </StyledPreviewList>

        <Box mt={2} display="flex" justifyContent="center">
          <StyledSubmitButton
            fullWidth
            variant="contained"
            onClick={handleSubmitPhotos}
            startIcon={<CloudUploadIcon />}
            size="large"
          >
            {`Upload ${photos.length} photos`}
          </StyledSubmitButton>
        </Box>
      </Box>
    </Dialog>
  );
};
