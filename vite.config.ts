import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";
import dts from "vite-plugin-dts";

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");

  return {
    base: "/video-call/",
    plugins: [
      react(),
      dts({
        insertTypesEntry: true,
        outDir: "dist",
      }),
    ],
    envPrefix: "VIDEO_CALL_",
    resolve: {
      alias: {
        "@": path.resolve(__dirname, "src"),
      },
    },
    server: {
      port: Number(env.PORT) || 3000,
      host: true,
    },
    preview: {
      port: Number(env.PORT) || 3000,
      host: true,
    },
    build: {
      lib: {
        entry: path.resolve(__dirname, "src/package/index.ts"),
        name: "VideoCall",
        formats: ["es", "umd"],
        fileName: (format) => `index.${format}.js`,
      },
      minify: "terser",
      rollupOptions: {
        external: [
          "react",
          "react-dom",
          "@emotion/react",
          "@emotion/styled",
          "@mui/material",
          "@mui/system",
          "@mui/icons-material",
        ],
        output: {
          globals: {
            react: "React",
            "react-dom": "ReactDOM",
            "@emotion/react": "emotionReact",
            "@emotion/styled": "emotionStyled",
            "@mui/material": "muiMaterial",
            "@mui/system": "muiSystem",
            "@mui/icons-material": "muiIconsMaterial",
          },
        },
      },
    },
  };
});
