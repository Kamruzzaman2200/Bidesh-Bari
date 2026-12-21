import localforage from "localforage";

const cvVault = localforage.createInstance({
  name: "bidesh_bari_vault",
  storeName: "cv_attachments",
});

const readFileAsDataUrl = (file) =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(reader.error || new Error("Failed to read file"));
    reader.readAsDataURL(file);
  });

/**
 * Persists an uploaded CV / document file in browser IndexedDB keyed by storageKey.
 */
export async function saveAttachmentFile(storageKey, file) {
  if (!storageKey || !file) return null;
  const dataUrl = await readFileAsDataUrl(file);
  const record = {
    storageKey,
    dataUrl,
    originalName: file.name,
    mimeType: file.type || "application/octet-stream",
    sizeKB: Math.max(1, Math.round(file.size / 1024)),
    savedAt: new Date().toISOString(),
  };
  await cvVault.setItem(storageKey, record);
  return record;
}

/**
 * Retrieves an uploaded CV / document record from browser IndexedDB.
 */
export async function getAttachmentFile(storageKey) {
  if (!storageKey) return null;
  try {
    return await cvVault.getItem(storageKey);
  } catch {
    return null;
  }
}

/**
 * Converts a stored DataURL record into a temporary browser Blob URL for iframe / tab viewing.
 */
export function createAttachmentBlobUrl(record) {
  if (!record?.dataUrl) return null;
  try {
    const parts = record.dataUrl.split(",");
    const header = parts[0] || "";
    const base64 = parts[1] || "";
    const mimeMatch = header.match(/data:(.*?);base64/);
    const mime = record.mimeType || (mimeMatch ? mimeMatch[1] : "application/octet-stream");
    const binary = atob(base64);
    const len = binary.length;
    const bytes = new Uint8Array(len);
    for (let i = 0; i < len; i += 1) {
      bytes[i] = binary.charCodeAt(i);
    }
    const blob = new Blob([bytes], { type: mime });
    return URL.createObjectURL(blob);
  } catch {
    return null;
  }
}

/**
 * Downloads a stored attachment record back to disk cleanly.
 */
export function downloadAttachmentRecord(record, fallbackName = "candidate_cv.pdf") {
  const blobUrl = createAttachmentBlobUrl(record);
  if (!blobUrl) return false;
  const anchor = document.createElement("a");
  anchor.href = blobUrl;
  anchor.download = record.originalName || fallbackName;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  setTimeout(() => URL.revokeObjectURL(blobUrl), 4000);
  return true;
}
