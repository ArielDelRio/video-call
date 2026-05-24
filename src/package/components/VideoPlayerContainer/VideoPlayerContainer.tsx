import { PropsWithChildren } from "react";
import styles from "./VideoPlayerContainer.module.css";

export interface VideoPlayerContainerProps extends PropsWithChildren {
  className?: string;
}

export const VideoPlayerContainer = ({
  children,
  className = "",
}: VideoPlayerContainerProps) => {
  return (
    <video-player-container
      class={`${styles.videoPlayerContainer} ${className}`}
    >
      {children}
    </video-player-container>
  );
};
