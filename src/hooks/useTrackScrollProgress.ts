import { useEffect, useState } from 'react'

/**
 * Reach full scrub (progress = 1) when `raw` hits this fraction of the element’s traverse.
 * Values below 1 finish animations while the pillar copy is typically still fully on-screen
 * instead of needing the section to nearly leave the viewport.
 */
const PROGRESS_DONE_RAW = 0.64

/**
 * Right-side visuals stay at their initial frame until the pillar has entered this far
 * along the same 0→1 traverse (avoids animating when only a sliver of the card is visible).
 */
const ANIM_START_RAW = 0.17

/** 0→1 as the tracked element traverses the viewport; motion starts after the card is well in view. */
export function useTrackScrollProgress(track: HTMLElement | null): number {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    if (!track) return

    let raf = 0
    const update = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        const rect = track.getBoundingClientRect()
        const viewH = window.innerHeight || 640
        const denom = Math.max(rect.height + viewH, 1)
        // Element top crosses viewport bottom → raw ~0; near exit → raw ~1
        const raw = Math.min(1, Math.max(0, (viewH - rect.top) / denom))
        const span = Math.max(PROGRESS_DONE_RAW - ANIM_START_RAW, 1e-6)
        const p =
          raw >= PROGRESS_DONE_RAW
            ? 1
            : raw <= ANIM_START_RAW
              ? 0
              : Math.min(1, Math.max(0, (raw - ANIM_START_RAW) / span))

        setProgress(p)
      })
    }

    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)

    const ro =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(() => update())
        : null
    ro?.observe(track)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
      ro?.disconnect()
    }
  }, [track])

  return progress
}
