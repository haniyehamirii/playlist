import { useParams } from "react-router"
import { playlistData } from "../data/playlistData"
import { Canvas } from "@react-three/fiber"
import ResponsiveCamera from "../components/ResponsiveCamera"
import Playlist from "../components/Playlist"


const PlaylistPage = () => {
  const { id } = useParams()
  const base = import.meta.env.BASE_URL

  const playlistFind = playlistData.find(song => song.artist === id)

  return (
    <div className="h-dvh w-full overflow-hidden bg-black">
      
      <h3 className="text-white font-bold text-[12px] p-3">
        {playlistFind?.artist}
      </h3>

      <div className=" h-[87vh] w-full">
        <Canvas>
          <ResponsiveCamera position={[0, 0, 10]} />

          <ambientLight intensity={1.5} />
          <directionalLight position={[3, 8, 5]} intensity={2} />

          <Playlist cover={`${base}${playlistFind?.coverSong}`} />
        </Canvas>
      </div>

    </div>
  )
}

export default PlaylistPage