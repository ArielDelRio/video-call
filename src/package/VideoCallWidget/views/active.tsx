import { Stack } from "@/package/layouts/Stack";
import { ActionButton } from "../components/ActionButton/ActionButton";
import VideocamIcon from "@mui/icons-material/Videocam";
import VideoCallOutlinedIcon from "@mui/icons-material/VideoCallOutlined";
import { useVideoCallDispatch } from "@/package/context/VideoCall/context";

interface ActiveViewProps {}

const ActiveView = ({}: ActiveViewProps) => {
  const { setWidgetView } = useVideoCallDispatch();

  const handleClickActiveButton = () => {
    setWidgetView({ view: "create-join-session" });
  };

  return (
    <Stack>
      <Stack.Segment
        flex={0.7}
        display={"flex"}
        justifyContent={"center"}
        alignItems={"center"}
      >
        <VideocamIcon sx={{ fontSize: "10rem" }} color="disabled" />
      </Stack.Segment>
      <Stack.Segment flex={0.3}>
        <ActionButton
          color="primary"
          onClick={handleClickActiveButton}
          icon={<VideoCallOutlinedIcon fontSize="large" />}
        />
      </Stack.Segment>
    </Stack>
  );
};
export default ActiveView;
