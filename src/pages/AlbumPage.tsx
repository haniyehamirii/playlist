import { Canvas} from "@react-three/fiber"
import ResponsiveCamera from "../components/ResponsiveCamera"
import { playlistData } from "../data/playlistData"
import Album from "../components/Album"
import { Scroll, ScrollControls } from "@react-three/drei"
import Nav from "../components/Nav"
import { Suspense } from "react"
import Loader from "../components/Loader"

const AlbumPage = () => {
  const base = import.meta.env.BASE_URL
  return (
    <div className="h-screen overflow-hidden">
     <Nav />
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

