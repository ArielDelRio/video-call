import {
  FileTransferStateContext,
  FileTransferDispatchContext,
} from "./context";
import { PropsWithChildren, useMemo, useReducer } from "react";
import { fileTransferReducer, getInitialState } from "./reducer";
import { TransferRecord } from "./types";

interface FileTransferProviderProps extends PropsWithChildren {}

export function FileTransferProvider({ children }: FileTransferProviderProps) {
  const [state, dispatch] = useReducer(
    fileTransferReducer,
    undefined,
    getInitialState
  );

  const openSidebar = () => {
    dispatch({ type: "SIDEBAR_OPEN" });
  };

  const closeSidebar = () => {
    dispatch({ type: "SIDEBAR_CLOSE" });
  };

  const addTransfer = (transfer: TransferRecord) => {
    dispatch({ type: "ADD_TRANSFER", payload: transfer });
  };

  const removeTransferFile = (bid: string, fileId: string) => {
    dispatch({ type: "REMOVE_FILE", payload: { bid, fileId } });
  };

  const stateValue = useMemo(() => state, [state]);

  return (
    <FileTransferStateContext.Provider value={stateValue}>
      <FileTransferDispatchContext.Provider
        value={{
          openSidebar,
          closeSidebar,
          addTransfer,
          removeTransferFile,
        }}
      >
        {children}
      </FileTransferDispatchContext.Provider>
    </FileTransferStateContext.Provider>
  );
}
