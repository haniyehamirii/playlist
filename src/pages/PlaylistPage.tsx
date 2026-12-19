
import { useEffect, useState } from "react"
import { useParams } from "react-router"
import { playlistData } from "../data/playlistData"
import { Canvas } from "@react-three/fiber"

import ResponsiveCamera from "../components/ResponsiveCamera"
import TorusCaver from "../components/TorusCaver"
import SongList from "../components/SongList"
import Waveform from "../components/Waveform"

import useAudioPlayer from "../hooks/useAudioPlayer"
import useWaveform from "../hooks/useWaveform"

const PlaylistPage = () => {
  const { id } = useParams()
  const base = import.meta.env.BASE_URL

  const [waveformReadySrc, setWaveformReadySrc] = useState("")

  const {
    audioRef,
    currentAudio,
    playingSong,
    isPlaying,
    playSong,
    setIsPlaying,
    pendingPlay
  } = useAudioPlayer(base, waveformReadySrc)


   const { bars, loadedSrc, isLoading } = useWaveform(currentAudio) 


 useEffect(() => {
    if (loadedSrc) {
      setWaveformReadySrc(loadedSrc)
    }
  }, [loadedSrc, setWaveformReadySrc])

  const playlistFind = playlistData.find(
    song => song.artist === id
  )

  return (
    <div className="bg-black min-h-screen pb-8">
     <div className="flex items-center pt-8 flex-col min-[500px]:gap-8 w-full">

      <div className="flex items-center gap-1 bg-white rounded-full p-1 pr-4">
        <img
          className="w-9 h-9 rounded-full"
          src={`${base}${playlistFind?.artistPic}`}
          alt={playlistFind?.artist}
        />

        <h3 className="font-bold text-[14px] text-black">
          {playlistFind?.artist}
        </h3>
      </div>

      <div className="w-full h-[32vh] shrink-0">
        <Canvas>
          <ResponsiveCamera position={[0, 0, 4.5]} />

          <ambientLight intensity={1.5} />
          <directionalLight position={[3, 8, 5]} intensity={2} />

          <TorusCaver
            isPlaying={isPlaying}
            cover={`${base}${playlistFind?.coverSong}`}
          />
        </Canvas>
      </div>

      <Waveform
        audioRef={audioRef}
        bars={bars}
        onPlayingChange={setIsPlaying}
        isPlaying={isPlaying}
      />

      <SongList
        cover={`${base}${playlistFind?.coverSong}`}
        artist={playlistFind?.artist}
        track={playlistFind?.tracks}
        title={playlistFind?.title}
        onSelectSong={playSong}
        playingSong={playingSong}
        isPlaying={isPlaying}
        isLoading={isLoading}
        pendingPlay={pendingPlay}
      />

     </div>
    </div>
  )
}

export default PlaylistPage
