
import waveformData from "../data/waveforms.json"

const useWaveform = (src: string) => {
  const songPath = src.split("/songs/").pop() || src

  const bars = waveformData[songPath as keyof typeof waveformData] || []

  const isLoading = false

  return {
    bars,
    isLoading
  }
}

export default useWaveform
