// All street sectors use continuous X/Z coordinates measured in eight-metre UV units.
const metresPerUV = 8;
export const tilesAcross = 8;
export const tileWidth = 0.60;

export async function loadGranite(THREE) {
  const image = new Image();
  image.src = new URL('../../textures/pavement.png', import.meta.url).href;
  await image.decode();
  const map = new THREE.CanvasTexture(image);
  map.name = 'mira-granite';
  map.colorSpace = THREE.SRGBColorSpace;
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.repeat.setScalar(metresPerUV / (tilesAcross * tileWidth));
  map.anisotropy = 8;
  return map;
}
