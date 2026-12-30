import { File } from 'expo-file-system';

/**
 * Turns a captured photo into something FormData can upload.
 * Expo's fetch needs a File here: the older `{ uri, name, type }` object throws.
 */
export async function toFramePart(uri: string): Promise<Blob> {
  return new File(uri) as unknown as Blob;
}

/** Photos must not stay on the phone after they were sent. */
export function discardFrame(uri: string) {
  try {
    const file = new File(uri);
    if (file.exists) file.delete();
  } catch {
    // It lives in the cache folder, which the OS also clears.
  }
}
