export type FileItem = {
  id: string;
  name: string;
  size: number;
  type: string;
};

export type TransferRecord = {
  bid: string;
  senderId?: number;
  receiverId?: number;
  count: number;
  files: FileItem[];
  direction: "sent" | "received";
  createdAt: number;
};

export type FileReadyPayload = {
  bid: string;
  count: number;
};

export type State = {
  sidebarOpen: boolean;
  loading: boolean;
  error: string | null;
  transfers: TransferRecord[];
};

export type Action =
  | { type: "SIDEBAR_OPEN" }
  | { type: "SIDEBAR_CLOSE" }
  | { type: "SIDEBAR_TOGGLE" }
  | { type: "SET_LOADING"; payload: boolean }
  | { type: "SET_ERROR"; payload: string | null }
  | { type: "ADD_TRANSFER"; payload: TransferRecord }
  | { type: "REMOVE_FILE"; payload: { bid: string; fileId: string } }
  | { type: "RESET" };

export type Dispatch = {
  openSidebar: () => void;
  closeSidebar: () => void;
  addTransfer: (transfer: TransferRecord) => void;
  removeTransferFile: (bid: string, fileId: string) => void;
};
