import { useVideoCall } from "@/package/context/VideoCall/context";
import { VideoQuality } from "@zoom/videosdk";
import { useEffect, useRef } from "react";

interface VideoSlotProps {
  userId: number;
  bVideoOn: boolean;
}

export const VideoSlot = ({ userId, bVideoOn }: VideoSlotProps) => {
  const { device } = useVideoCall();
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const renderVideo = async () => {
      if (!containerRef.current) return;

      if (bVideoOn) {
        const userVideo = await device.stream?.attachVideo(
          userId,
          VideoQuality.Video_720P
        );

        containerRef.current.innerHTML = "";
        containerRef.current.appendChild(userVideo as Node);
      } else {
        await device.stream?.detachVideo(userId);
      }
    };

    renderVideo();
  }, [device.stream, bVideoOn, userId]);

  return (
    <div
      ref={containerRef}
      style={{
        width: "100%",
        height: "100%",
      }}
    />
  );
};
