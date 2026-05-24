export type UploadFilesParams = {
  url?: string;
  files: File[];
  sessionId: string;
  senderId: number;
  receiverId: number;
};

export type UploadFilesResponse = {
  bid: string;
  files: { id: string; name: string; size: number; type: string }[];
};

export type ResolveFilesParams = {
  url?: string;
  sessionId: string;
  senderId: number;
  bid: string;
  count: number;
};

export type ResolveFilesResponse = {
  bid: string;
  files: { id: string; name: string; size: number; type: string }[];
  senderId: string;
};
