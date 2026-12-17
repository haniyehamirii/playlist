
import { useRef, useState } from "react"

const useAudioPlayer = (base: string) => {
  const audioRef = useRef<HTMLAudioElement | null>(null)

  const [currentAudio, setCurrentAudio] = useState("")
  const [playingSong, setPlayingSong] = useState("")
  const [isPlaying, setIsPlaying] = useState(false)

  const playSong = (audio: string) => {
    const player = audioRef.current

    if (!player) return

    // Same song: toggle play/pause
    if (playingSong === audio) {
      if (isPlaying) {
        player.pause()
      } else {
        if (player.ended) {
          player.currentTime = 0
        }

        player.play().catch(console.error)
      }

      return
    }

    // Different song: load and play
    const src = `${base}${audio}`

    setPlayingSong(audio)
    setCurrentAudio(src)
    setIsPlaying(false)

    player.pause()
    player.src = src
    player.load()

    player.play().catch(error => {
      console.error("Audio playback failed:", error)
      setIsPlaying(false)
    })
  }

  return {
    audioRef,
    currentAudio,
    playingSong,
    isPlaying,
    playSong,
    setIsPlaying
  }
}

export default useAudioPlayer
