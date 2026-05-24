import { SideBarDispatch, State } from "./types";

export const INITIAL_STATE: State = {
  isOpen: false,
  chatMessages: [],
};

export const SIDE_BAR_DISPATCH: SideBarDispatch = {
  setIsOpen: () => {},
  toggleSideBar: () => {},
  addChatMessage: () => {},
  removeChatMessage: () => {},
  clearChatMessages: () => {},
};
