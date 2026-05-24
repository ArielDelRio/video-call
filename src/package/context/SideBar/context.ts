import { createContext, useContext } from "react";
import { SideBarDispatch, State } from "./types";
import { INITIAL_STATE, SIDE_BAR_DISPATCH } from "./constants";

export const SideBarContext = createContext<State>(INITIAL_STATE);

export const SideBarDispatchContext =
  createContext<SideBarDispatch>(SIDE_BAR_DISPATCH);

export const useSideBar = () => {
  const context = useContext(SideBarContext);
  if (!context) {
    throw new Error("useSideBar must be used within SideBarContext.Provider");
  }
  return context;
};

export const useSideBarDispatch = () => {
  const context = useContext(SideBarDispatchContext);
  if (!context) {
    throw new Error(
      "useSideBarDispatch must be used within SideBarDispatchContext.Provider"
    );
  }
  return context;
};
