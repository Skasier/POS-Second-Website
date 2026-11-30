const MAX_FILE_SIZE = 50 * 1024 * 1024;
const ALLOWED_EXTENSIONS = new Set(["png", "jpg", "jpeg", "pdf"]);

export function getFileError(file) {
  const extension = file.name.split(".").pop()?.toLowerCase();

  if (!ALLOWED_EXTENSIONS.has(extension)) {
    return "Not allowed (PNG, JPG or PDF only)";
  }

  if (file.size > MAX_FILE_SIZE) {
    return "File exceeds 50 MB";
  }

  return "";
}

export function formatFileSize(size) {
  if (size >= 1024 * 1024) {
    return `${(size / (1024 * 1024)).toFixed(1)} MB`;
  }

  return `${Math.max(1, Math.round(size / 1024))} KB`;
}
