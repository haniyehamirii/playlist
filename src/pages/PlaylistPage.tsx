
import { useParams } from "react-router"
import { playlistData } from "../data/playlistData"
import { motion } from "motion/react"

import SongList from "../components/SongList"
import Waveform from "../components/Waveform"

import useAudioPlayer from "../hooks/useAudioPlayer"
import useWaveform from "../hooks/useWaveform"
import PlaylistNav from "../components/PlaylistNav"
import PlaylistScene from "../components/PlaylistScene"

const PlaylistPage = () => {
  const { id } = useParams()
  const base = import.meta.env.BASE_URL
 

  const {
    audioRef,
    currentAudio,
    playingSong,
    isPlaying,
    playSong,
    setIsPlaying,
    pendingPlay,
    songId
  } = useAudioPlayer(base)

  const { bars} = useWaveform(currentAudio)

  const playlistFind = playlistData.find(
    song => song.artist === id
  )

  const trackFind = playlistFind?.tracks.find(
    data => data.id === songId
  )

  return (
    <div className="bg-black min-h-screen pb-8">
      
       <PlaylistNav 
        artist={playlistFind?.artist}
        artistPic={`${base}${playlistFind?.artistPic}`}
       />

      <div className="flex items-center flex-col min-[500px]:gap-8 w-full -mt-3">
        <PlaylistScene
          isPlaying={isPlaying}
          currentAudio={currentAudio}
          cover={`${base}${playlistFind?.coverSong}`}
         />

        {playingSong && (
          <motion.div
            key={playingSong}
            initial={{ opacity: 0, x: 5 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="w-80"
          >
            <h2 className="font-bold w-22 bg-[#58585831] text-center -translate-y-3 text-[11px] rounded-full p-2 translate-x-4 min-[600px]:translate-4">
              {trackFind?.name}
            </h2>
          </motion.div>
        )}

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
          pendingPlay={pendingPlay}
        />

      </div>
    </div>
  )
}

export default PlaylistPage
