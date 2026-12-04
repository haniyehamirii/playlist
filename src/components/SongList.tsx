import type { track } from "../types/song"
import { FaCirclePlay } from "react-icons/fa6";

type songListProps = {
  artist: string | undefined
  cover: string
  track: track[] | undefined
}

const SongList = ({cover,artist,track} : songListProps) => {
  return (
    <div className='bg-[#ffffff] flex flex-col p-2 w-36 min-[365px]:w-43 rounded-3xl gap-2'>
      {track?.map(data => 
      
      <div key={data.id} className='bg-black rounded-full p-1  w-25 min-[365px]:w-32 flex items-center gap-1.5 relative'>
       <img src={cover} alt={data.name} className="rounded-full w-6 h-6"/>
       <div className="flex flex-col">
        <h2 className="text-[8px] min-[365px]:text-[10px] font-bold">{data.name}</h2>
        <span className="text-[8px] text-[#c5c3c3]">{artist}</span>
       </div>
       <div className="absolute -right-7"><FaCirclePlay size={25} color="black"/></div>
        
      </div>

      )}
    
      
     
    </div>
  )
}

export default SongList
