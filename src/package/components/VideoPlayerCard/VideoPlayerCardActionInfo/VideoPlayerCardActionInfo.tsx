import { useVideoCall } from "@/package/context/VideoCall/context";
import {
  Mic,
  MicOff,
  Videocam,
  VideocamOff,
  MicNone,
} from "@mui/icons-material";
import {
  alpha,
  Box,
  colors,
  keyframes,
  Typography,
  useTheme,
} from "@mui/material";
import { ParticipantPropertiesPayload } from "@zoom/videosdk";

const strokePulse = keyframes`
  0% {
    stroke: ${colors.green[500]};
    stroke-width: 0;
    stroke-opacity: 0.2;
  }
  50% {
    stroke: auto;
    stroke-width: .5;
    stroke-opacity: 1;
  }
  100% {
    stroke: ${colors.green[500]};
    stroke-width: 0;
    stroke-opacity: 0.6;
  }
`;

interface VideoPlayerCardActionInfoProps extends React.PropsWithChildren<{}> {
  participant: ParticipantPropertiesPayload;
  isActiveSpeaker?: boolean;
}

export const VideoPlayerCardActionInfo = ({
  participant,
  isActiveSpeaker,
  children,
}: VideoPlayerCardActionInfoProps) => {
  const { currentParticipant } = useVideoCall();
  const theme = useTheme();
  const isCurrentParticipant =
    participant.userId === currentParticipant?.userId;

  return (
    <Box
      onClick={(e) => e.stopPropagation()}
      sx={{
        display: "flex",
        alignItems: "center",
        gap: 1,
        backgroundColor: alpha(theme.palette.grey[800], 0.5),
        backdropFilter: "blur(6px)",
        color: "white",
        px: 2,
        py: 0.75,
        borderRadius: 2,
        fontSize: "0.875rem",
        boxShadow: theme.shadows[2],
        maxWidth: "95%",
        overflow: "hidden",
        [theme.breakpoints.down("sm")]: {
          p: 0.5,
          px: 1,
          "& svg": {
            fontSize: "1.2rem",
          },
        },
      }}
    >
      {/* has video on icon */}
      {participant.bVideoOn ? <Videocam color="success" /> : <VideocamOff />}

      {/* has mic on icon */}
      {participant.muted === undefined || participant.muted ? (
        <MicOff />
      ) : (
        <>
          {isActiveSpeaker ? (
            <Mic
              color="success"
              sx={{
                "& path": {
                  animation: isActiveSpeaker
                    ? `${strokePulse} 1s infinite ease-in-out alternate`
                    : "none",
                },
              }}
            />
          ) : (
            <MicNone color="success" />
          )}
        </>
      )}

      {/* participant name */}

      <Typography
        variant="body1"
        sx={{
          display: "inline-block",
          whiteSpace: "nowrap",
          overflow: "hidden",
          textOverflow: "ellipsis",
          maxWidth: "100%",
          [theme.breakpoints.down("sm")]: {
            fontSize: ".8rem",
          },
          "&:hover": {
            overflow: "visible",
            textOverflow: "clip",
          },
        }}
      >
        {isCurrentParticipant && "(You) "}
        {participant.displayName || "Unknown"}
      </Typography>
      {children}
    </Box>
  );
};
