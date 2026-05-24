// Define others plugins here
type plugins = "file-transfer";

export type Plugin = {
  name: plugins;
  options?: Record<string, any>;
};
