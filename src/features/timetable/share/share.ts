export type ShareResult = 'shared' | 'cancelled' | 'failed'

/** Time between two downloads: browsers drop some of those started at once. */
const DOWNLOAD_GAP_MS = 400

/** Whether the phone's share sheet (KakaoTalk, Instagram, …) can take pictures. */
export function canShareImages(): boolean {
  if (typeof navigator.canShare !== 'function' || typeof navigator.share !== 'function') return false
  return navigator.canShare({ files: [new File(['png'], 'timetable.png', { type: 'image/png' })] })
}

/** Opens the share sheet once with all the pictures, and nothing else: some apps drop the files when text comes along. */
export async function shareImages(files: readonly File[]): Promise<ShareResult> {
  try {
    await navigator.share({ files: [...files] })
    return 'shared'
  } catch (error) {
    return error instanceof DOMException && error.name === 'AbortError' ? 'cancelled' : 'failed'
  }
}

/** Saves the pictures as downloads (computers, and browsers without a share sheet). */
export async function downloadImages(files: readonly File[]): Promise<void> {
  for (const [i, file] of files.entries()) {
    if (i > 0) await new Promise((resolve) => setTimeout(resolve, DOWNLOAD_GAP_MS))
    downloadImage(file)
  }
}

function downloadImage(file: File): void {
  const url = URL.createObjectURL(file)
  const link = document.createElement('a')
  link.href = url
  link.download = file.name
  link.click()
  // Give the browser a moment to start the download before letting go of the data.
  setTimeout(() => URL.revokeObjectURL(url), 10_000)
}
