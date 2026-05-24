import { alpha, Button, styled } from "@mui/material";

export const ActionButton = styled(Button)(({ theme }) => ({
  backgroundColor: alpha(theme.palette.grey[800], 0.5),
  backdropFilter: "blur(6px)",
  color: theme.palette.common.white,
  px: 2,
  py: 0.75,
  borderRadius: 4,
  textTransform: "none",
  fontWeight: 500,
  boxShadow: theme.shadows[2],
  transition: "all 0.3s ease",
  "&:hover": {
    backgroundColor: theme.palette.grey[900],
    backdropFilter: "none",
    opacity: 1,
  },
  [theme.breakpoints.down("sm")]: {
    px: 1.5,
    py: 0.5,
    fontSize: "0.85rem",
    "& svg": {
      fontSize: "1.25rem",
    },
  },
}));
