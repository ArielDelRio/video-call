import { Box, Button, IconButton } from "@mui/material";
import { styled } from "@mui/system";

export const MainPhoto = styled(Box)(() => ({
  position: "relative",
  maxWidth: "1200px",
  maxHeight: "70vh",
  display: "flex",
  justifyContent: "center",
  borderRadius: "15px",
  boxShadow: "0px 4px 20px rgba(0, 0, 0, 0.1)",
  overflow: "hidden",
  "& img": {
    width: "100%",
    height: "100%",
    objectFit: "contain",
  },
}));

export const StyledPreviewList = styled(Box)(({ theme }) => ({
  backgroundColor: "rgba(255, 255, 255, 0.1)",
  gap: "10px",
  padding: "10px",
  marginTop: theme.spacing(2),
  width: "1000px",
  maxHeight: "15vh",
  overflowX: "auto",
  whiteSpace: "nowrap",
  display: "flex",
  flexDirection: "row",
  "&::-webkit-scrollbar": {
    height: "8px",
  },
  "&::-webkit-scrollbar-thumb": {
    backgroundColor: "rgba(255, 255, 255, 0.3)",
    borderRadius: "10px",
  },
}));

export const StyledPreviewItem = styled(Box)(
  ({ selected }: { selected: boolean }) => ({
    border: "2px solid transparent",
    borderRadius: "10px",
    borderImage: selected
      ? "linear-gradient(45deg, #2196F3 30%, #21CBF3 90%) 1"
      : "none",
    transition: "transform 0.3s ease, border 0.3s ease",
    overflow: "hidden",
    minWidth: "80px",
    minHeight: "80px",

    "& img": {
      width: "80px",
      height: "80px",
      objectFit: "cover",
      borderRadius: "10px",
      transition: "transform 0.3s ease",
      transform: selected ? "scale(1.1)" : "scale(1)",
    },
  })
);

export const StyledCloseButton = styled(IconButton)(() => ({
  position: "absolute",
  top: 10,
  right: 10,
  color: "white",
}));

export const StyledSubmitButton = styled(Button)(() => ({
  background: "linear-gradient(45deg, #2196F3 30%, #21CBF3 90%)",
  boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.3)",
  borderRadius: "8px",
  padding: "10px 20px",
  textTransform: "none",
}));

export const StyledRemovePhotoButton = styled(IconButton)(() => ({
  position: "absolute",
  top: "0",
  left: "0",
  borderRadius: "5px",
  p: "3px",
  backgroundColor: "rgba(255, 255, 255, 0.5)",
}));
