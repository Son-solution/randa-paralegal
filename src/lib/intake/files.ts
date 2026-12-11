/**
 * DEMO document handling.
 *
 * Files are checked in the browser only. Just the metadata (name, type, size)
 * is kept in memory to show the list – the file content is never read,
 * uploaded, transmitted or stored.
 */
import { uploads } from "@/config/booking";
import { de, type IntakeText } from "./text";

export type FileMeta = { id: string; name: string; ext: string; size: number };
export type FileError = { name: string; msg: string };

export function sizeLabel(b: number, tx: IntakeText = de): string {
  if (b < 1024 * 1024) return Math.max(1, Math.round(b / 1024)) + " KB";
  return (b / 1024 / 1024).toFixed(1).replace(".", tx.files.decimal) + " MB";
}

const MAX_MB = Math.round(uploads.maxBytes / 1024 / 1024);

export function addFileMeta(
  current: FileMeta[],
  incoming: ArrayLike<{ name: string; size: number }>,
  tx: IntakeText = de,
): { files: FileMeta[]; errors: FileError[]; added: number } {
  const files = current.slice();
  const errors: FileError[] = [];
  let added = 0;
  const allowed: readonly string[] = uploads.extensions;
  Array.from(incoming).forEach((f) => {
    const name = String(f.name || tx.files.fallbackName);
    const ext = (name.split(".").pop() || "").toLowerCase();
    if (!allowed.includes(ext)) {
      errors.push({ name, msg: tx.files.type });
      return;
    }
    if (f.size > uploads.maxBytes) {
      errors.push({ name, msg: tx.files.tooBig(MAX_MB, sizeLabel(f.size, tx)) });
      return;
    }
    if (f.size === 0) {
      errors.push({ name, msg: tx.files.empty });
      return;
    }
    if (files.some((x) => x.name === name && x.size === f.size)) {
      errors.push({ name, msg: tx.files.duplicate });
      return;
    }
    if (files.length >= uploads.maxFiles) {
      errors.push({ name, msg: tx.files.max(uploads.maxFiles) });
      return;
    }
    files.push({
      id: "f" + Date.now() + "-" + Math.random().toString(36).slice(2, 7),
      name,
      ext: ext.toUpperCase().slice(0, 4),
      size: f.size,
    });
    added++;
  });
  return { files, errors, added };
}
