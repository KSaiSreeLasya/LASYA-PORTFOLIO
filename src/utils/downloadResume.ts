let isDownloadInFlight = false;

export async function triggerResumeDownload(
  url: string,
  fileName: string
): Promise<boolean> {
  if (isDownloadInFlight) return false;
  isDownloadInFlight = true;

  try {
    const response = await fetch(url, { credentials: 'same-origin' });
    if (!response.ok) {
      throw new Error(`Download failed (${response.status})`);
    }

    const buffer = await response.arrayBuffer();
    const pdfBlob = new Blob([buffer], { type: 'application/pdf' });
    const blobUrl = URL.createObjectURL(pdfBlob);

    const anchor = document.createElement('a');
    anchor.href = blobUrl;
    anchor.download = fileName;
    anchor.style.display = 'none';
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);

    window.setTimeout(() => {
      URL.revokeObjectURL(blobUrl);
    }, 4000);

    return true;
  } catch {
    const fallbackAnchor = document.createElement('a');
    fallbackAnchor.href = url;
    fallbackAnchor.download = fileName;
    fallbackAnchor.style.display = 'none';
    document.body.appendChild(fallbackAnchor);
    fallbackAnchor.click();
    document.body.removeChild(fallbackAnchor);
    return false;
  } finally {
    window.setTimeout(() => {
      isDownloadInFlight = false;
    }, 900);
  }
}
