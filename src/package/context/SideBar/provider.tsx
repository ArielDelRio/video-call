import { useReducer } from "react";
import { SideBarContext, SideBarDispatchContext } from "./context";
import { INITIAL_STATE } from "./constants";
import { sideBarReducer } from "./reducer";
import { ChatMessage } from "@zoom/videosdk";

interface SideBarProviderProps extends React.PropsWithChildren {}

export const SideBarProvider = ({ children }: SideBarProviderProps) => {
  const [sidebar, dispatch] = useReducer(sideBarReducer, INITIAL_STATE);

  const setIsOpen = (isOpen: boolean) => {
    dispatch({ type: "SET_IS_OPEN", payload: isOpen });
  };

  const toggleSideBar = () => {
    setIsOpen(!sidebar.isOpen);
  };

  const addChatMessage = (message: ChatMessage) => {
    dispatch({ type: "ADD_CHAT_MESSAGE", payload: message });
  };

  const removeChatMessage = (messageId: string) => {
    dispatch({ type: "REMOVE_CHAT_MESSAGE", payload: messageId });
  };

  const clearChatMessages = () => {
    dispatch({ type: "CLEAR_CHAT_MESSAGES" });
  };

  return (
    <SideBarContext.Provider value={sidebar}>
      <SideBarDispatchContext.Provider
        value={{
          setIsOpen,
          toggleSideBar,
          addChatMessage,
          removeChatMessage,
          clearChatMessages,
        }}
      >
        {children}
      </SideBarDispatchContext.Provider>
    </SideBarContext.Provider>
  );
};
