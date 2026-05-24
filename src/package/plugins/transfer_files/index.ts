import { FileItem, TransferRecord } from "./context/FileTransfer/types";
import { TransferFilesSideBarButton } from "./components/TransferFilesSideBarButton/TransferFilesSideBarButton";
import { TransferFilesSideBarPanel } from "./components/TransferFilesSideBarPanel/TransferFilesSideBarPanel";

import {
  useFileTransferOnReceiveReadyFilesCommand,
  useFileTransferSendReadyFilesCommand,
} from "./hooks/useFileTransfer";
import { FileTransferProvider } from "./context/FileTransfer/provider";
export {
  // provider
  FileTransferProvider,

  // hooks
  useFileTransferOnReceiveReadyFilesCommand,
  useFileTransferSendReadyFilesCommand,

  // components
  TransferFilesSideBarPanel,
  TransferFilesSideBarButton,
};

export type { FileItem, TransferRecord };
