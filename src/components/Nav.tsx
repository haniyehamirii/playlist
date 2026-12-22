import { CgMusicNote } from "react-icons/cg";

const Nav = () => {
  return (
  <div className=' min-[500px]:flex items-center gap-3 justify-center p-3 min-[500px]:mt-7'>
      <div className=' text-black font-bold rounded-full text-[1rem] p-2 px-3 flex items-center'>
        <CgMusicNote  size={24}  color="#181818" />
        Albums
      </div>
   </div>
  )
}

export default Nav
