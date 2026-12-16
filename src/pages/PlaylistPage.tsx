import { useParams } from "react-router"
import { playlistData } from "../data/playlistData"
import { Canvas} from "@react-three/fiber"
import ResponsiveCamera from "../components/ResponsiveCamera"
import Playlist from "../components/Playlist"
import ListSong from "../components/SongList"
import Waveform from "../components/Waveform"
import { useRef, useState } from "react"




const PlaylistPage = () => {
  const { id } = useParams()
  const base = import.meta.env.BASE_URL
  const audioRef = useRef<HTMLAudioElement>(null)
  const [currentAudio,setCurrentAudio] = useState("")
  const[playingSong,setPlayingSong] = useState("")

  
  const playlistFind = playlistData.find(song => song.artist === id)
  
  const handlePlay = (audio: string) => {
    if(!audioRef.current) return

     const src = `${base}${audio}`

     setPlayingSong(audio)
     setCurrentAudio(src)
     
    audioRef.current.src = src
    audioRef.current.load()
    audioRef.current.play();
  }

  return (
    <div className="flex items-center pt-8 flex-col min-[500px]:gap-8  w-full bg-black ">
    
      <div className=" flex items-center gap-1 bg-white rounded-full p-1 pr-4">
        <img className="w-9 h-9 rounded-full"
          src={`${base}${playlistFind?.artistPic}`}
          alt={playlistFind?.artist} 
          />
        <h3 className="font-bold text-[14px] text-black">
         {playlistFind?.artist}
        </h3>
      </div>
    
     <div className="w-full h-[32vh] shrink-0">
       <Canvas>
         <ResponsiveCamera position={[0, 0, 4.5]} />
 
         <ambientLight intensity={1.5} />
         <directionalLight position={[3, 8, 5]} intensity={2} />

         <Playlist cover={`${base}${playlistFind?.coverSong}`} />
       </Canvas>
      </div>
        
     
       <Waveform audioRef={audioRef} src={currentAudio} />
   
    
       <ListSong 
        cover={`${base}${playlistFind?.coverSong}`}
        artist={playlistFind?.artist}
        track={playlistFind?.tracks}
        title={playlistFind?.title}
        onSelectSong={handlePlay}
        playingSong={playingSong}
       />
    

    </div>
  )
}

export default PlaylistPage