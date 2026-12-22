
import { useEffect, useRef, useState, type RefObject } from "react"
import { formatTime } from "../helper/helper"
import { motion } from "motion/react"


type waveformProps = {
  audioRef: RefObject<HTMLAudioElement | null>
  bars:number[]
  onPlayingChange: (playing: boolean) => void
  isPlaying: boolean
  onWaveFormReady: (src: string) => void
  loadedSrc: string
}

const Waveform = ({
  audioRef,
  bars,
  onPlayingChange,
  isPlaying,
  onWaveFormReady,
  loadedSrc
}: waveformProps) => {

  const [duration, setDuration] = useState(0)
  const [currentTime, setCurrentTime] = useState(0)

  const waveformRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if(loadedSrc) {
      onWaveFormReady(loadedSrc)
    }
  },[loadedSrc,onWaveFormReady])
 
  const progress = duration ? (currentTime / duration) * 100 : 0

  const handleSeek = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!waveformRef.current || !audioRef.current || !duration) return

    const rect = waveformRef.current.getBoundingClientRect()
    const clickX = e.clientX - rect.left
    const percentage = Math.max(0, Math.min(1, clickX / rect.width))

    audioRef.current.currentTime = percentage * duration
  }

  return (
    <div className="flex flex-col items-center justify-center gap-2 max-[500px]:pb-7">
      <motion.div 
        key={loadedSrc}
        initial={{opacity:0, x:-5}}
        animate={{opacity:1, x:0}}
        transition={{ duration: 0.5}}  className="relative">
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
          className="flex items-center gap-[2px] touch-none" 
        >
          {bars.map((height, index) => {
            const barProgress = Math.min(
              1,
              Math.max(0, (progress / 100) * bars.length - index)
            )

            return (
              <motion.div
                animate={{ y: isPlaying ? [0, -1, 0] : 0 }}
                transition={{
                  repeat: isPlaying ? Infinity : 0,
                  delay: index * 0.07,
                  duration: 0.6,
                  ease: "easeInOut"
                }}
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
          }) }
     
        </div>

        {bars.length > 0 && (
          <div className="flex items-center w-full font-bold justify-between text-[#8f8f8f] text-[11px] tabular-nums">
            <span className="absolute -left-8.5 bottom-3.5">
              {formatTime(currentTime)}
            </span>
            <span className="absolute -right-8.5 bottom-3.5">
              {formatTime(duration)}
            </span>
          </div>
        )}
      </motion.div>

      <audio
        ref={audioRef}
        onLoadedMetadata={(e) => {
          setDuration(e.currentTarget.duration)
          setCurrentTime(0)
        }}
        onTimeUpdate={(e) => {
          setCurrentTime(e.currentTarget.currentTime)
        }}
        onPlay={() => onPlayingChange(true)}
        onPause={() => onPlayingChange(false)}
        onEnded={() => onPlayingChange(false)}
      />
    </div>
  )
}

export default Waveform
