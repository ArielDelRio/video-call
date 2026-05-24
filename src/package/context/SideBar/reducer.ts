import type { State, Action } from "./types";

export function sideBarReducer(state: State, action: Action): State {
  switch (action.type) {
    case "SET_IS_OPEN": {
      return {
        ...state,
        isOpen: action.payload,
      };
    }
    case "ADD_CHAT_MESSAGE": {
      return {
        ...state,
        chatMessages: [...state.chatMessages, action.payload],
      };
    }
    case "REMOVE_CHAT_MESSAGE": {
      return {
        ...state,
        chatMessages: state.chatMessages.filter(
          (msg) => msg.id !== action.payload
        ),
      };
    }
    case "CLEAR_CHAT_MESSAGES": {
      return {
        ...state,
        chatMessages: [],
      };
    }
  }
}
