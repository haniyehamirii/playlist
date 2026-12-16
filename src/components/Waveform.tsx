
import { useRef, useState, type RefObject } from "react"
import useWaveform from "../hook/useWaveform"
import { formatTime } from "../helper/helper"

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

  const handleSeek = (e: React.PointerEvent<HTMLDivElement>) => {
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
  <div className="flex flex-col items-center justify-center gap-2 -translate-y-5 max-[500px]:pb-7">
    <div className="relative">
    {/* Waveform */}
    <div
      ref={waveformRef}
      onPointerDown={(e) => {
      e.currentTarget.setPointerCapture(e.pointerId)
      handleSeek(e)
      }}
      onPointerMove={(e) => {
      if (e.currentTarget.hasPointerCapture(e.pointerId)) {
       handleSeek(e)
       }
      }}
      className="flex items-center gap-[2px] cursor-grab active:cursor-grabbing touch-none"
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
    
    {bars.length > 0 && 
    <div className="flex items-center w-full font-bold justify-between text-[#8f8f8f] text-[11px] tabular-nums">
      <span className="absolute -left-8.5 bottom-3.5">{formatTime(currentTime)}</span>
      <span className="absolute -right-8.5 bottom-3.5">{formatTime(duration)}</span>
    </div> 
   }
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
