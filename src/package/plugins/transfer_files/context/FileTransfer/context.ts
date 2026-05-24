import { createContext, useContext } from "react";
import { Dispatch, State } from "./types";

export const FileTransferStateContext = createContext<State | undefined>(
  undefined
);
export const FileTransferDispatchContext = createContext<Dispatch | undefined>(
  undefined
);

export const useFileTransferState = (): State => {
  const ctx = useContext(FileTransferStateContext);
  if (!ctx)
    throw new Error(
      "useFileTransferState must be used within FileTransferProvider"
    );
  return ctx;
};

export const useFileTransferDispatch = (): Dispatch => {
  const ctx = useContext(FileTransferDispatchContext);
  if (!ctx)
    throw new Error(
      "useFileTransferDispatch must be used within FileTransferProvider"
    );
  return ctx;
};
