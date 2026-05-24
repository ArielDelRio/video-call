import { Stack } from "@/package/layouts/Stack";
import { Typography } from "@mui/material";

export const OnVideoCallView = () => {
  return (
    <Stack>
      <Stack.Segment
        flex={1}
        display={"flex"}
        justifyContent={"center"}
        alignItems={"center"}
      >
        <Typography variant="h6" color="gray">
          You are currently in a video call.
        </Typography>
      </Stack.Segment>
    </Stack>
  );
};
