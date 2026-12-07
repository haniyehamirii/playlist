import React from 'react'
import { BiSolidAlbum } from "react-icons/bi";
const Nav = () => {
  return (
  <div className='flex items-center justify-center text-black mt-7'>
    <div className='bg-black rounded-full p-2 flex font-bold '>
      <div className='bg-white rounded-full text-[12px] p-2 px-4 flex items-center gap-1'>
        <BiSolidAlbum  size={16} />
        Album
      </div>
      <div className='bg-pink-500 rounded-full text-[12px] p-2 px-5 '>
        playlist
      </div>
     </div>
   </div>
  )
}

export default Nav
