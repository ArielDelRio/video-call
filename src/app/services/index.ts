import {
  ResolveFilesParams,
  ResolveFilesResponse,
  UploadFilesParams,
  UploadFilesResponse,
} from "./types";

export async function uploadFiles({
  url,
  files,
  sessionId,
  senderId,
  receiverId,
}: UploadFilesParams): Promise<UploadFilesResponse> {
  if (!url) {
    throw new Error("Upload URL is required");
  }

  const form = new FormData();
  files.forEach((f) => form.append("files", f));

  form.append("sessionId", sessionId);
  form.append("senderId", senderId.toString());
  form.append("receiverId", receiverId.toString());

  const res = await fetch(url, {
    method: "POST",
    body: form,
  });

  if (!res.ok) {
    const text = await res.text().catch(() => "");
    throw new Error(`Upload failed: ${res.status} ${text}`);
  }

  const body = await res.json();

  const data = body.data as UploadFilesResponse;
  if (!data?.bid) {
    throw new Error("Invalid upload response: missing bid");
  }
  return data;
}

export async function resolveFiles({
  url,
  sessionId,
  bid,
  senderId,
}: ResolveFilesParams): Promise<ResolveFilesResponse> {
  if (!url) {
    throw new Error("Resolve URL is required");
  }

  const res = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ sessionId, bid, senderId }),
  });

  if (!res.ok) {
    const text = await res.text().catch(() => "");
    throw new Error(`Resolve failed: ${res.status} ${text}`);
  }

  const body = await res.json();
  const data = body.data as ResolveFilesResponse;

  if (!data?.files || !Array.isArray(data.files)) {
    throw new Error("Invalid resolve response: missing files");
  }
  return data;
}

export async function downloadFile({
  url: downloadEndpoint,
  sessionId,
  senderId,
  bid,
  fileId,
}: {
  url: string;
  sessionId: string;
  senderId: string;
  bid: string;
  fileId: string;
}): Promise<{
  blob: Blob;
  fileName: string;
}> {
  const url = new URL(downloadEndpoint);
  url.search = new URLSearchParams({
    sessionId,
    senderId,
    bid,
    fileId,
  }).toString();

  const res = await fetch(url);
  if (!res.ok) throw new Error(`Download failed: ${res.status}`);

  const cd = res.headers.get("Content-Disposition");
  const fileName = filenameFromContentDisposition(cd) || fileId;

  const blob = await res.blob();

  return {
    blob,
    fileName,
  };
}

function filenameFromContentDisposition(header?: string | null) {
  if (!header) return null;
  const match =
    /filename\*?=(?:UTF-8'')?["']?([^"';]+)["']?/i.exec(header) ||
    /filename=["']?([^"']+)["']?/i.exec(header);
  return match?.[1] ? decodeURIComponent(match[1]) : null;
}
