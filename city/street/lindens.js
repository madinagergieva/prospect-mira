import {trees,clock,windGL} from '../../breeze.js';
import {powder} from '../environment/illuminations.js';
import { three as T } from '../three.js';
const tau = 2 * Math.PI;
function foliage() {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 512;
  const c = canvas.getContext('2d');
  let seed = 105;
  const rand = () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
  // Each spray is a cutout of individual, two-tone heart-shaped linden leaves.
  for (let row = 0; row < 8; row++) {
    const n = [4, 6, 7, 8, 7, 6, 5, 3][row];
    for (let j = 0; j < n; j++) {
      const x = 256 + (j - (n - 1) / 2) * 56 + (rand() - 0.5) * 36,
        y = 29 + row * 52 + rand() * 22;
      c.save();
      c.translate(x, y);
      c.rotate((256 - x) * 0.003 + (rand() - 0.5) * 1.24);
      const size = 0.68 + 0.45 * rand();
      c.scale(size, size);
      const light = 35 + rand() * 18 - row * 0.8;
      for (const s of [-1, 1]) {
        c.save();
        c.scale(s, 1);
        c.fillStyle = 'hsl(' + (74 + rand() * 16) + ',57%,' + (light + 5 * s) + '%)';
        c.beginPath();
        c.moveTo(-1, 0);
        c.bezierCurveTo(22, -18, 49, 6, 31, 37);
        c.lineTo(-1, 78);
        c.fill();
        c.restore();
      }
      c.restore();
    }
  }
  const map = new T.CanvasTexture(canvas);
  map.colorSpace = T.SRGBColorSpace;
  map.anisotropy = 2;
  return new T.MeshStandardMaterial({
    map,
    alphaTest: 0.39,
    side: 2,
    vertexColors: true,
    roughness: 1,
    emissive: 0x101600,
  });
}
class Batch {
  p = [];
  c = [];
  uv = [];
  i = [];
  vertex(x, y, z, color, u = 0, v = 0) {
    this.p.push(x, y, z);
    this.c.push(color.r, color.g, color.b);
    this.uv.push(u, v);
  }
  // Continuous tapered tube, with shared rings at each change of direction.
  limb(points, n, tint) {
    const base = this.p.length / 3,
      shade = new T.Color(tint);
    for (let j = 0; j < points.length; j++) {
      const [x, y, z, r] = points[j],
        a = points[Math.max(0, j - 1)],
        b = points[Math.min(points.length - 1, j + 1)];
      const dir = new T.Vector3(b[0] - a[0], b[1] - a[1], b[2] - a[2]).normalize();
      const u = new T.Vector3(1, 0, 0).cross(dir).normalize(),
        v = dir.clone().cross(u);
      for (let k = 0; k < n; k++) {
        const angle = (tau * k) / n,
          w = r * (1 + 0.07 * Math.sin(k * 17)),
          offset = u
            .clone()
            .multiplyScalar(w * Math.cos(angle))
            .addScaledVector(v, w * Math.sin(angle));
        this.vertex(
          x + offset.x,
          y + offset.y,
          z + offset.z,
          shade.clone().multiplyScalar(0.96 + 0.15 * Math.sin(k * 8)),
        );
        if (j) {
          const l = base + j * n + k,
            h = base + j * n + ((k + 1) % n);
          this.i.push(l - n, h - n, h, l - n, h, l);
        }
      }
    }
  }
  spray(x, y, z, w, angle, tilt, shade) {
    const k = this.p.length / 3;
    for (const [u, v] of [
      [0, 0],
      [1, 0],
      [1, 1],
      [0, 1],
    ]) {
      const dx = (u - 0.5) * w,
        d = (v - 0.5) * w * 0.87;
      this.vertex(
        x + dx * Math.cos(angle) - d * Math.sin(angle) * Math.sin(tilt),
        y + d * Math.cos(tilt),
        z + dx * Math.sin(angle) + d * Math.cos(angle) * Math.sin(tilt),
        shade,
        u,
        v,
      );
    }
    this.i.push(k, k + 1, k + 2, k, k + 2, k + 3);
  }
  mesh(mat) {
    const g = new T.BufferGeometry();
    for (const [key, data, size] of [
      ['position', this.p, 3],
      ['color', this.c, 3],
      ['uv', this.uv, 2],
    ])
      g.setAttribute(key, new T.BufferAttribute(new Float32Array(data), size));
    g.setIndex(this.i);
    g.computeVertexNormals();
    if (mat.map) {
      const normals = g.attributes.normal;
      for (let i = 0; i < normals.count; i++) normals.setXYZ(i, 0, 1, 0);
    }
    const mesh = new T.Mesh(g, mat);
    mesh.receiveShadow = true;
    return mesh;
  }
}
import {at as Sphere,A as Inst} from '../../assets/three-B0k_xZFU.js';
export class Lindens {
  soft=[];
  cells = new Map();
  add(x, z, side, w, h, angle, random) {
    const key = Math.floor(z / 44);
    if (!this.cells.has(key)) this.cells.set(key, [new Batch(), new Batch(), new Batch()]);
    const [wood, leaves, far] = this.cells.get(key);
    const r = random,
      radius = 0.33 * w,
      lean = (r() - 0.47) * 1.52,
      bend = (r() - 0.5) * 0.81,
      drift = (r() - 0.5) * 1.24;
    const point = (t, width) => [
      x + lean * t + bend * Math.sin(t * 5),
      0.1 + t * 4.25 * h,
      z + drift * t * t,
      width * radius,
    ];
    const lime = point(0.265, 1),
      fork = point(1, 0.66);
    wood.limb([[x, -0.03, z, 0.51 * w], point(0.08, 1.1), lime], 10, 0xfff3db);
    wood.limb(
      [lime, point(0.46, 0.93), point(0.72, 0.79), fork, point(1.33, 0.42), point(1.69, 0.13)],
      10,
      0x815439,
    );
    const height = 7.48 * h + r() * 1.24;trees.push({x,y:height,z});
    for (let j = 0; j < 13; j++) {
      const a = angle + j * 2.4,
        outer = j < 8,
        reach = outer ? 2.1 + r() * 1.23 : 1.75 * r();
      const y = outer ? height - 1.66 + r() * 1.24 : height + r() * 0.94;
      const ex = x + 0.52 * lean + Math.cos(a) * reach - side * 0.06,
        ez = z + Math.sin(a) * reach;
      const start = point((outer ? 0.68 : 1.02) + 0.34 * r(), outer ? 0.53 : 0.32);
      const mid = [
        start[0] * 0.49 + ex * 0.51,
        (start[1] + y) * 0.48,
        start[2] * 0.49 + ez * 0.51,
        0.091 * w,
      ];
      wood.limb(
        [
          start,
          [
            start[0] * 0.78 + ex * 0.22,
            start[1] + (y - start[1]) * 0.36,
            start[2] * 0.78 + ez * 0.22,
            0.126 * w,
          ],
          mid,
          [ex, y, ez, 0.024],
        ],
        6,
        j % 2 ? 0x725039 : 0x68422c,
      );
      const shade = new T.Color(outer ? 0xd3df9e : 0xfff3bd).multiplyScalar(0.91 + 0.54 * r());
      for (let f = 0; f < 3; f++) far.spray(ex, y, ez, 3.84, a + f * 2.1, f === 2 ? 1.19 : 0.38, shade);
      for (let b = 0; b < 4; b++) {
        const t = a + b * 1.77,
          tx = ex + 0.99 * Math.cos(t),
          tz = ez + 0.99 * Math.sin(t),
          ty = y + 0.98 * r() - 0.46;
        wood.limb(
          [
            [...mid.slice(0, 3), 0.06],
            [ex * 0.44 + tx * 0.56, ty - 0.38, ez * 0.44 + tz * 0.56, 0.03],
            [tx, ty, tz, 0.009],
          ],
          4,
          0x684933,
        );
        for (let f = 0; f < 3; f++) {
          const d = f * 2.4 + t;
          leaves.spray(
            tx + 0.66 * Math.cos(d),
            ty + r() * 1.47 - 0.78,
            tz + 0.66 * Math.sin(d),
            1.67 + r() * 0.68,
            d,
            (r() - 0.5) * 2.65,
            shade,
          );
        }
      }
    }
    // Keep tree anchors and the cable random sequence stable.
    const warm=Math.cos(z*3)>.36, pick=k=>.5+.5*Math.sin(z*12.7+k*7.42);
    const shades=warm?[0x943642,0xc35339,0xde6638,0xed8732,0xf5ab46]:
      pick(15)>.48?[0x28594c,0x48753e,0x638d3c,0x88aa42,0xacbf50]:
      [0x234d4b,0x346955,0x448453,0x6d9d4d,0x91b85a];
    for(let i=0;i<13;i++){
      const cap=i===12,outer=i<8,a=i*2.4+angle,d=cap?.24:outer?2.16+.42*pick(i):1.21;
      const size=cap?2.04:outer?1.12+.588*pick(i+2):1.61+.28*pick(i);
      this.soft.push([x+Math.cos(a)*d,height+(cap?.71:outer?-1.49+pick(i+3)*1.12:-.47+.66*pick(i)),z+Math.sin(a)*d,size,shades[cap?4:outer?(i%3):3],.69+.31*pick(i+5),a])
    }
    return fork.slice(0, 3);
  }
  finish(root, groups, solid) {
    
    const crown=new Inst(new Sphere(1,10,7),new T.MeshStandardMaterial({roughness:1}),this.soft.length);
    let pivot=new T.Group();
    this.soft.forEach(([x,y,z,s,c,h,a],i)=>{pivot.position.set(x,y,z);pivot.rotation.set(.16*Math.sin(a),a,.11*Math.cos(a));pivot.scale.set(s,s*h,s*.93);pivot.updateMatrix();crown.setMatrixAt(i,pivot.matrix);crown.setColorAt(i,new T.Color(c))});
    crown.material.onBeforeCompile=shader=>{
      shader.uniforms.capSnow=powder;shader.uniforms.airTime=clock;
      shader.vertexShader=windGL+'uniform float airTime; varying vec3 branch;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nbranch=position;transformed*=1.+.055*sin(position.x*6.+position.z*4.)*cos(position.y*7.);vec2 pAir=instanceMatrix[3].xz;float aWind=airTime*1.52-dot(pAir,vec2(.31,.21));transformed.xz+=vec2(.064,.036)*(.5*sin(aWind)+wave(pAir,airTime)*1.75)*(.94+position.y*.47);transformed.y+=.022*sin(aWind+position.x*2.);');
      shader.fragmentShader='varying vec3 branch;uniform float capSnow;\n'+shader.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
      vec3 cell=floor(branch*13.);
      vec3 tuft=floor(cell*.36);
      float n=fract(dot(tuft,vec3(.389,.237,.617)));
      float fleck=fract(dot(cell,vec3(.423,.312,.721)));
      float lit=branch.y*.74-branch.x*.31+branch.z*.17+(n-.5)*.51+(fleck-.5)*.24;
      vec3 tone=lit<-.31?vec3(.39,.50,.67):lit<.04?vec3(.71,.81,.94):lit<.48?vec3(1.05,1.,.93):vec3(1.29,1.21,1.);
      diffuseColor.rgb*=tone;
      if(fleck>.815&&lit>.16)diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.96,.74,.203),.33);
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.82,.908,1.),step(.198,lit+.13*n)*capSnow);`);
    };
    crown.name="Linden crowns";crown.castShadow=crown.receiveShadow=true;root.add(crown);
    for (const [k, list] of this.cells) {
      list.forEach((batch, j) => {
        if(j)return;const mesh = batch.mesh(solid);
        mesh.castShadow = j !== 2;
        mesh.name = ['linden-bark', 'linden-leaves', 'linden-distant'][j];
        root.add(mesh);
        groups.push({ mesh, z: k * 44 + 22, range: j === 1 ? 101 : 340, min: j === 2 ? 101 : 0 });
      });
    }
    this.cells.clear();
  }
}
