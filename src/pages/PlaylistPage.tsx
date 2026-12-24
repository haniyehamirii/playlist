
import { useNavigate, useParams } from "react-router"
import { playlistData } from "../data/playlistData"
import { Canvas } from "@react-three/fiber"
import { motion } from "motion/react"
import { HiArrowCircleLeft } from "react-icons/hi"

import ResponsiveCamera from "../components/ResponsiveCamera"
import TorusCaver from "../components/TorusCover"
import SongList from "../components/SongList"
import Waveform from "../components/Waveform"

import useAudioPlayer from "../hooks/useAudioPlayer"
import useWaveform from "../hooks/useWaveform"

const PlaylistPage = () => {
  const { id } = useParams()
  const base = import.meta.env.BASE_URL
  const navigate = useNavigate()

  const assetUrl = (path?: string) => {
    if (!path) return ""
    return `${base}${path.replace(/^\/+/, "")}`
  }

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

  const { bars, loadedSrc } = useWaveform(currentAudio)

  const playlistFind = playlistData.find(
    song => song.artist === id
  )

  const trackFind = playlistFind?.tracks.find(
    data => data.id === songId
  )

  return (
    <div className="bg-black min-h-screen pb-8">

      <button className="p-4" onClick={() => navigate("/")}>
        <HiArrowCircleLeft size={34} color="#f7f7f7" />
      </button>

      <div className="flex items-center flex-col min-[500px]:gap-8 w-full -mt-3">

        <div className="flex items-center gap-1 bg-white rounded-full p-1 pr-4">

          <img
            className="w-8.5 h-8.5 rounded-full"
            src={assetUrl(playlistFind?.artistPic)}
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
              cover={assetUrl(playlistFind?.coverSong)}
            />

          </Canvas>

        </div>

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
          loadedSrc={loadedSrc}
        />

        <SongList
          cover={assetUrl(playlistFind?.coverAlbum)}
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
