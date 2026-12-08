import { useTexture } from "@react-three/drei"

const Playlist = ({ cover }: { cover: string }) => {
  const coverSong = useTexture(cover)

  return (
    <group rotation={[0.38, 0, 0]}>
      <mesh>
        <octahedronGeometry args={[1.7, 0]} />
        <meshStandardMaterial
          map={coverSong}
          roughness={0.4}
        />
      </mesh>
    </group>
  )
}

export default Playlist