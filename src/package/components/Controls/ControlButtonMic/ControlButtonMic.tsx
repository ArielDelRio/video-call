import {
  IconButton,
  ButtonGroup,
  Menu,
  MenuItem,
  useTheme,
} from "@mui/material";
import { ArrowDropDown, Mic, MicOff } from "@mui/icons-material";
import { useState } from "react";
import {
  useVideoCall,
  useVideoCallDispatch,
} from "@/package/context/VideoCall/context";

export const ControlButtonMic = () => {
  const { device, currentParticipant } = useVideoCall();
  const { setNotification } = useVideoCallDispatch();
  const theme = useTheme();

  const [activeSpeaker, setActiveSpeaker] = useState(
    device.activeSpeaker || "default"
  );
  const [activeMic, setActiveMic] = useState(device.activeMic || "default");
  const isAudioMuted = currentParticipant?.muted ?? true;

  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);

  const handleMenuOpen = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleMicSelect = async (microphoneDeviceId: string) => {
    if (activeMic !== microphoneDeviceId) {
      try {
        await device.stream?.switchMicrophone(microphoneDeviceId);
        setActiveMic(microphoneDeviceId);
      } catch (error) {
        setNotification({
          message: "Failed to switch microphone",
          type: "error",
          autoHideDuration: 3000,
        });
      }
    }

    handleMenuClose();
  };

  const handleSpeakerSelect = async (microphoneDeviceId: string) => {
    if (activeSpeaker !== microphoneDeviceId) {
      try {
        await device.stream?.switchSpeaker(microphoneDeviceId);
        setActiveSpeaker(microphoneDeviceId);
      } catch (error) {
        setNotification({
          message: "Failed to switch speaker",
          type: "error",
          autoHideDuration: 3000,
        });
      }
    }
    handleMenuClose();
  };

  const handleToggleAudio = async () => {
    // If the user is not joined to audio (not connected to the microphone), the value is undefined
    if (currentParticipant?.muted === undefined) {
      try {
        await device.stream?.startAudio();
      } catch (error: any) {
        setNotification({
          message: `Failed to start audio: ${error.message} `,
          type: "error",
          autoHideDuration: 3000,
        });
      }
    } else {
      currentParticipant.muted
        ? await device.stream?.unmuteAudio()
        : await device.stream?.muteAudio();
    }
  };

  return (
    <>
      <ButtonGroup
        disableElevation
        sx={{
          borderRadius: 2,
          overflow: "hidden",
          bgcolor: theme.palette.background.paper,
          boxShadow: theme.shadows[1],
          alignItems: "center",
        }}
      >
        <IconButton
          onClick={handleToggleAudio}
          color={isAudioMuted ? "default" : "primary"}
          sx={{
            borderRight: `1px solid ${theme.palette.divider}`,
            borderRadius: 0,
          }}
        >
          {isAudioMuted ? <MicOff /> : <Mic />}
        </IconButton>
        <IconButton
          onClick={handleMenuOpen}
          color="default"
          sx={{
            borderRadius: 0,
          }}
          disabled={!device.microphones.length && !device.audioSpeakers.length}
        >
          <ArrowDropDown />
        </IconButton>
      </ButtonGroup>

      <Menu anchorEl={anchorEl} open={open} onClose={handleMenuClose}>
        <MenuItem disabled>Microphones</MenuItem>
        {device.microphones?.map((microphone, index) => (
          <MenuItem
            key={microphone.deviceId}
            onClick={() => handleMicSelect(microphone.deviceId)}
            selected={
              (activeMic === "default" && index === 0) ||
              activeMic === microphone.deviceId
            }
          >
            {microphone.label || "Microphone"}
          </MenuItem>
        ))}
        {device.audioSpeakers.length > 0 && (
          <>
            <MenuItem disabled>Speakers</MenuItem>
            {device.audioSpeakers.map((speaker, index) => (
              <MenuItem
                key={speaker.deviceId}
                onClick={() => handleSpeakerSelect(speaker.deviceId)}
                selected={
                  (activeSpeaker === "default" && index === 0) ||
                  activeSpeaker === speaker.deviceId
                }
              >
                {speaker.label || "Speaker"}
              </MenuItem>
            ))}
          </>
        )}
      </Menu>
    </>
  );
};
