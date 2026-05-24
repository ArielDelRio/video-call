// styles.ts
import { IconButton as IconButtonMui, IconButtonProps } from "@mui/material";
import { styled } from "@mui/material/styles";

interface StyledIconButtonProps extends IconButtonProps {
  active: boolean;
  loading: boolean;
}

const createColorStyles = (
  active: boolean,
  loading: boolean,
  mainColor: string,
  hoverColor: string
) => ({
  color: active ? "#ffffff" : "#000000",
  backgroundColor: active ? mainColor : "#ffffff",
  "&:hover": {
    color: !active ? "#ffffff" : "#000000",
    backgroundColor: !active ? hoverColor : "#ffffff",
  },
  ...(loading && {
    position: "relative" as const,
    "&::after": {
      content: '""',
      position: "absolute" as const,
      width: "36px",
      height: "36px",
      border: "6px solid #ffffff",
      borderTopColor: mainColor,
      borderRadius: "50%",
      animation: "spinnerAnimation 800ms linear infinite",
      backgroundColor: "transparent",
    },
    "@keyframes spinnerAnimation": {
      from: {
        transform: "rotate(0deg)",
      },
      to: {
        transform: "rotate(360deg)",
      },
    },
  }),
});

const IconButton = styled(IconButtonMui, {
  shouldForwardProp: (prop) => prop !== "active" && prop !== "loading",
})<StyledIconButtonProps>(({ theme, color, active, loading }) => ({
  border: "1px solid",
  transition: "color 0.2s, background-color 0.2s",
  ...(color === "primary" &&
    createColorStyles(
      active,
      loading,
      theme.palette.info.dark,
      theme.palette.info.dark
    )),
  ...(color === "success" &&
    createColorStyles(
      active,
      loading,
      theme.palette.success.main,
      theme.palette.success.main
    )),
  ...(color === "error" &&
    createColorStyles(
      active,
      loading,
      theme.palette.error.main,
      theme.palette.error.main
    )),
}));

export default {
  IconButton,
};
