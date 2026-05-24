import { useEffect, useState } from "react";
import { useVideoCall } from "../context/VideoCall/context";
const DEFAULT_TIMEOUT = 3000;

export const useHideBarsInFullscreenMode = () => {
  const { viewMode } = useVideoCall();
  const [areBarsHidden, setAreBarsHidden] = useState(false);

  useEffect(() => {
    // if barsState is not defined, we set it to 'shown' by default
    if (!viewMode.barsState) {
      setAreBarsHidden(false);
      return;
    }

    if (viewMode.barsState?.mode === "auto") {
      if (!areBarsHidden) {
        const timeout = setTimeout(() => {
          setAreBarsHidden(true);
        }, DEFAULT_TIMEOUT);
        return () => clearTimeout(timeout);
      }
    } else {
      // If the mode is not auto, we set the bars state based on the mode 'hidden' or 'shown'
      setAreBarsHidden(viewMode.barsState.mode === "hidden");
    }
  }, [areBarsHidden, viewMode.barsState?.mode]);

  useEffect(() => {
    if (viewMode.barsState?.mode !== "auto") {
      return;
    }

    const handleInteraction = (e: MouseEvent | TouchEvent) => {
      const target = e.target as HTMLElement;
      const tag = target.tagName.toLowerCase();

      const isInteractive =
        tag === "button" ||
        tag === "input" ||
        tag === "textarea" ||
        target.closest("[data-ignore-interaction]");

      if (isInteractive) return;
      setAreBarsHidden(false);
    };

    document.addEventListener("click", handleInteraction);

    return () => {
      document.removeEventListener("click", handleInteraction);
    };
  }, [viewMode.barsState?.mode]);

  return {
    areBarsHidden,
    showBars: () => setAreBarsHidden(false),
  };
};
