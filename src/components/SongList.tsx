
import type { track } from "../types/song"
import { FaCirclePlay } from "react-icons/fa6"
import { BsFillPauseCircleFill } from "react-icons/bs"
import { motion } from "motion/react"
import { FaLinesLeaning } from "react-icons/fa6";

type songListProps = {
  artist: string | undefined
  cover: string
  track: track[] | undefined
  title: string | undefined
  onSelectSong: (audio: string, id:number) => void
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

      <div  className="flex items-center justify-center pb-7">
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

            <motion.div initial={{opacity:0, x:-5}}
               animate={{opacity:1, x:0}}
               transition={{duration:0.8}}  className="flex flex-col">
              <h2
               
              className="text-[14px] font-bold">
                {data.name}
              </h2>

              <span className="text-[11px] text-[#c5c3c3]">
                {artist}
              </span>
            </motion.div>

            <button
              onClick={() => onSelectSong(data.audio,data.id)}
              className="absolute -right-10"
              aria-label={playingSong === data.audio && isPlaying
                ? `Pause ${data.name}`
                : `Play ${data.name}`}
            >
              
          
            {playingSong === data.audio && (isLoading || pendingPlay) ? (
              <div
                 className="bg-black rounded-full w-8.5 h-8.5 flex items-center justify-center"
                >
                 <motion.div
                   animate={{ x: [-0.6, 1, -0.7] }}
                   transition={{ repeat: Infinity, duration: 0.8 }}
                   >
                    <FaLinesLeaning size={15} color="white" />
                  </motion.div>
                </div>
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
