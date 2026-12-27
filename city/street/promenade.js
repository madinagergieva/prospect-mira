import {shadePath} from '../../breeze.js';
import { Lawns } from './lawns.js';
import { kirova } from './kirova.js';
import { avenueLanterns } from './lanterns.js';
import { sidewalk,footpaths } from './sidewalks.js';
import { Lindens } from './lindens.js';
import { three as T } from '../three.js';
import { A as Instances, s as merge, at as Sphere } from '../../assets/three-B0k_xZFU.js';

const blocks = [
  [-1104, -876],
  [-853, -654],
  [-608, -380],
  [-363, -54],
];
const start = -1106,
  end = -46,
  sides = [-1, 1],
  pi = Math.PI;
const color = (c) => new T.Color(c),
  material = (o) => new T.MeshStandardMaterial(o);
function random(seed) {
  return () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
}
function texture(n, paint) {
  const c = document.createElement('canvas');
  c.width = c.height = n;
  paint(c.getContext('2d'), n, random(86));
  const map = new T.CanvasTexture(c);
  map.wrapS = map.wrapT = T.RepeatWrapping;
  map.colorSpace = T.SRGBColorSpace;
  map.anisotropy = 4;
  return map;
}
// Soft under-canopy shade for devices with real-time shadows turned off.
function shade(ctx, n, r) {
  ctx.fillStyle = '#2836492b';
  ctx.fillRect(0, 0, n, n);
  for (let i = 0; i < 230; i++) {
    const u = r() * n,
      v = r() * n;
    for (let j = 0; j < 20; j++) {
      const x = u + (0.5 - r()) * 81,
        y = v + (0.5 - r()) * 74;
      const w = 4 + 13 * r(),
        angle = r() * pi;
      ctx.fillStyle = j % 4 ? '#24223c13' : '#ffde8933';
      ctx.beginPath();
      for (const dx of [-n, 0, n])
        for (const dy of [-n, 0, n]) {
          if (x + dx < -20 || x + dx > n + 20 || y + dy < -20 || y + dy > n + 20) continue;
          ctx.moveTo(x + dx, y + dy);
          ctx.ellipse(x + dx, y + dy, w, w * 0.56, angle, 0, pi * 2);
        }
      ctx.fill();
    }
  }
}
function surfaces(granite) {
  function band(tint) {
    const map = texture(512, (ctx, n) => {
      ctx.fillStyle = tint;
      ctx.fillRect(0, 0, n, n);
      ctx.globalAlpha = .12;
      ctx.drawImage(granite.image, 0, 0, n, n);
      ctx.globalAlpha = 1;
      ctx.fillStyle = '#59443c50';
      for (let i = 0; i < n; i += n / 16) {
        ctx.fillRect(i, 0, 1, n);
        ctx.fillRect(0, i, n, 1);
      }
    });
    map.repeat.copy(granite.repeat);
    return material({ map });
  }
  const cobble = texture(512, (ctx, n, r) => {
    ctx.fillStyle = '#514940';
    ctx.fillRect(0, 0, n, n);
    for (let j = 0; j < 24; j++)
      for (let i = -1; i < 16; i++) {
        const x = 32 * i + (j % 2) * 16,
          y = (j * n) / 24,
          v = (104 + r() * 51) | 0;
        ctx.fillStyle = '#c2b9a8';
        ctx.beginPath();
        ctx.roundRect(x, y, 31, 20.4, 3);
        ctx.fill();
        ctx.fillStyle = 'rgb(' + [v + 6, v + 2, v - 3] + ')';
        ctx.beginPath();
        ctx.roundRect(x + 1, y + 1.6, 30, 19, 3);
        ctx.fill();
      }
    for (let j = 0; j < 26000; j++) {
      ctx.fillStyle = j % 2 ? '#ffffff1a' : '#170f121a';
      ctx.fillRect(r() * n, r() * n, 2, 2);
    }
  });
  const grass = texture(512, (ctx, n, r) => {
    ctx.fillStyle = '#668533';
    ctx.fillRect(0, 0, n, n);
    for (let i = 0; i < 34000; i++) {
      ctx.fillStyle = ['#34582988', '#97ad4877', '#59783888', '#c3c85577'][i % 4];
      ctx.fillRect(r() * n, r() * n, 1 + r() * 3, 2 + r() * 6);
    }
    shade(ctx, n, r);
  });
  return {
    pave: material({ map: granite }),
    edging: band('#e7d5be'),
    inlay: band('#aa7263'),
    cobble: material({ map: cobble }),
    grass: material({ map: grass, color: 0xb1ddd2 }),
    stone: material({ color: 0xe6d6bf }),
    groove: material({ color: 0x413730 }),
    rail: material({ color: 0xd9cbb9, metalness: 0.37, roughness: 0.29 }),
  };
}
// One indexed group per surface. Shared longitudinal samples keep rail bends and kerbs aligned.
function strips(knots) {
  const sets = new Map();
  return {
    add(mat, a, b, left, right, y, period = 1, width = 1, offset = 0, worldUV = false) {
      if (!sets.has(mat)) sets.set(mat, { p: [], uv: [], i: [] });
      const { p, uv, i } = sets.get(mat);
      const points = [a, ...knots.filter((z) => z > a && z < b), b];
      for (const z of points) {
        const k = p.length / 3,
          l = left(z),
          h = right(z),
          t = z / period;
        p.push(l, y, z, h, y, z);
        if (worldUV) uv.push(l / width, t, h / width, t);
        else uv.push(offset, t, offset + (h - l) / width, t);
        if (z !== a) i.push(k - 2, k, k - 1, k - 1, k, k + 1);
      }
    },
    // Match X/Z in the original sectors, so extensions never reset tile phase.
    pave(mat, a, b, left, right, y = 0.06) {
      this.add(mat, a, b, left, right, y, 8, 8, 0, true);
    },
    finish(root) {
      for (const [mat, { p, uv, i }] of sets) {
        const geo = new T.BufferGeometry();
        geo.setAttribute('position', new T.BufferAttribute(new Float32Array(p), 3));
        geo.setAttribute('uv', new T.BufferAttribute(new Float32Array(uv), 2));
        geo.setIndex(i);
        geo.computeVertexNormals();
        const mesh = new T.Mesh(geo, mat);
        mesh.receiveShadow = true;
        root.add(mesh);
      }
    },
  };
}
const iron = 0x302d30,
  white = 0xf2e5ce,
  wood = 0xb36a37;
function model(build) {
  const parts = [];
  function put(g, c, x, y, z) {
    g = g.index ? g.toNonIndexed() : g;
    g.translate(x, y, z);
    const rgb = color(c),
      buf = new Float32Array(g.attributes.position.count * 3);
    for (let i = 0; i < buf.length; i += 3) rgb.toArray(buf, i);
    g.setAttribute('color', new T.BufferAttribute(buf, 3));
    parts.push(g);
  }
  const box = (x, y, z, w, h, d, c, rot = 0) => put(new T.BoxGeometry(w, h, d).rotateZ(rot), c, x, y, z);
  const post = (y, h, b, t, c = iron, n = 10) => put(new T.CylinderGeometry(t, b, h, n), c, 0, y, 0);
  build({ box, post, put });
  return merge(parts, false);
}
function assets() {
  const bench = model(({ box, put }) => {
    for (let j = 0; j < 6; j++)
      box(
        -0.22 + j * 0.087,
        0.46 - 0.024 * Math.sin((j * pi) / 5),
        0,
        0.077,
        0.05,
        1.88,
        j % 2 ? wood : 0xc07b43,
      );
    for (let j = 0; j < 6; j++)
      box(0.25 + j * 0.031, 0.54 + j * 0.089, 0, 0.048, 0.083, 1.88, j % 2 ? wood : 0xbc763f, -0.33);
    for (const s of sides) {
      const z = s * 0.77;
      box(0.03, 0.392, z, 0.58, 0.065, 0.067, iron);
      box(0.36, 0.708, z, 0.066, 0.7, 0.067, iron, -0.33);
      put(new T.TorusGeometry(0.181, 0.037, 6, 12, pi).rotateZ(-pi / 2), iron, -0.07, 0.207, z);
      box(0.012, 0.036, z, 0.45, 0.065, 0.105, iron);
    }
  });
  const bin = model(({ post, put }) => {
    post(0.32, 0.61, 0.143, 0.16);
    post(0.62, 0.045, 0.18, 0.18);
    post(0.06, 0.08, 0.17, 0.17);
    for (let i = 0; i < 16; i++)
      put(
        new T.BoxGeometry(0.054, 0.51, 0.035).translate(0, 0, 0.164).rotateY((i * pi) / 8),
        wood,
        0,
        0.33,
        0,
      );
  });
  const lamp = model(({ post, put }) => {
    for (const [y, h, r, t] of [
      [0.06, 0.12, 0.19, 0.175],
      [0.31, 0.43, 0.126, 0.099],
      [0.58, 0.13, 0.11, 0.057],
      [1.68, 2.1, 0.063, 0.039],
      [2.76, 0.11, 0.105, 0.05],
      [2.85, 0.075, 0.08, 0.15],
      [3.32, 0.055, 0.25, 0.25],
      [3.43, 0.17, 0.255, 0.045],
      [3.57, 0.14, 0.044, 0.002],
    ])
      post(y, h, r, t, iron, 8);
    for (const y of [0.15, 0.52, 0.65, 2.61, 2.72])
      post(y, 0.044, y < 0.6 ? 0.14 : 0.083, y < 0.6 ? 0.14 : 0.083);
    for (let i = 0; i < 6; i++)
      put(
        new T.BoxGeometry(0.021, 0.444, 0.021)
          .rotateZ(-0.18)
          .translate(0.178, 0, 0)
          .rotateY((i * pi) / 3),
        iron,
        0,
        3.09,
        0,
      );
  });
  return {
    bench,
    bin,
    lamp,
    solid: material({ vertexColors: true }),
    light: material({ color: 0xffe6af, emissive: 0xffc15b }),
    glass: new T.CylinderGeometry(0.207, 0.135, 0.43, 6).rotateY(pi / 6).translate(0, 3.09, 0),
    bulb: new Sphere(0.058, 6, 4),
    wire: new T.CylinderGeometry(1, 1, 1, 5),
    black: material({ color: iron }),
  };
}
function track(data, id) {
  const pts = data.features
    .find((f) => f.id === 'way/' + id)
    .geometry.coordinates.filter(([x, z]) => z >= -1120 && z <= 0 && Math.abs(x - 0.11 * z) < 36)
    .sort((a, b) => a[1] - b[1]);
  const x = (z) => {
    const i = pts.findIndex((p) => p[1] >= z);
    if (i <= 0) return pts[i === 0 ? 0 : pts.length - 1][0];
    const [l, a] = pts[i - 1],
      [r, b] = pts[i];
    return l + ((r - l) * (z - a)) / (b - a);
  };
  return { x, knots: pts.map((p) => p[1]) };
}
export class Promenade {
  constructor(data, manifest, granite) {
    this.root = new T.Group();
    this.root.name = 'mira-promenade';
    this.groups = [];
    this.obstacles = [];
    this.lamps = [];
    const trees = new Lindens(),
      treeRandom = random(247);
    const west = track(data, 120275226),
      east = track(data, 262055403);
    const center = (this.center = (z) => (west.x(z) + east.x(z)) / 2);
    this.inside = (x, z) => z >= start && z <= end && x > west.x(z) - 2.1 && x < east.x(z) + 2.1;
    const keep = (p) => !this.inside(p.x, p.z);
    manifest.decorations.trees = manifest.decorations.trees.filter(keep);
    manifest.urban.street = manifest.urban.street.filter(keep);
    const knots = [...new Set([...west.knots, ...east.knots])].sort((a, b) => a - b);
    const road = strips(knots),
      m = surfaces(granite),
      a = assets();
    this.light = a.light;
    const lantern = this.lantern = avenueLanterns(model);
    this.surfaces = m;
    const path = material({
      map: texture(768, (ctx, n, r) => {
        ctx.drawImage(granite.image, 0, 0, n, n);
        shade(ctx, n, r);
      }),
      color: 0xeee5df,
    });
    path.map.repeat.copy(granite.repeat);
    this.surfaces.path = path;shadePath(path);shadePath(m.grass);
    // Match the deepest baked terrain slope bias, then order coplanar details by units.
    for (const [key, mat] of Object.entries(m)) {
      mat.polygonOffset = true;
      mat.polygonOffsetFactor = -4;
      mat.polygonOffsetUnits = -({ stone: 6, groove: 7, rail: 8 }[key] ?? 5);
    }
    const r = random(320),
      obj = new T.Group(),
      up = new T.Vector3(0, 1, 0),
      batches = new Map();
    function instance(g, mat, x, y, z, yaw = 0, w = 1, h = 1, d = 1) {
      if (!batches.has(g)) batches.set(g, { mat, cells: new Map() });
      const cells = batches.get(g).cells,
        k = Math.floor(z / 90);
      if (!cells.has(k)) cells.set(k, []);
      obj.position.set(x, y, z);
      obj.scale.set(w, h, d);
      if (typeof yaw === 'number') obj.rotation.set(0, yaw, 0);
      else obj.quaternion.setFromUnitVectors(up, yaw);
      obj.updateMatrix();
      cells.get(k).push(obj.matrix.clone());
    }
    function wire(p, q, radius = 0.014) {
      const v = new T.Vector3(q[0] - p[0], q[1] - p[1], q[2] - p[2]),
        len = v.length();
      instance(a.wire, a.black, ...p.map((x, i) => (x + q[i]) / 2), v.normalize(), radius, len, radius);
    }
    for (const s of sides) {
      const rail = s < 0 ? west.x : east.x;
      function strip(mat, l, h, y, period = 1, width = 1, offset = 0, from = start, to = end) {
        road.add(
          mat,
          from,
          to,
          (z) => rail(z) + l,
          (z) => rail(z) + h,
          y,
          period,
          width,
          offset,
        );
      }
      strip(m.cobble, -1.62, 1.62, 0.092, 3.2, 3.24);
      for (const b of [-0.76, 0.76]) {
        strip(m.groove, b - 0.078, b + 0.078, 0.101);
        strip(m.rail, b - 0.033, b + 0.033, 0.112);
      }
      for (const b of [-1.62, 1.62]) strip(m.stone, b - 0.07, b + 0.07, 0.103);
      sidewalk(road, m, s, rail, blocks);
      for (const [lo, hi] of blocks) {
        const outer = (z) => rail(z) - 1.69 * s,
          inner = (z) => center(z) + 2.22 * s;
        road.add(m.grass, lo, hi, s < 0 ? outer : inner, s < 0 ? inner : outer, 0.107, 4, 4);
        road.add(
          m.stone,
          lo,
          hi,
          (z) => inner(z) - 0.082,
          (z) => inner(z) + 0.082,
          0.125,
        );
        for (const z of [lo, hi - 0.15])
          road.add(m.stone, z, z + 0.15, s < 0 ? outer : inner, s < 0 ? inner : outer, 0.126);
      }
      const supports = knots.filter((z) => z > start && z < end);
      let prev = start;
      for (const z of [...supports, end]) {
        wire([rail(prev), 5.12, prev], [rail(z), 5.12, z], 0.017);
        prev = z;
      }
    }
    const curbs=kirova(data,this.root,m,west,east,start,wire);
    this.footpaths=footpaths([west.x,east.x],curbs,blocks);
    // Bridge incomplete sector polygons at crossings, only between the
    // kerbs and outside planted blocks. Keep the tracks and lawns exposed.
    for (let i = 0; i <= blocks.length; i++) {
      const lo = i ? blocks[i - 1][1] : start;
      const hi = i < blocks.length ? blocks[i][0] : end;
      road.pave(m.pave, lo, hi, z => west.x(z) + 1.69, z => east.x(z) - 1.69);
    }
    for (const [lo, hi] of blocks) {
      road.pave(
        path,
        lo,
        hi,
        (z) => center(z) - 2.23,
        (z) => center(z) + 2.23,
        0.094,
      );
      const n = Math.floor((hi - lo - 6) / 8.6),
        step = (hi - lo - 6) / (2 * n - 1);
      let last;
      for (let j = 0; j < n * 2; j++) {
        const s = j % 2 ? 1 : -1,
          z = lo + 3 + j * step,
          x = center(z) + s * (4.24 + r() * 0.32);
        const w = 0.85 + r() * 0.31,
          h = 0.96 + r() * 0.1,
          angle = 2 * pi * r();
        this.obstacles.push([x, z, 0.325 * w]);
        const anchor = trees.add(x, z, s, w, h, angle, treeRandom);
        if (last) {
          // A single cable alternates banks. Every span starts at the preceding tree.
          let prev = last;
          for (let k = 1; k <= 16; k++) {
            const t = k / 16,
              q = last.map((v, i) => v + (anchor[i] - v) * t);
            q[1] += 1.24 - 2.76 * t * (1 - t);
            wire(prev, q);
            if (k < 16) instance(a.bulb, a.light, q[0], q[1] - 0.052, q[2]);
            prev = q;
          }
        }
        last = anchor;
        if (j >= 2 * n - 2) continue;
        const pos = z + step,
          yaw = Math.atan((center(pos + 1) - center(pos - 1)) / 2);
        if (Math.floor(j / 2) % 2 === 0) {
          const bx = center(pos) + s * 2.71,
            bz = pos;
          instance(a.bench, a.solid, bx, 0.11, bz, yaw + (s < 0 ? pi : 0));
          this.obstacles.push([bx, bz, 0.33, 0.94, yaw]);
          const tx = center(pos + 1.39) + s * 2.7;
          instance(a.bin, a.solid, tx, 0.11, pos + 1.39);
          this.obstacles.push([tx, pos + 1.39, 0.18]);
        }
        const lz = pos - 1.6,
          lx = center(lz) + s * 2.91;
        instance(a.lamp, a.solid, lx, 0.11, lz);
        instance(a.glass, a.light, lx, 0.11, lz);
        this.obstacles.push([lx, lz, 0.132]);
        this.lamps.push({ x: lx, z: lz, yaw, gain: .105, kind: 'lamp' });
      }
      for (let z = lo + 6; z < hi; z += 26) {
        const left = west.x(z) + 2.12,
          right = east.x(z) - 2.12;
        for (const [x, s] of [
          [left, -1],
          [right, 1],
        ]) {
          // One shared pole, with the arm facing the track on either side.
          const yaw = s < 0 ? pi : 0;
          instance(lantern.pole, a.solid, x, 0.11, z, yaw);
          instance(lantern.glow, lantern.material, x, 0.11, z, yaw);
          this.lamps.push({ x: x + s * lantern.arm, z, yaw, gain: .235, kind: 'lamp' });
          wire([x, 5.65, z], [x + s * 2.52, 5.65, z], 0.038);
          wire([x, 4.78, z], [x + s * 1.6, 5.65, z], 0.024);
          wire([x + s * 2.12, 5.65, z], [x + s * 2.12, 5.12, z]);
          this.obstacles.push([x, z, 0.174]);
        }
      }
    }
    this.lawns = new Lawns(this.root, blocks, west, east, center, this.obstacles);
    trees.finish(this.root, this.groups, a.solid);
    road.finish(this.root);
    for (const [g, { mat, cells }] of batches)
      for (const [k, list] of cells) {
        const mesh = new Instances(g, mat, list.length);
        list.forEach((v, i) => mesh.setMatrixAt(i, v));
        if (g === lantern.glow) {
          mesh.name = 'avenue-lantern-lights';
          mesh.renderOrder = 2;
        }
        if (g === lantern.pole) mesh.name = 'avenue-lantern-posts';
        mesh.castShadow = mat === a.solid;
        mesh.receiveShadow = mat === a.solid;
        this.groups.push({
          mesh,
          z: k * 90 + 45,
          range: g === lantern.glow || g === lantern.pole ? 248 : 174,
        });
        this.root.add(mesh);
      }
  }
  update(p) {
    this.lawns.update(p);
    for (const { mesh, z, range, min = 0 } of this.groups)
      mesh.visible = Math.abs(z - p.z) < range && Math.abs(z - p.z) >= min;
  }
  night(v) {
    this.light.emissiveIntensity = 0.75 + v * 3.4;
    this.lantern.material.uniforms.lightLevel.value = v * v * (3 - 2 * v);
  }
  clearLegacyColliders({ positions: p, indices }) {
    // These are the baked tree and street-kit heights. Preserve the ground and buildings.
    const tops = new Set([2600, 695, 835, 1035, 4615]),
      out = new Uint32Array(indices.length);
    let next = 0;
    for (let i = 0; i < indices.length; i += 3) {
      const a = indices[i] * 3,
        b = indices[i + 1] * 3,
        c = indices[i + 2] * 3;
      const top = Math.round(1000 * Math.max(p[a + 1], p[b + 1], p[c + 1]));
      if (tops.has(top) && this.inside((p[a] + p[b] + p[c]) / 3, (p[a + 2] + p[b + 2] + p[c + 2]) / 3))
        continue;
      out[next++] = indices[i];
      out[next++] = indices[i + 1];
      out[next++] = indices[i + 2];
    }
    return out.slice(0, next);
  }
  physics(world, desc) {
    for (const [x, z, r, d, yaw] of this.obstacles) {
      const shape = d
        ? desc.cuboid(r, 0.5, d).setRotation({ x: 0, y: Math.sin(yaw / 2), z: 0, w: Math.cos(yaw / 2) })
        : desc.cylinder(0.91, r);
      world.createCollider(shape.setTranslation(x, d ? 0.57 : 0.92, z));
    }
  }
  clean(root) {
    root.updateMatrixWorld(true);
    root.traverse((o) => {
      if (o.material?.name !== 'trunk') return;
      const g = o.geometry,
        p = g.attributes.position,
        index = g.index?.array,
        out = [],
        v = new T.Vector3();
      for (let i = 0; i < (index?.length ?? p.count); i += 3) {
        const k = index?.[i] ?? i;
        v.fromBufferAttribute(p, k).applyMatrix4(o.matrixWorld);
        if (!this.inside(v.x, v.z)) out.push(k, index?.[i + 1] ?? i + 1, index?.[i + 2] ?? i + 2);
      }
      g.setIndex(out);
    });
  }
}
