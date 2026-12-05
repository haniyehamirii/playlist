
import { Html, useTexture } from "@react-three/drei"
import { useThree } from "@react-three/fiber";
import { FaPlay } from "react-icons/fa6";




const Playlist = ({cover}: {cover:string}) => {
  const coverSong = useTexture(cover)
  const {size} = useThree()
  const isPhone = size.width < 500

  return ( 
   <group>
     <mesh>
       <torusGeometry args={[1,0.6,13,100]} />
       <meshStandardMaterial map={coverSong} roughness={0.8}/>
     </mesh>
     
     <Html position={[-0.2,0.2,0]}>
       <FaPlay size={isPhone ? 23: 29} color="white" />
     </Html>
   </group>
  )
}

export default Playlist



 