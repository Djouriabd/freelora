export async function toFramePart(uri: string): Promise<Blob> {
  return (await fetch(uri)).blob();
}

/** On web, captured frames are in-memory data URIs. */
export function discardFrame(_uri: string) {}
