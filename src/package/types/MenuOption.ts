import { ReactElement } from "react";
import { MenuItemProps } from "@mui/material";

export type MenuOption =
  | {
      type: "default";
      key: string;
      label: string;
      action: () => void;
      hide?: boolean;
      color?: string;
    }
  | {
      type: "custom";
      key: string;
      element: ReactElement<MenuItemProps>;
      hide?: boolean;
    };
