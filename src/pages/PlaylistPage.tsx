import { useParams } from "react-router"
import { playlistData } from "../data/playlistData"
import { Canvas} from "@react-three/fiber"
import ResponsiveCamera from "../components/ResponsiveCamera"
import Playlist from "../components/Playlist"
import ListSong from "../components/SongList"




const PlaylistPage = () => {
  const { id } = useParams()
  const base = import.meta.env.BASE_URL

  const playlistFind = playlistData.find(song => song.artist === id)

  return (
    <div className="flex items-center pt-8 flex-col min-[500px]:gap-8 h-dvh w-full overflow-hidden bg-black ">
    
      <div className=" flex items-center gap-1 bg-white rounded-full p-1 pr-4">
        <img className="w-9 h-9 rounded-full"
          src={`${base}${playlistFind?.artistPic}`}
          alt={playlistFind?.artist} 
          />
        <h3 className="font-bold text-[14px] text-black">
         {playlistFind?.artist}
        </h3>
      </div>
    
     <div className="w-full h-[36vh] shrink-0">
       <Canvas>
         <ResponsiveCamera position={[0, 0, 4.5]} />
 
         <ambientLight intensity={1.5} />
         <directionalLight position={[3, 8, 5]} intensity={2} />

         <Playlist cover={`${base}${playlistFind?.coverSong}`} />
       </Canvas>
      </div>
        
     


      <div className=" w-full flex justify-center pb-6 min-[500px]:translate-y-3 min-[500px]:pb-0">
        <div className="rounded-full p-3 px-4 text-[14px] font-bold text-center bg-[#ffffff] flex justify-center">
          <h2 className="text-black"> {playlistFind?.title}</h2>
        </div>
      </div>
   
     <div className=" w-full flex justify-center">
       <ListSong 
        cover={`${base}${playlistFind?.coverSong}`}
        artist={playlistFind?.artist}
        track={playlistFind?.tracks}
       />
      </div>

    </div>
  )
}

export default PlaylistPage