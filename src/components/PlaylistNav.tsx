import { useNavigate } from "react-router"
import { HiArrowCircleLeft } from "react-icons/hi"


type PlaylistNavProps = {
  artist?: string
  artistPic?: string
}

const PlaylistNav = ({artist,artistPic}:PlaylistNavProps) => {

 const navigate = useNavigate()

  return (
   <nav className="flex justify-between min-[550px]:justify-around items-center p-7">
        <button className="-translate-y-1" onClick={() => navigate("/")}>
          <HiArrowCircleLeft size={46} color="#f7f7f7" />
       </button>

       <div className="flex items-center gap-1 bg-white rounded-full p-1 pr-4">
          <img
            className="w-8.5 h-8.5 rounded-full"
            src={artistPic}
            alt={artist}
          />
          <h3 className="font-bold text-[14px] text-black">
            {artist}
          </h3>
        </div>
       </nav>
  )
}

export default PlaylistNav
