
import { useState } from "react"
import { useParams } from "react-router"
import { playlistData } from "../data/playlistData"
import { Canvas } from "@react-three/fiber"
import { motion } from "motion/react"
import ResponsiveCamera from "../components/ResponsiveCamera"
import TorusCaver from "../components/TorusCover"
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
    pendingPlay,
    songId
  } = useAudioPlayer(base, waveformReadySrc)


   const { bars, loadedSrc, isLoading } = useWaveform(currentAudio) 

   const handleWaveformReady = (src: string) => {
    setWaveformReadySrc(src)
  }

  const playlistFind = playlistData.find(
    song => song.artist === id
  )

  const trackFind = playlistFind?.tracks.find(data => data.id === songId )

  return (
    <div className="bg-black min-h-screen pb-8">
     <div className="flex items-center pt-8 flex-col min-[500px]:gap-8 w-full">

      <div className="flex items-center gap-1 bg-white rounded-full p-1 pr-4">
        <motion.img
         initial={{opacity:0, x:-2}}
         animate={{opacity:1, x:0}}
         transition={{duration:0.8}}
          className="w-8.5 h-8.5 rounded-full"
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
            loadedSrc={loadedSrc}
            cover={`${base}${playlistFind?.coverSong}`}
          />
        </Canvas>
      </div>

      {playingSong && !isLoading && !pendingPlay &&
       <motion.div 
        initial={{opacity: 0 , x:5}}
        animate={{opacity:1, x:0}}
        transition={{delay:0.2, duration: 0.5}}
        className="w-80">
        <h2 className="font-bold w-22 bg-[#58585831] text-center -translate-y-3 text-[11px] rounded-full p-2 translate-x-4 min-[600px]:translate-4">{trackFind?.name}</h2>
       </motion.div>
       }
      <Waveform
        audioRef={audioRef}
        bars={bars}
        onPlayingChange={setIsPlaying}
        isPlaying={isPlaying}
        loadedSrc={loadedSrc}
        onWaveFormReady={handleWaveformReady}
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
