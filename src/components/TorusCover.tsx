
import { useTexture } from "@react-three/drei"
import { useFrame } from "@react-three/fiber"
import { useEffect, useRef } from "react"
import * as THREE from "three"

type TorusCover = {
  cover: string
  isPlaying: boolean
  currentAudioSrc: string
}

const TorusCover = ({
  cover,
  isPlaying,
  currentAudioSrc
}: TorusCover) => {

  const coverSong = useTexture(cover)
  const torusRef = useRef<THREE.Mesh>(null)

  useEffect(() => {
    if (!torusRef.current) return

    torusRef.current.rotation.y = 0

  }, [currentAudioSrc])

  useFrame((_, delta) => {
    if (!torusRef.current || !isPlaying) return

    torusRef.current.rotation.y += delta * 0.6
  })

  return (
    <group rotation={[0.4, 0.6, 0]}>

      <mesh ref={torusRef}>

        <torusGeometry args={[0.9, 0.6, 54, 100]} />

        <meshStandardMaterial
          map={coverSong}
          roughness={0.4}
        />

      </mesh>

    </group>
  )
}

export default TorusCover
