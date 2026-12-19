
import type { track } from "../types/song"
import { FaCirclePlay } from "react-icons/fa6"
import { BsFillPauseCircleFill } from "react-icons/bs"
import { motion } from "motion/react"
import { BsMusicNote } from "react-icons/bs";

type songListProps = {
  artist: string | undefined
  cover: string
  track: track[] | undefined
  title: string | undefined
  onSelectSong: (audio: string) => void
  playingSong: string
  isPlaying: boolean
  isLoading: boolean
  pendingPlay: boolean
}

const SongList = ({
  cover,
  artist,
  track,
  title,
  onSelectSong,
  playingSong,
  isPlaying,
  isLoading,
  pendingPlay

}: songListProps) => {

  return (
    <div className="flex justify-center flex-col">

      <div className="flex items-center justify-center pb-7">
        <h2 className="text-black rounded-full w-33 p-3 text-[14px] font-bold text-center bg-[#ffffff]">
          {title}
        </h2>
      </div>

      <div className="bg-[#ffffff] flex flex-col p-2 w-52 min-[350px]:w-72 rounded-3xl gap-2">

        {track?.map(data => (

          <div
            key={data.id}
            className="bg-black rounded-full p-1.5 w-[76%] min-[350px]:w-58 flex items-center gap-1.5 relative"
          >

            <img
              src={cover}
              alt={data.name}
              className="rounded-full w-10 h-10"
            />

            <div className="flex flex-col">
              <h2 className="text-[14px] font-bold">
                {data.name}
              </h2>

              <span className="text-[11px] text-[#c5c3c3]">
                {artist}
              </span>
            </div>

            <button
              onClick={() => onSelectSong(data.audio)}
              className="absolute -right-10"
              aria-label={playingSong === data.audio && isPlaying
                ? `Pause ${data.name}`
                : `Play ${data.name}`}
            >
              
          
            {playingSong === data.audio && (isLoading || pendingPlay) ? (
              <motion.div
                 className="bg-black rounded-full w-8 h-8 flex items-center justify-center"
                animate={{ y: [-1, 2, -2] }}
                transition={{ repeat: Infinity, duration: 0.8 }}
                >
                 <BsMusicNote size={19} color="white" />
                </motion.div>
               ) : playingSong === data.audio && isPlaying ? (
                  <BsFillPauseCircleFill size={32} color="black" />
               ) : (
                <FaCirclePlay size={35} color="black" />
             )}

          </button>

          </div>

        ))}

      </div>
    </div>
  )
}

export default SongList
