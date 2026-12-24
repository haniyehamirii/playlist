import { Canvas} from "@react-three/fiber"
import ResponsiveCamera from "../components/ResponsiveCamera"
import { playlistData } from "../data/playlistData"
import Album from "../components/Album"
import { Scroll, ScrollControls } from "@react-three/drei"
import { Suspense } from "react"
import Loader from "../components/Loader"
import { CgMusicNote } from "react-icons/cg";


const AlbumPage = () => {
  const base = import.meta.env.BASE_URL
  return (
    <div className="h-screen overflow-hidden">
     <div className=' min-[500px]:flex items-center gap-3 justify-center p-3 min-[500px]:mt-7'>
      <div className=' text-black font-bold rounded-full text-[1rem] p-2 px-3 flex items-center'>
        <CgMusicNote  size={24}  color="#181818" />
        Albums
      </div>
   </div>
    <div className="h-[88vh]">
      <Suspense fallback={<Loader />} >
       <Canvas dpr={[1, 1.5]} gl={{ antialias: false }}>
         <ResponsiveCamera position={[3.4,3.2,5]}/>
 
          <ambientLight intensity={1.5} />
          <directionalLight position={[3,8,5]} intensity={2}/>

          <ScrollControls pages={3} damping={0.2}>
           <Scroll>
            {playlistData.map((song) =>
           
            <Album 
              key={song.id}
              id={song.artist}
              position={song.positionAlbum}
              title={song.title}
              artist={song.artist}
              cover={`${base}${song.coverAlbum}`
              } />
            
            )}
          </Scroll>
         </ScrollControls>
        </Canvas>
       </Suspense>
      </div>
    </div>
  )
}

export default AlbumPage

