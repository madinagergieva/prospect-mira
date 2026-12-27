import {three as T} from '../three.js';
const directory = new URL('../../textures/',import.meta.url);
const available = fetch(new URL('optional.json',directory),{cache:'no-cache'})
  .then(r=>r.json()).catch(()=>[]);
export async function optional(name) {
  if(!(await available).includes(name)) return null;
  const image = new Image();
  image.src = new URL(name,directory).href;
  try { await image.decode(); } catch { console.warn('Проверьте файл',name); return null; }
  const map = new T.CanvasTexture(image);
  map.colorSpace = T.SRGBColorSpace;
  return map;
}
export async function grass(material) {
  const map = await optional('grass.png');
  if(!map) return;
  map.wrapS = map.wrapT = T.RepeatWrapping;
  map.anisotropy = 4;
  material.vertexColors = false;
  material.map = map;
  material.needsUpdate = true;
}
