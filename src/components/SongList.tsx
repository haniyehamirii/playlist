import type { track } from "../types/song"
import { FaCirclePlay } from "react-icons/fa6";

type songListProps = {
  artist: string | undefined
  cover: string
  track: track[] | undefined
}

const SongList = ({cover,artist,track} : songListProps) => {
  return (
    <div className='bg-[#ffffff] flex flex-col p-2 w-52 min-[350px]:w-72 rounded-3xl gap-2'>
      {track?.map(data => 
      
      <div key={data.id} className='bg-black rounded-full p-1.5 w-[76%] min-[350px]:w-58 flex items-center gap-1.5 relative'>
       <img src={cover} alt={data.name} className="rounded-full w-10 h-10"/>
       <div className="flex flex-col">
        <h2 className="text-[14px] font-bold">{data.name}</h2>
        <span className="text-[11px] text-[#c5c3c3]">{artist}</span>
       </div>
       <div className="absolute -right-10"><FaCirclePlay size={35} color="black"/></div>
        
      </div>

      )}
    
      
     
    </div>
  )
}

export default SongList
