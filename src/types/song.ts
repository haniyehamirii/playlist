type track = {
    id: number
    name: string
    audio: string
    position: [number,number,number],
    rotation: [number,number,number]
}


export type song = {
    id : number
    title: string
    artist: string
    coverAlbum: string
    coverSong: string
    tracks: track[]
    positionAlbum: [number,number,number]
}


