export const getPhotoUriByImageCapture = async (
  mediaStream: MediaStream
): Promise<string | undefined> => {
  try {
    const track = mediaStream.getVideoTracks()[0];
    const imageCapture = new ImageCapture(track);
    const blob = await imageCapture.takePhoto();
    const photoUri = URL.createObjectURL(blob);

    return photoUri;
  } catch (error) {
    console.log("Error taking photo", error);
    return;
  }
};

export const getPhotoUriByCanvas = (videoElement: HTMLVideoElement): string => {
  if (!videoElement) {
    throw new Error("videoElement is not defined");
  }

  let photoUri = "";
  const canvas = document.createElement("canvas");
  canvas.width = videoElement.videoWidth;
  canvas.height = videoElement.videoHeight;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    ctx.drawImage(videoElement, 0, 0, canvas.width, canvas.height);
    photoUri = canvas.toDataURL("image/png", 1.0);
  }

  return photoUri;
};

export const convertBase64ToBlob = async (
  base64Image: string
): Promise<Blob> => {
  const base64Response = await fetch(base64Image);
  return await base64Response.blob();
};
