import { three as T } from '../three.js';
import { tt as Shader } from '../../assets/three-B0k_xZFU.js';

// A compressed distant landscape. Project the reference from mid-avenue along its south axis.
// Varying depth keeps the forested foothills closer than the cliff during travel.
export function landscape(scene) {
  const image = new Image(),
    map = new T.CanvasTexture(image);
  map.colorSpace = T.SRGBColorSpace;
  const uniforms = { art: { value: map }, dusk: { value: 0 }, night: { value: 0 } };
  const mat = new Shader({
    uniforms,
    side: 2,
    depthWrite: false,
    transparent: false,
    vertexShader: `varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader: `uniform sampler2D art;uniform float dusk,night;varying vec2 v;
 // The original coverage is sampled independently of the texel art.
 vec3 choose(vec3 day,vec3 amber,vec3 moon){
    return mix(mix(day,amber,dusk),moon,night)/255.;
 }
 void main(){
  vec4 src=texture2D(art,v);
  if(src.a<.47)discard;
  vec2 grid=vec2(388.,194.);
  vec2 uv=(floor(v*grid)+.5)/grid;
  vec4 cell=textureLod(art,uv,2.1);
  vec3 p=sqrt(max(vec3(0.),cell.a>.36?cell.rgb/max(cell.a,.58):src.rgb));
  float y=dot(p,vec3(.29,.55,.16));
  float fire=p.r-p.b;
  // Snow ribbons, shadowed rock, warm direct light and sun-facing ledges.
  vec3 base=choose(vec3(66,82,136),vec3(57,38,92),vec3(27,38,82));
  vec3 c=mix(base,choose(vec3(91,119,173),vec3(81,66,138),vec3(41,59,114)),step(.324,y));
  c=mix(c,choose(vec3(128,156,202),vec3(113,100,170),vec3(59,82,151)),step(.424,y));
  c=mix(c,choose(vec3(170,201,228),vec3(160,134,191),vec3(90,112,180)),step(.518,y));
  c=mix(c,choose(vec3(218,233,248),vec3(255,154,136),vec3(128,155,212)),step(.635,y));
  if(fire>-.034&&y>.36){
    c=choose(vec3(143,160,197),vec3(167,76,121),vec3(59,76,137));
    if(y>.47)c=choose(vec3(180,206,225),vec3(242,101,64),vec3(82,104,166));
    if(y>.585)c=choose(vec3(215,232,245),vec3(255,148,49),vec3(115,142,201));
    if(y>.69)c=choose(vec3(247,249,250),vec3(255,206,91),vec3(154,180,227));
    if(y>.777)c=choose(vec3(255,250,231),vec3(255,238,167),vec3(189,213,247));
  }
  // Layer the foothills in cool bands; retain dark facets at the front.
  if(p.g-p.r>.032&&uv.y<.596&&y<.49){
    vec3 nearHill=choose(vec3(41,74,103),vec3(29,31,71),vec3(14,22,51));
    vec3 farHill=choose(vec3(98,144,168),vec3(79,71,140),vec3(41,62,116));
    float layer=floor(clamp((uv.y-.18)*1.78+(y-.127)*1.52,0.,1.)*5.+.32)/5.;
    c=mix(nearHill,farHill,layer);
  }
  // Lift the valleys independently from direct light, preserving snow highlights.
  float lum=dot(c,vec3(.27,.60,.13));
  float cool=smoothstep(.0,.17,c.b-c.r);
  vec3 air=choose(vec3(197,218,229),vec3(250,173,169),vec3(118,134,196));
  float haze=mix(.055,.327,cool)*(1.-.53*lum);
  c=mix(c,air,haze);
  c+=choose(vec3(13,13,16),vec3(21,19,23),vec3(11,10,16))*(1.-lum);
  c=clamp(c,0.,1.);
  // Opaque draw. Preserve authored palette through the game's colour pass.
  gl_FragColor=vec4(pow(c,vec3(2.2)),.375);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
 }`,
  });
  const pos = [],
    uv = [],
    idx = [],
    cols = 240,
    rows = 66;
  for (let j = 0; j <= rows; j++)
    for (let i = 0; i <= cols; i++) {
      const u = i / cols,
        v = j / rows;
      // Extend the adjacent ridges down to the horizon outside the reference.
      const x = (u - 0.5) * 1.52,
        edge = Math.max(0, Math.abs(x) - 0.5);
      const taper = Math.max(0.035, 1 - edge * 3.8);
      const h = (v - 0.165) * 0.72 * taper - 0.23 * edge + edge * 0.08 * Math.sin(91 * x);
      const depth =
        435 +
        v * 201 +
        18 * Math.sin(x * 31 + v * 6) +
        8 * Math.cos(x * 75 - v * 10) +
        6 * Math.sin(x * 118);
      // Scale around the mountain axis and horizon, retaining the distant flanks.
      const scale = 0.85;
      const across = x * 1.47 * (scale + Math.min(1,edge*4)*(1-scale));
      pos.push((0.112 - across) * depth, h * scale * depth, (1 + 0.112 * across) * depth);
      uv.push(0.5 + x - Math.sign(x) * 1.39 * edge, v);
      const k = j * (cols + 1) + i;
      if (i && j) idx.push(k - cols - 2, k - 1, k, k - cols - 2, k, k - cols - 1);
    }
  const g = new T.BufferGeometry();
  for (const [name, arr, size] of [
    ['position', pos, 3],
    ['uv', uv, 2],
  ])
    g.setAttribute(name, new T.BufferAttribute(new Float32Array(arr), size));
  g.setIndex(idx);
  const mesh = new T.Mesh(g, mat);
  mesh.name = 'Столовая гора · Мадыхох';
  mesh.visible = false;
  mesh.renderOrder = -990;
  scene.add(mesh);
  image.onload = () => {
    map.needsUpdate = true;
    mesh.visible = true;
  };
  image.src = new URL('../../textures/stolovaya.png', import.meta.url).href;
  return (camera, mode, night) => {
    const p = camera.position;
    mesh.position.set(p.x - (p.x + 58) * 0.07, p.y, p.z - (p.z + 560) * 0.07);
    uniforms.dusk.value += (Number(mode === 'sunset') - uniforms.dusk.value) * 0.16;
    uniforms.night.value += (Number(mode === 'night') - uniforms.night.value) * .16;
  };
}
