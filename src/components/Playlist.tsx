
import { Html, useTexture } from "@react-three/drei"
import { useThree } from "@react-three/fiber";
import { FaCirclePlay } from "react-icons/fa6";




const Playlist = ({cover}: {cover:string}) => {
  const coverSong = useTexture(cover)
  const {size} = useThree()
  const isPhone = size.width < 440

  return (
    <>
     <mesh position={isPhone ? [0,4,0] :[0,1.5,0]}>
       <torusGeometry args={[1,0.6,13,100]} />
       <meshStandardMaterial map={coverSong} roughness={0.8}/>
     </mesh>
     
     <Html position={isPhone ? [-0.3,4.3,0]  : [-0.3,1.8,0]}>
       <FaCirclePlay size={isPhone? 20 : 38} color="white" />
     </Html>

    
 </>
    
  )
}

export default Playlist



 