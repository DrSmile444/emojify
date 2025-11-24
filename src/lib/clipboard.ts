/**
 * Copy plain text to the system clipboard.
 */
export async function copyTextToClipboard(text: string): Promise<void> {
  if (!navigator.clipboard) {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.left = '-9999px';
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand('copy');
    document.body.removeChild(textarea);
    return;
  }

  await navigator.clipboard.writeText(text);
}

/**
 * Copy an image (fetched by URL) to the system clipboard, if supported.
 */
export async function copyImageUrlToClipboard(url: string): Promise<void> {
  if (!navigator.clipboard || typeof ClipboardItem === 'undefined') {
    throw new Error('Image clipboard is not supported in this browser');
  }

  const response = await fetch(url);
  if (!response.ok) {
    throw new Error('Failed to fetch emoji image');
  }

  const blob = await response.blob();
  const item = new ClipboardItem({ [blob.type]: blob });

  await navigator.clipboard.write([item]);
}
