import { Box } from "@mui/material";
import { VideoPlayerCard } from "../VideoPlayerCard";
import { ParticipantPropertiesPayload } from "@zoom/videosdk";
import Draggable, { DraggableData, DraggableEvent } from "react-draggable";

interface VideoPlayerCardFloatingProps {
  participant: ParticipantPropertiesPayload;
}

import videoFloatingStyles from "./VideoPlayerCardFloating.module.css";
import { useRef, useState } from "react";

export const VideoPlayerCardFloating = ({
  participant,
}: VideoPlayerCardFloatingProps) => {
  const [position, setPosition] = useState({ x: 0, y: 1 });
  const [isSnapping, setIsSnapping] = useState(false);
  const elementRef = useRef<HTMLDivElement>(null);

  const handleStop = (_e: DraggableEvent, data: DraggableData) => {
    const parentElement = elementRef.current?.parentElement;
    const currentElement = elementRef.current;

    if (!parentElement || !currentElement) {
      setPosition({ x: 0, y: data.y });
      return;
    }

    const parentWidth = parentElement.offsetWidth;
    const elementWidth = currentElement.offsetWidth;

    const elementCenterX = data.x + elementWidth / 2;
    const containerCenterX = parentWidth / 2;

    let finalX: number;

    if (elementCenterX < containerCenterX) {
      finalX = 0;
    } else {
      finalX = parentWidth - elementWidth;
    }

    setIsSnapping(true);
    setPosition({ x: finalX, y: data.y });

    setTimeout(() => {
      setIsSnapping(false);
    }, 200);
  };

  return (
    <Draggable
      bounds="parent"
      position={position}
      defaultPosition={{ x: 0, y: 1 }}
      onStop={handleStop}
    >
      <Box
        ref={elementRef}
        sx={{
          position: "absolute",
          top: 1,
          left: 0,
          zIndex: 1,
          overflow: "hidden",
          transition: isSnapping ? "all 200ms ease-in-out" : "none",
        }}
      >
        <VideoPlayerCard
          className={`${videoFloatingStyles.floatingTileActive}`}
          participant={participant!}
          slots={{
            fullScreenButton: <></>,
            menu: <></>,
          }}
        />
      </Box>
    </Draggable>
  );
};
