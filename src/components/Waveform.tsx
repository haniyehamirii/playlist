
import { useRef, useState, type RefObject } from "react"
import useWaveform from "../hook/useWaveform"

type waveformProps = {
  audioRef: RefObject<HTMLAudioElement | null>
  src: string
}

const Waveform = ({ audioRef, src }: waveformProps) => {
  const [duration, setDuration] = useState(0)
  const [currentTime, setCurrentTime] = useState(0)

  const waveformRef = useRef<HTMLDivElement>(null)

  const { bars } = useWaveform(src)

  const progress = duration
    ? (currentTime / duration) * 100
    : 0

  const handleSeek = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!waveformRef.current || !audioRef.current) return

    const rect = waveformRef.current.getBoundingClientRect()

    const clickX = e.clientX - rect.left

    const percentage = Math.max(
      0,
      Math.min(1, clickX / rect.width)
    )

    audioRef.current.currentTime = percentage * duration
  }

  return (
   <div className="flex items-center justify-center px-4 py-3">
  <div
    ref={waveformRef}
    onClick={handleSeek}
    className="flex items-center gap-[2px] cursor-pointer"
  >
    {bars.map((height, index) => {
      const barProgress = Math.min(
        1,
        Math.max(0, (progress / 100) * bars.length - index)
      )

      return (
        <div
          key={index}
          style={{
            height: `${height}px`,
            background: `linear-gradient(to right,
              #fffefe ${barProgress * 100}%,
              #6b7280 ${barProgress * 100}%)`
          }}
          className="w-1 rounded-full"
        />
      )
    })}
  </div>

  <audio
    ref={audioRef}
    onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
    onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
  />
</div>
  )
}

export default Waveform
