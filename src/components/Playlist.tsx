
import { useTexture } from "@react-three/drei"

const Playlist = ({ cover }: { cover: string }) => {
  const coverSong = useTexture(cover)

  return (
  <group rotation={[0.4, 0.6, 0]}>
    <mesh>
      <torusGeometry args={[0.9, 0.6, 54, 100]} />
      <meshStandardMaterial
       map={coverSong}
       roughness={0.4}
       />
   </mesh>
 </group>
   
  )
}

export default Playlist
