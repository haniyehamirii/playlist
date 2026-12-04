import { useParams } from "react-router"
import { playlistData } from "../data/playlistData"
import { Canvas, useThree } from "@react-three/fiber"
import ResponsiveCamera from "../components/ResponsiveCamera"
import Playlist from "../components/Playlist"
import ListSong from "../components/SongList"



const PlaylistPage = () => {
  const { id } = useParams()
  const base = import.meta.env.BASE_URL
 

  const playlistFind = playlistData.find(song => song.artist === id)

  return (
    <div className="relative h-dvh w-full overflow-hidden bg-black ">
      <div className="absolute top-4 left-4 z-10 flex items-center gap-1">
        <img className="w-8 h-8 rounded-full"
          src={`${base}${playlistFind?.artistPic}`}
          alt={playlistFind?.artist} 
          />
        <h3 className="font-bold text-[12px] min-[550px]:text-[15px]">
         {playlistFind?.artist}
        </h3>
      </div>
   

        

      <div className="absolute inset-0">
        <Canvas>
          <ResponsiveCamera position={[0, 0, 9]} />

          <ambientLight intensity={1.5} />
          <directionalLight position={[3, 8, 5]} intensity={2} />
           <group position={[0, 2, 0]}> <Playlist cover={`${base}${playlistFind?.coverSong}`} /></group>
         
        </Canvas>
      </div>
     
     <div className="absolute bottom-50 left-0 z-10 w-full flex justify-center">
       <div className="rounded-full p-2 text-[10px] font-bold text-center  bg-[#ffffff] flex justify-center">
        <h2 className="text-black"> {playlistFind?.title}</h2>
      </div>
    </div>
   
     <div className="absolute bottom-8 left-0 z-10 w-full flex justify-center">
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