export type FileType = {
  extension: string;
  type: string;
  mimeType: string;
};

export const fileTypes: FileType[] = [
  { extension: "mp4", type: "video", mimeType: "video/mp4" },
  { extension: "mov", type: "video", mimeType: "video/quicktime" },
  { extension: "mkv", type: "video", mimeType: "video/x-matroska" },
  { extension: "avi", type: "video", mimeType: "video/x-msvideo" },
  { extension: "mp3", type: "audio", mimeType: "audio/mpeg" },
  { extension: "wav", type: "audio", mimeType: "audio/wav" },
  { extension: "aac", type: "audio", mimeType: "audio/aac" },
  { extension: "ogg", type: "audio", mimeType: "audio/ogg" },
  { extension: "gif", type: "image", mimeType: "image/gif" },
  { extension: "webp", type: "image", mimeType: "image/webp" },
];

export const acceptedFileTypes = {
  "image/*": [".jpg", ".jpeg", ".png", ".gif", ".bmp", ".webp", ".ico", ".tif", ".tiff", ".svg", ".raw", ".tga"],
  "audio/*": [],
  "video/*": [],
};
