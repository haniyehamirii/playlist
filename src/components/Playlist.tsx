
import { useTexture } from "@react-three/drei"

const Playlist = ({ cover }: { cover: string }) => {
  const coverSong = useTexture(cover)

  return (
    <group rotation={[0.2, 0, 0]}>
      <mesh>
        <torusGeometry args={[1, 0.6, 80, 128]} />

        <meshStandardMaterial
          map={coverSong}
          roughness={0.45}
          metalness={0.15}
        />
      </mesh>
    </group>
  )
}

export default Playlist
