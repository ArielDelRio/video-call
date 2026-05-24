import { useCallback } from "react";

type AcceptableFileType =
  | "image/*"
  | "video/*"
  | "audio/*"
  | "application/pdf"
  | "text/plain"
  | (string & {});

type UseFilePickerOptions = {
  accept?: AcceptableFileType;
  multiple?: boolean;
};

export const useFilePicker = (options: UseFilePickerOptions = {}) => {
  const { accept = "*/*", multiple = true } = options;

  const pickFiles = useCallback((): Promise<File[]> => {
    return new Promise((resolve) => {
      const input = document.createElement("input");
      input.type = "file";

      input.accept = accept;
      input.multiple = multiple;

      input.style.position = "fixed";
      input.style.left = "-9999px";

      input.onchange = () => {
        const picked = input.files ? Array.from(input.files) : [];
        resolve(picked);
        input.remove();
      };

      document.body.appendChild(input);
      input.click();
    });
  }, [accept, multiple]);

  return { pickFiles };
};
