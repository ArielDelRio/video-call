import { colors, keyframes, styled } from "@mui/material";
import IconButton from "@mui/material/IconButton";

export const FullscreenVideo = styled("video")({
  width: "100vw",
  height: "100vh",
  position: "absolute",
  top: 0,
  left: 0,
  zIndex: 10000,
  backgroundColor: colors.grey[900],
});

const CustomIconButton = styled(IconButton)(() => ({
  position: "absolute",
  zIndex: 100001,
  color: "#fff",
  transition: "all 0.3s ease",
  boxShadow:
    "0px 3px 5px -1px rgba(0, 0, 0, .2), 0px 6px 10px 0px rgba(0, 0, 0, .14), 0px 1px 18px 0px rgba(0, 0, 0, .12)",
  padding: "10px",
}));

export const CloseButton = styled(CustomIconButton)({
  right: "10px",
  top: "10px",
  backgroundColor: colors.red[600],
  "&:hover": {
    backgroundColor: colors.red[700],
  },
});

export const CaptureButton = styled(CustomIconButton)({
  bottom: "30px",
  left: "50%",
  transform: "translateX(-50%)",
  backgroundColor: "white",
  color: colors.grey[900],
  "&:hover": {
    backgroundColor: colors.grey[300],
  },

  "&.Mui-disabled": {
    backgroundColor: colors.grey[200],
    color: colors.grey[500],
    opacity: 0.6,
    cursor: "not-allowed",
    boxShadow: "none",
  },
});

// PreviewButton and animation
const pulseEffect = keyframes`
  0% {
    transform: scale(1);
    opacity: 0.8; 
    box-shadow: 0 0 0 0 rgba(0, 0, 0, 0.2);
  }
  50% {
    transform: scale(1.05);  
    opacity: 1;  
    box-shadow: 0 0 10px 5px rgba(0, 0, 0, 0.2);
  }
  100% {
    transform: scale(1);
    opacity: 1;
    box-shadow: 0 0 0 0 rgba(0, 0, 0, 0.2);
  }
`;

export const PreviewPhotosButton = styled(CaptureButton)({
  bottom: "30px",
  left: "50%",
  transform: "translateX(-250%)",
  backgroundColor: "white",
  width: "55px",
  height: "55px",
  padding: "0",
  border: "2px solid lightgrey",
  img: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
    borderRadius: "50%",
    animation: `${pulseEffect} 0.5s ease`,
  },
});

export const Counter = styled("div")({
  position: "absolute",
  top: "-10px",
  right: "-10px",
  backgroundColor: "red",
  color: "white",
  borderRadius: "50%",
  width: "20px",
  height: "20px",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  fontSize: "12px",
});
