
import { useEffect, useState } from "react"

const useWaveform = (src: string) => {
  const [bars, setBars] = useState<number[]>([])
  const [loadedSrc, setLoadedSrc] = useState("")
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    if (!src) return

    let cancelled = false
    let context: AudioContext | null = null

    const generate = async () => {
      setIsLoading(true)
      setBars([])
      setLoadedSrc("")

      try {
       
        const response = await fetch(src)

        if (!response.ok) {
          throw new Error("Could not load audio file")
        }

        const buffer = await response.arrayBuffer()

        context = new AudioContext()
        const decoded = await context.decodeAudioData(buffer)
        const data = decoded.getChannelData(0)
  
        const count = 40
        const size = Math.floor(data.length / count)

        const peaks = Array.from({ length: count }, (_, i) => {
          let sum = 0

          for (let j = 0; j < size; j++) {
            const sample = data[i * size + j]
            sum += sample * sample
          }

          return Math.sqrt(sum / size)
        })

        const max = Math.max(...peaks)

        const heights = peaks.map(value =>
          max === 0 ? 4 : 4 + Math.pow(value / max, 1.7) * 38
        )

        if (!cancelled) {
          setBars(heights)
          setLoadedSrc(src)
        }

      } catch (err) {
        if (!cancelled) {
          console.error(err)
        }

      } finally {
        await context?.close()

        if (!cancelled) {
          setIsLoading(false)
        }
      }
    }

    generate()

    return () => {
      cancelled = true
    }

  }, [src])

  return { bars, loadedSrc, isLoading}
}

export default useWaveform
