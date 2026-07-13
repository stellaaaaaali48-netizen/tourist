import fs from 'node:fs'
import path from 'node:path'
import sharp from 'sharp'

const root = process.cwd()
const spotsSrc = path.join(root, 'images', 'spots')
const spotsOut = path.join(root, 'public', 'images', 'spots')
const mapSrc = path.join(root, 'public', 'images', 'map', 'sayram-lake-3d.png')
const mapOut = path.join(root, 'public', 'images', 'map', 'sayram-lake-3d.jpg')
const foodSrc = path.join(root, 'images', 'shouzhuaro.png')
const foodOut = path.join(root, 'public', 'images', 'shouzhuaro.jpg')

fs.mkdirSync(spotsOut, { recursive: true })
fs.mkdirSync(path.dirname(mapOut), { recursive: true })

async function toJpeg(input, output, width, quality = 78) {
  await sharp(input)
    .rotate()
    .resize({ width, withoutEnlargement: true })
    .jpeg({ quality, mozjpeg: true })
    .toFile(output)
  const before = fs.statSync(input).size
  const after = fs.statSync(output).size
  console.log(`${path.basename(output)}: ${(before / 1024 / 1024).toFixed(2)}MB -> ${(after / 1024).toFixed(0)}KB`)
}

await toJpeg(mapSrc, mapOut, 1920, 75)

for (const file of fs.readdirSync(spotsSrc).filter((f) => f.endsWith('.png'))) {
  const id = path.basename(file, '.png')
  await toJpeg(path.join(spotsSrc, file), path.join(spotsOut, `${id}.jpg`), 960, 78)
}

if (fs.existsSync(foodSrc)) {
  await toJpeg(foodSrc, foodOut, 800, 80)
}

console.log('done')
