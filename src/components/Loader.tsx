import { BiSolidAlbum } from "react-icons/bi";
import { motion } from "motion/react"

const Loader = () => {
  return (
    <motion.div
     className="flex items-center justify-center h-[65vh]"
     animate={{y:[-4,4,6,-4]}}
     transition={{repeat:Infinity, duration:0.8}}
    >
      <BiSolidAlbum  size={35} color="#000000bd"/>
    </motion.div>
  )
}

export default Loader
