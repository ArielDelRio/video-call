import App from "./App.tsx";
import "./index.css";
import { DEFAULT_CONFIG, VideoCallProvider } from "@/package";
import { createRoot } from "react-dom/client";

const container = document.getElementById("root");
const root = createRoot(container!);

const VideoCallDefaultConfigWithoutPreview = {
  ...DEFAULT_CONFIG,
  featuresOptions: {
    ...DEFAULT_CONFIG.featuresOptions,
    preview: {
      enable: false,
      isAllowModifyName: false,
    },
  },
};

root.render(
  <VideoCallProvider
    config={VideoCallDefaultConfigWithoutPreview}
    plugins={[{ name: "file-transfer" }]}
  >
    <App />
  </VideoCallProvider>
);
