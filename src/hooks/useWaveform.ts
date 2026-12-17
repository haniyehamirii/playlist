
import { useEffect, useState } from "react"

const useWaveform = (src: string) => {
  const [bars, setBars] = useState<number[]>([])

  useEffect(() => {
    if (!src) return

    const generate = async () => {
      const res = await fetch(src)
      const buffer = await res.arrayBuffer()

      const context = new AudioContext()
      const audio = await context.decodeAudioData(buffer)
      const data = audio.getChannelData(0)

      const count = 40
      const size = Math.floor(data.length / count)

      const peaks = Array.from({ length: count }, (_, i) => {
        const samples = data.slice(i * size, (i + 1) * size)

        let sum = 0

        for (const sample of samples) {
          sum += sample * sample
        }

        return Math.sqrt(sum / samples.length)
      })

      const max = Math.max(...peaks)

      const heights = peaks.map(value =>
        4 + Math.pow(value / max, 1.7) * 38
      )

      setBars(heights)

      await context.close()
    }

    generate()
  }, [src])

  return { bars }
}

export default useWaveform
