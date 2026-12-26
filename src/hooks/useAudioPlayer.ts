import { useRef, useState } from "react"

const useAudioPlayer = (base: string) => {
  const audioRef = useRef<HTMLAudioElement | null>(null)

  const [currentAudioSrc, setCurrentAudioSrc] = useState("")
  const [selectedAudio, setSelectedAudio] = useState("")
  const [currentSongId, setCurrentSongId] = useState<number | null>(null)
  const [isPlaying, setIsPlaying] = useState(false)

  const playSong = (audio: string, id: number) => {
    const player = audioRef.current

    if (!player) return

    if (selectedAudio === audio) {
      if (isPlaying) {
        player.pause()
      } else {
        if (player.ended) {
          player.currentTime = 0
        }

        player.play().catch(error => {
          console.error("Playback error:", error)
        })
      }

      return
    }

    const src = `${base}${audio}`

    setSelectedAudio(audio)
    setCurrentAudioSrc(src)
    setCurrentSongId(id)
    setIsPlaying(false)

    player.pause()
    player.src = src
    player.currentTime = 0
    player.load()

    player.play().catch(error => {
      console.error("Playback error:", error)
      setIsPlaying(false)
    })
  }

  return {
    audioRef,
    currentAudioSrc,
    selectedAudio,
    isPlaying,
    setIsPlaying,
    playSong,
    currentSongId
  }
}

export default useAudioPlayer