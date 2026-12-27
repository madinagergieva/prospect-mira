import { R as v, _ as S, d as T, u as M, b as ae, s as Ee, h as fe, pt as A, ut as Ae, v as je, C as r, k as _e, lt as D } from "../../assets/three-B0k_xZFU.js";
export function streetFurniture() {
  let e = {
      metal: `#384e50`,
      brass: `#aa9768`,
      wood: `#956b48`,
      stone: `#c8c5b4`,
      leaf: `#6d8d58`,
      glass: `#eddbab`,
    },
    t = [];
  function n(e, n, r, i) {
    (i && e.applyMatrix4(new v().makeRotationFromEuler(i)),
      e.translate(n[0], n[1], n[2]));
    let a = e.index ? e.toNonIndexed() : e,
      o = new S(r),
      s = a.getAttribute(`position`).count,
      c = new Uint8Array(s * 3);
    for (let e = 0; e < s; e++)
      ((c[e * 3] = Math.round(o.r * 255)),
        (c[e * 3 + 1] = Math.round(o.g * 255)),
        (c[e * 3 + 2] = Math.round(o.b * 255)));
    (a.setAttribute(`color`, new T(c, 3, !0)),
      t.push(a),
      a !== e && e.dispose());
  }
  let i = (e, t, r) => n(new M(t[0], t[1], t[2]), e, r),
    a = (e, t, r, i, a = t, o = 8) => n(new ae(a, t, r, o), e, i);
  function o(e = `urban`) {
    let n = Ee(t, !1);
    return (
      t.forEach((e) => e.dispose()),
      (t = []),
      n.computeBoundingSphere(),
      { geometry: n, material: e }
    );
  }
  (a([0, 0.12, 0], 0.23, 0.24, e.metal),
    a([0, 0.45, 0], 0.14, 0.52, e.metal, 0.09),
    a([0, 2.15, 0], 0.065, 3.5, e.metal));
  for (let t of [0.75, 3.55, 3.7]) a([0, t, 0], 0.115, 0.1, e.brass);
  for (let t of [-1, 1]) {
    let o = new fe([
      new A(0, 3.65, 0),
      new A(t * 0.4, 3.95, 0),
      new A(t * 0.85, 3.9, 0),
    ]);
    (n(new Ae(o, 6, 0.045, 4, !1), [0, 0, 0], e.metal),
      a([t * 0.85, 4.02, 0], 0.23, 0.09, e.metal),
      n(
        new je(0.26, 0.25, 4),
        [t * 0.85, 4.48, 0],
        e.metal,
        new r(0, Math.PI / 4, 0),
      ));
    for (let n of [-0.16, 0.16])
      for (let r of [-0.16, 0.16])
        i([t * 0.85 + n, 4.23, r], [0.035, 0.36, 0.035], e.metal);
    a([t * 0.85, 4.63, 0], 0.045, 0.13, e.brass);
  }
  let s = o();
  for (let t of [-1, 1]) i([t * 0.85, 4.23, 0], [0.28, 0.32, 0.28], e.glass);
  let c = [s, o(`lantern`)];
  for (let t = 0; t < 5; t++)
    i(
      [0, 0.48, -0.28 + t * 0.13],
      [1.9, 0.085, 0.105],
      t % 2 ? e.wood : `#a47a51`,
    );
  for (let t = 0; t < 4; t++)
    i([0, 0.67 + t * 0.105, -0.32], [1.9, 0.075, 0.07], e.wood);
  for (let t of [-0.72, 0.72])
    (i([t, 0.25, 0], [0.075, 0.5, 0.5], e.metal),
      i([t, 0.7, -0.34], [0.06, 0.62, 0.075], e.metal),
      i([t, 0.68, 0], [0.065, 0.07, 0.55], e.metal),
      i([t, 0.54, 0.23], [0.055, 0.3, 0.055], e.metal));
  let l = [o()];
  (a([0, 0.32, 0], 0.62, 0.64, e.stone, 0.68, 12),
    a([0, 0.64, 0], 0.7, 0.1, `#d8d0b8`, 0.7, 12),
    a([0, 0.71, 0], 0.59, 0.04, `#575d47`, 0.59, 12));
  for (let [t, r, i, a, o] of [
    [0, 1.03, 0, 0.57, e.leaf],
    [-0.27, 0.92, 0.1, 0.35, `#78945c`],
    [0.27, 0.98, -0.12, 0.36, `#5c7e50`],
  ])
    n(new _e(a, 0), [t, r, i], o);
  let u = [o()];
  (a([0, 0.39, 0], 0.25, 0.7, e.metal, 0.25, 10),
    a([0, 0.78, 0], 0.29, 0.08, e.brass, 0.29, 10),
    a([0, 0.82, 0], 0.22, 0.02, `#182e31`, 0.22, 10),
    a([0, 0.05, 0], 0.28, 0.1, e.metal, 0.28, 10));
  for (let t = 0; t < 8; t++) {
    let n = (t * Math.PI) / 4;
    i(
      [Math.sin(n) * 0.252, 0.42, Math.cos(n) * 0.252],
      [0.025, 0.58, 0.025],
      e.brass,
    );
  }
  let d = [o()];
  for (let t of [-1.48, 1.48])
    (i([t, 0.9, 0], [0.085, 0.63, 0.085], e.metal),
      a([t, 1.23, 0], 0.09, 0.08, e.brass));
  for (let t of [0.72, 1.13]) i([0, t, 0], [3, 0.055, 0.055], e.metal);
  for (let t = -1.25; t < 1.4; t += 0.25)
    i([t, 0.92, 0], [0.025, 0.38, 0.025], e.metal);
  return (
    n(new D(0.13, 0.02, 4, 12), [0, 0.925, -0.035], e.brass),
    { lamp: c, bench: l, planter: u, bin: d, railing: [o()] }
  );
}
