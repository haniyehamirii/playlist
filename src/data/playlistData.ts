import type { song } from "../types/song";

export const playlistData : song[] = [
    {
        id: 1,
        title: 'The Rainbows',
        artist: 'Radiohead',
        coverAlbum: '/covers/rainbows.webp',
        coverSong: '/roundedcovers/rainbows-circle.webp',
        tracks: [
            { id: 1,
              name:'Weird Fish',
              audio:'songs/radiohead/weird-fish.mp3',
              position: [0, 0.15, 0.9],
               rotation: [0,0,0],
            },
            { id: 2,
              name:'All I Need',
              audio: 'songs/radiohead/all-i-need.mp3',
              position: [-1.2, 0, -0.7],
              rotation: [0, 0.7, 0]

            },
            { id: 3,
              name:'Nude' ,
              audio:'songs/radiohead/nude.mp3',
              position: [1.2, 0, -0.7],
              rotation: [0,-0.7,0]
            },
        ],
       
        positionAlbum: [0,1.8,0]
    },
    {
        id: 2,
        title: 'Crybaby',
        artist: 'LilPeep',
        coverAlbum: '/covers/crybaby.webp',
        coverSong: '/roundedcovers/crybaby-circle.webp',
         tracks: [
            { id: 1,
              name:'Crybaby',
              audio:'songs/lilpeep/crybaby.mp3',
               position: [0, 0.15, 0.9],
               rotation:[0,0,0]
            },
            { id: 2,
              name:'Ghost Girl',
              audio: 'songs/lilpeep/ghost-girl.mp3',
             position:[-1.2, 0, -0.7],
             rotation: [0, 0.7, 0]
            },
            { id: 3,
              name:'Nineteen' ,
              audio:'songs/lilpeep/nineteen.mp3',
              position:[1.2, 0, -0.7],
              rotation: [0,-0.7,0]
            },
        ],
        positionAlbum:[0,0.7,0]
        
    },
    {
        id: 3,
        title: 'Mental Issue',
        artist: 'Mvshreghi',
        coverAlbum: '/covers/mentalissue.webp',
        coverSong: '/roundedcovers/mentalissue-circle.webp',
         tracks: [
            { id: 1,
              name:'ADHD',
              audio:'songs/mvshreghi/ADHD.mp3',
               position: [0, 0.15, 0.9],
               rotation: [0,0,0]
            },
            { id: 2,
              name:'Anxiety',
              audio:'songs/mvshreghi/anxiety.mp3',
              position:[-1.2, 0, -0.7],
               rotation: [0, 0.7, 0]
            },
            { id: 3,
              name:'Paranoid',
              audio:'songs/mvshreghi/paranoid.mp3',
              position:[1.2, 0, -0.7],
              rotation: [0,-0.7,0]
            },
        ],
        positionAlbum: [0,-0.8,0]
    }
]