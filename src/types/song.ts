export type track = {
    id: number
    name: string
    audio: string
}


export type song = {
    id : number
    title: string
    artist: string
    coverAlbum: string
    coverSong: string
    artistPic: string
    tracks: track[]
    positionAlbum: [number,number,number]
}


