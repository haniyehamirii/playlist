import { Canvas } from "@react-three/fiber"
import ResponsiveCamera from "./ResponsiveCamera"
import TorusCaver from "./TorusCover"

type PlaylistSceneProps = {
  isPlaying: boolean
  currentAudioSrc: string
  cover: string
}

const PlaylistScene = ({
  isPlaying,
  currentAudioSrc,
  cover
}: PlaylistSceneProps) => {
  return (
    <div className="w-full h-[32vh] shrink-0">
      <Canvas>
        <ResponsiveCamera position={[0, 0, 4.5]} />

        <ambientLight intensity={1.5} />
        <directionalLight position={[3, 8, 5]} intensity={2} />

        <TorusCaver
          isPlaying={isPlaying}
          currentAudioSrc={currentAudioSrc}
          cover={cover}
        />
      </Canvas>
    </div>
  )
}

export default PlaylistScene