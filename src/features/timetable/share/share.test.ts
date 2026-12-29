import { afterEach, describe, expect, test, vi } from 'vitest'
import { canShareImages, shareImages } from './share'

const image = () => new File(['png'], 'timetable.png', { type: 'image/png' })

afterEach(() => {
  vi.unstubAllGlobals()
})

describe('canShareImages', () => {
  test('is false where the browser has no file sharing', () => {
    vi.stubGlobal('navigator', {})
    expect(canShareImages()).toBe(false)
  })

  test('asks the browser whether it can share pictures', () => {
    vi.stubGlobal('navigator', { canShare: () => true, share: vi.fn() })
    expect(canShareImages()).toBe(true)
  })
})

describe('shareImages', () => {
  test('hands all the pictures to the share sheet at once, and nothing else', async () => {
    const share = vi.fn().mockResolvedValue(undefined)
    vi.stubGlobal('navigator', { canShare: () => true, share })
    const files = [image(), image()]
    await expect(shareImages(files)).resolves.toBe('shared')
    expect(share).toHaveBeenCalledTimes(1)
    expect(share).toHaveBeenCalledWith({ files })
  })

  test('treats closing the share sheet as cancelled, not as an error', async () => {
    const share = vi.fn().mockRejectedValue(new DOMException('closed', 'AbortError'))
    vi.stubGlobal('navigator', { canShare: () => true, share })
    await expect(shareImages([image()])).resolves.toBe('cancelled')
  })

  test('reports any other failure', async () => {
    const share = vi.fn().mockRejectedValue(new DOMException('no gesture', 'NotAllowedError'))
    vi.stubGlobal('navigator', { canShare: () => true, share })
    await expect(shareImages([image()])).resolves.toBe('failed')
  })
})
