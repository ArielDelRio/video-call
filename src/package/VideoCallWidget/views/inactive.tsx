import { Stack } from "@/package/layouts/Stack";
import { Typography } from "@mui/material";

export const InactiveView = () => {
  return (
    <Stack>
      <Stack.Segment
        flex={1}
        display={"flex"}
        justifyContent={"center"}
        alignItems={"center"}
      >
        <Typography variant="h6" color="gray">
          Unable to initialize the Video Call Widget.
        </Typography>
      </Stack.Segment>
    </Stack>
  );
};
