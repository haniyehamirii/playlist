
import { useRef, useState } from "react"

const useAudioPlayer = (base: string) => {
  const audioRef = useRef<HTMLAudioElement | null>(null)

  const [currentAudio, setCurrentAudio] = useState("")
  const [playingSong, setPlayingSong] = useState("")
  const [songId, setSongId] = useState<number | null>(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [pendingPlay, setPendingPlay] = useState(false)

  const playSong = (audio: string, id: number) => {
    const player = audioRef.current

    if (!player) return

    if (playingSong === audio) {
      if (isPlaying) {
        player.pause()
      } else {
        if (player.ended) {
          player.currentTime = 0
        }

        setPendingPlay(true)

        player.play()
          .catch(error => {
            console.error("Playback error:", error)
          })
          .finally(() => {
            setPendingPlay(false)
          })
      }

      return
    }

    const cleanBase = base.endsWith("/") ? base : `${base}/`
    const cleanAudio = audio.replace(/^\/+/, "")
    const src = `${cleanBase}${cleanAudio}`

    setPlayingSong(audio)
    setCurrentAudio(src)
    setSongId(id)
    setIsPlaying(false)
    setPendingPlay(true)

    player.pause()
    player.src = src
    player.currentTime = 0
    player.load()

    player.play()
      .catch(error => {
        console.error("Playback error:", error)
        setIsPlaying(false)
      })
      .finally(() => {
        setPendingPlay(false)
      })
  }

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
