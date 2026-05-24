import { Box, useTheme } from "@mui/material";

interface SessionTopBarProps extends React.PropsWithChildren {}

export const SessionTopBar = ({ children }: SessionTopBarProps) => {
  const theme = useTheme();

  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        px: 3,
        py: 1,
        borderBottom: `1px solid ${theme.palette.divider}`,
        boxShadow: theme.shadows[1],
        bgcolor: theme.palette.background.paper,
        color: theme.palette.text.primary,
        minHeight: 57,
      }}
    >
      {children}
    </Box>
  );
};
