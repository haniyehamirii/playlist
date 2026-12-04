
import { Html, useTexture } from "@react-three/drei"
import { useThree } from "@react-three/fiber";
import { FaPlay } from "react-icons/fa6";




const Playlist = ({cover}: {cover:string}) => {
  const coverSong = useTexture(cover)
  const {size} = useThree()
  const isPhone = size.width < 440

  return (
    <>

     <mesh>
       <torusGeometry args={[1,0.6,13,100]} />
       <meshStandardMaterial map={coverSong} roughness={0.8}/>
     </mesh>
     
     <Html position={isPhone ? [-0.2,2.7,0]  : [-0.2,1.2,0]}>
       <FaPlay size={isPhone ? 16 : 27} color="white" />
     </Html>
    
 </>
    
  )
}

export default Playlist



 