import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";
import dts from "vite-plugin-dts";

export default defineConfig({
  plugins: [
    react(),
    dts({
      insertTypesEntry: true,
      outDir: "dist",
      entryRoot: "src/package",
      include: ["src/**/*"],
    }),
  ],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "src"),
    },
  },
  envPrefix: "VIDEO_CALL_",
  build: {
    lib: {
      entry: {
        index: path.resolve(__dirname, "src/package/index.ts"),
        "plugins/transfer_files/index": path.resolve(
          __dirname,
          "src/package/plugins/transfer_files/index.ts"
        ),
      },
      formats: ["es"],
      fileName: (_format, entryName) => `${entryName}.es.js`,
    },
    outDir: "dist",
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
    sourcemap: true,
    emptyOutDir: true,
    cssCodeSplit: false,
  },
});
