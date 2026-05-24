import { ChatMessage } from "@zoom/videosdk";

export type State = {
  isOpen: boolean;
  chatMessages: ChatMessage[];
};

export type Action =
  | { type: "SET_IS_OPEN"; payload: boolean }
  | {
      type: "ADD_CHAT_MESSAGE";
      payload: ChatMessage;
    }
  | {
      type: "REMOVE_CHAT_MESSAGE";
      payload: string;
    }
  | { type: "CLEAR_CHAT_MESSAGES" };

export type SideBarDispatch = {
  setIsOpen: (isOpen: boolean) => void;
  toggleSideBar: () => void;
  addChatMessage: (message: ChatMessage) => void;
  removeChatMessage: (messageId: string) => void;
  clearChatMessages: () => void;
};
