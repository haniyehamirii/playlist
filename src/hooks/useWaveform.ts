
import { useEffect, useState } from "react"

const useWaveform = (src: string) => {
  const [bars, setBars] = useState<number[]>([])
  const [loadedSrc, setLoadedSrc] = useState("")
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    if (!src) {
      setBars([])
      setLoadedSrc("")
      setIsLoading(false)
      return
    }

    let cancelled = false
    const controller = new AbortController()

    let context: AudioContext | null = null

    const generate = async () => {
      setIsLoading(true)
      setBars([])
      setLoadedSrc("")

      try {
        const response = await fetch(src, {
          signal: controller.signal
        })

        if (!response.ok) {
          throw new Error(`Audio loading failed: ${response.status}`)
        }

        const buffer = await response.arrayBuffer()

        if (cancelled) return

        context = new AudioContext()

        const decoded = await context.decodeAudioData(buffer)

        if (cancelled) return

        const data = decoded.getChannelData(0)

        const count = 40
        const size = Math.max(1, Math.floor(data.length / count))

        const peaks = Array.from({ length: count }, (_, i) => {
          let sum = 0

          for (let j = 0; j < size; j++) {
            const index = i * size + j

            if (index < data.length) {
              const sample = data[index]
              sum += sample * sample
            }
          }

          return Math.sqrt(sum / size)
        })

        const max = Math.max(...peaks)

        const heights = peaks.map(value =>
          max === 0
            ? 4
            : 4 + Math.pow(value / max, 1.7) * 38
        )

        if (!cancelled) {
          setBars(heights)
          setLoadedSrc(src)
        }

      } catch (err) {
        if (!cancelled) {
          console.error("Waveform error:", err)
        }

      } finally {
        if (context && context.state !== "closed") {
          await context.close()
        }

        if (!cancelled) {
          setIsLoading(false)
        }
      }
    }

    generate()

    return () => {
      cancelled = true
      controller.abort()
    }

  }, [src])

  return {
    bars,
    loadedSrc,
    isLoading
  }
}

export default useWaveform
