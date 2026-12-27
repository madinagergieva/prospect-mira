import { A as t, k as _e, H as c, U as te, _ as S, R as v, q as j, C as r } from "../../assets/three-B0k_xZFU.js";
const z = new v();
const R = (e,t) => e > -146 && e < -70 && t > -710 && t < -550;
function B(e) {
  return Math.abs(Math.sin(e * 127.1 + 311.7) * 43758.5453) % 1;
}
export function spruce(e, t, n, i) {
      let a = this.batch;
      a.cylinder(
        [e, n * 0.45, t],
        0.19,
        n * 0.86,
        `#665846`,
        z,
        0.05,
        `stone`,
        9,
      );
      for (let o = 0; o < 17; o++) {
        let s = o / 17,
          c = 1.25 + s * (n - 1.5) + (B(o + i * 13) - 0.5) * 0.25,
          l = (1 - s) ** 0.85 * 3.15 + 0.15;
        for (let s = 0; s < 7; s++) {
          let u = l * (1.55 + B(o * 7 + s + i) * 0.55),
            d = new j(u, Math.max(0.65, n * 0.18));
          a.add(
            d,
            [
              e + (B(o * 4 + s) - 0.5) * 0.55,
              c,
              t + (B(o * 17 + s) - 0.5) * 0.45,
            ],
            s % 2 ? `#f1f3e9` : `#d5e2d0`,
            `foliage`,
            z,
            new r(
              (B(o + s) - 0.5) * 0.36,
              (s * Math.PI) / 7 + o * 0.48 + i,
              (B(s + i) - 0.5) * 0.26,
            ),
          );
        }
      }
    }
export function hedge(e, t, n, r) {
      this.batch.box([e, 0.45, t], [n, 0.85, r], `#496347`);
      for (let i = 0; i < Math.ceil(n * r * 2); i++)
        this.batch.sphere(
          [e + (B(i * 3) - 0.5) * n, 0.85, t + (B(i * 5 + 3) - 0.5) * r],
          [0.25, 0.2, 0.25],
          i % 2 ? `#627a4f` : `#4e6b43`,
        );
      this.boxes.push({ p: [e, 0.4, t], size: [n, 0.8, r], yaw: 0 });
    }
export function addTrees() {
      let e = this.manifest.decorations.trees.filter((e) => !R(e.x, e.z)),
        n = e.length * 3,
        r = new t(new _e(1, 1), new c({ color: `#ffffff`, roughness: 1 }), n),
        i = new te(),
        a = [`#859e69`, `#91a975`, `#78966a`, `#a3b982`];
      (e.forEach((e, t) => {
        for (let n = 0; n < 3; n++)
          (i.position.set(
            e.x + (n - 1) * 0.9 * e.size,
            (n === 1 ? 5.3 : 4.5) * e.size,
            e.z + (n - 1) * 0.7 * e.size,
          ),
            i.scale.set(1.65 * e.size, 1.8 * e.size, 1.65 * e.size),
            (i.rotation.y = t * 0.71),
            i.updateMatrix(),
            r.setMatrixAt(t * 3 + n, i.matrix),
            r.setColorAt(t * 3 + n, new S(a[t % a.length])));
      }),
        r.computeBoundingSphere(),
        (r.castShadow = !0),
        (r.receiveShadow = !0),
        (r.name = `procedural-park-canopies`),
        this.root.add(r));
    }
