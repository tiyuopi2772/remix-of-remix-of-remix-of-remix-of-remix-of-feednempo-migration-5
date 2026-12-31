/** Prebuilt 2160x2880 slide images in public/downloads; regenerate them whenever slide content changes. */
export function slideImageUrl(slide: number) {
  return `/downloads/nempo-slide-${slide}.jpg`;
}

function downloadBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 30_000);
}

export function isSafari() {
  return /^((?!chrome|android|crios|fxios|edg).)*safari/i.test(navigator.userAgent);
}

/** Returns "preview" when the caller should show the image for long-press / right-click saving. */
export async function deliverFile(blob: Blob, filename: string): Promise<"done" | "preview"> {
  const file = new File([blob], filename, { type: blob.type });
  const touch = matchMedia("(pointer: coarse)").matches;
  if (touch && navigator.canShare?.({ files: [file] })) {
    try { await navigator.share({ files: [file], title: filename }); return "done"; }
    catch (e) { if ((e as DOMException).name === "AbortError") return "done"; }
  }
  // Safari blocks downloads inside the editor preview frame; show the image instead.
  if (isSafari()) return "preview";
  downloadBlob(blob, filename);
  return "done";
}
