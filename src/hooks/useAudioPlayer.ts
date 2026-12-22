
import { useEffect, useRef, useState } from "react"

const useAudioPlayer = (base: string, waveformReadySrc: string) => {
  const audioRef = useRef<HTMLAudioElement | null>(null)

  const [currentAudio, setCurrentAudio] = useState("")
  const [playingSong, setPlayingSong] = useState("")
  const [songId,setSongId] = useState<number | null>(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [pendingPlay, setPendingPlay] = useState(false)

  const playSong = (audio: string, id: number) => {
    const player = audioRef.current
    if (!player) return
     
   

    if (playingSong === audio) {
      if (isPlaying) {
        player.pause()
      } else {
        if (player.ended) player.currentTime = 0
        player.play().catch(console.error)
      }
      return
    }

    const src = `${base}${audio.replace(/^\//, "")}`
    
    setPlayingSong(audio)
    setCurrentAudio(src)
    setPendingPlay(true)
    setSongId(id)
    setIsPlaying(false)

    player.pause()
    player.src = src
    player.load()
  }

  useEffect(() => {
    const player = audioRef.current

    if (!player || !pendingPlay || waveformReadySrc !== currentAudio) return

    player.play()
      .then(() => {
        setIsPlaying(true)
      })
      .catch(error => {
        console.error(error)
        setIsPlaying(false)
      })
      .finally(() => {
        setPendingPlay(false)
      })

  }, [pendingPlay, waveformReadySrc, currentAudio])

  return {
    audioRef,
    currentAudio,
    playingSong,
    isPlaying,
    setIsPlaying,
    playSong,
    pendingPlay,
    songId
  }
}

export default useAudioPlayer
