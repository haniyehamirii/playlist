import { useEffect, useState } from "react"
import { array } from "three/tsl";


const useWaveform = (src: string) => {
  const [bars, setBars] = useState<number[]>([]);

  useEffect(() => {
    if(!src) return

    const generate = async () => {
        const res = await fetch(src)
        const buffer = await res.arrayBuffer()

        const context = new AudioContext()
        const audio = await context.decodeAudioData(buffer)
        const data = audio.getChannelData(0)

        const count = 100
        const size = Math.floor(data.length / 100)

        const peaks = Array.from({ length: count }, (_, i) => {
        const samples = data.slice(i * size, (i + 1) * size)
        return Math.max(...samples.map(Math.abs)) * 100
      })

      setBars(peaks)

      await context.close
    }
    generate()
  },[src])

  return {bars}
}

export default useWaveform
