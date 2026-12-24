const ffmpegPath = path.join(
  process.env.LOCALAPPDATA,
  "Microsoft",
  "WinGet",
  "Packages",
  "Gyan.FFmpeg_Microsoft.Winget.Source_8wekyb3d8bbwe",
  "ffmpeg-9.1-full_build",
  "bin",
  "ffmpeg.exe"
)


import fs from "node:fs"
import path from "node:path"
import { spawnSync } from "node:child_process"

const songsFolder = path.resolve("public/songs")
const outputFolder = path.resolve("src/data")
const outputFile = path.join(outputFolder, "waveforms.json")

const count = 40

const getAudioFiles = (folder) => {
  const files = fs.readdirSync(folder, { withFileTypes: true })

  return files.flatMap(file => {
    const fullPath = path.join(folder, file.name)

    if (file.isDirectory()) {
      return getAudioFiles(fullPath)
    }

    return /\.(mp3|wav|ogg|m4a|flac)$/i.test(file.name)
      ? [fullPath]
      : []
  })
}

const audioFiles = getAudioFiles(songsFolder)

const waveforms = {}

for (const file of audioFiles) {
  console.log(`Generating: ${file}`)

  const result = spawnSync(
    ffmpegPath,
    [
      "-hide_banner",
      "-loglevel", "error",
      "-i", file,
      "-vn",
      "-ac", "1",
      "-ar", "8000",
      "-f", "f32le",
      "pipe:1"
    ],
    {
      maxBuffer: 100 * 1024 * 1024
    }
  )

  if (result.error || result.status !== 0) {
    console.error(`Failed: ${file}`, result.error || result.stderr.toString())
    continue
  }

  const buffer = result.stdout
  const samples = buffer.length - (buffer.length % 4)
  const totalSamples = samples / 4

  if (!totalSamples) {
    console.error(`No audio samples found: ${file}`)
    continue
  }

  const peaks = []

  for (let i = 0; i < count; i++) {
    const start = Math.floor(i * totalSamples / count)
    const end = Math.floor((i + 1) * totalSamples / count)

    let sum = 0
    let size = 0

    for (let j = start; j < end; j++) {
      const sample = buffer.readFloatLE(j * 4)
      sum += sample * sample
      size++
    }

    peaks.push(size ? Math.sqrt(sum / size) : 0)
  }

  const max = Math.max(...peaks)

  const heights = peaks.map(value =>
    max === 0 ? 4 : 4 + Math.pow(value / max, 1.7) * 38
  )

  const relativePath = path
    .relative(songsFolder, file)
    .split(path.sep)
    .join("/")

  waveforms[relativePath] = heights
}

fs.mkdirSync(outputFolder, { recursive: true })

fs.writeFileSync(
  outputFile,
  JSON.stringify(waveforms, null, 2)
)

console.log("\nWaveform generation complete!")
console.log(`Generated ${Object.keys(waveforms).length} waveforms.`)
console.log(`Saved to: ${outputFile}`)
