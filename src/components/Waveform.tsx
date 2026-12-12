import { useState, type RefObject } from "react"

type waveformProps = {
  audioRef: RefObject<HTMLAudioElement | null>
  src: string
}

const Waveform = ({audioRef,src }: waveformProps) => {


  const [duration,setDuration] = useState(0)
  const [currentTime, setCurrentTime] = useState(0)

   const bars = [10, 20, 35, 15, 45, 30, 20, 40, 30, 20, 10]

  const progress = duration ? (currentTime /  duration ) * 100 : 0

const playBars = Math.floor((progress / 100) * bars.length)

  console.log({ duration, currentTime, progress, playBars })


  return (
    <div className="flex items-center justify-center gap-1 rounded-full p-4">
    
      <audio ref={audioRef}
       onLoadedMetadata={(e) => {
        setDuration(e.currentTarget.duration)
        setCurrentTime(0)
       }}
       onTimeUpdate={(e) => {
        console.log(e.currentTarget.currentTime)
        setCurrentTime(e.currentTarget.currentTime)
       }}
      />

       
    
     {bars.map((height, index) => {
  const fill = Math.min(
    1,
    Math.max(0, progress * bars.length - index)
  ) * 100

  return (
    <div
      key={index}
      style={{
        height: `${height}px`,
        background: `linear-gradient(to top, #ec4899 ${fill}%, #6b7280 ${fill}%)`
      }}
      className="w-2 rounded-full"
    />
  )
})}
    </div>
  )
}

export default Waveform