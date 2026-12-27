// [world Z, distance from outer track centre in metres]. Follow the building
// line, including recessed entrances, rather than the incomplete sector paving.
// Keep the cut just inside the plinth. At parks follow the edge of the walk.
const west = [
  [-1104, 16.9], [-1067, 17.3], [-1034, 18.1], [-1004, 17.5],
  [-991, 17.6], [-989, 21], [-975, 21], [-971, 18.2],
  [-947, 17.7], [-930, 18.1], [-922, 21.6], [-916, 19.8], [-915, 17.6], [-893, 15.8], [-873, 14.8],
  [-867, 14.8], [-856, 21.8], [-851, 21.8], [-849, 17.9], [-804, 16.9], [-758, 18.2],
  [-741, 20.1], [-738, 20.1], [-720, 18.4], [-689, 17], [-660, 18.2],
  [-648, 18.2], [-642, 9.6], [-603, 9.5], [-550, 9.1], [-545, 15.8],
  [-530, 15.8], [-529, 13.9], [-515, 14.7], [-488, 13.1], [-486, 19.3], [-455, 19.3],
  [-419, 18.2], [-401, 18.8], [-383, 17], [-372, 17], [-350, 14.5],
  [-341, 18.7], [-321, 18.7], [-318, 15.3], [-298, 14.8], [-297, 10.5],
  [-267, 9.9], [-247, 9.4], [-245, 11.4], [-222, 11], [-180, 10.2],
  [-140, 11.1], [-87, 11.6], [-46, 11.6],
];
const east = [
  [-1104, 8.1], [-1100, 8.9], [-1090, 9.1], [-1053, 10], [-1045, 21.3], [-1002, 22.1],
  [-1000, 33.5], [-995, 33.5], [-992, 26.7], [-987, 21.5], [-983, 21.3], [-981, 12.9], [-978, 9.5], [-959, 10.6], [-936, 11],
  [-918, 12.4], [-878, 13.5], [-871, 13.5], [-862, 11], [-814, 11.9],
  [-767, 12.9], [-737, 13.2], [-699, 13], [-643, 16.6], [-640, 16.6],
  [-621, 11.7], [-576, 12.8], [-544, 13.5], [-502, 13.3], [-477, 14.8],
  [-445, 13.5], [-386, 14.2], [-361, 15], [-278, 16.3], [-239, 16.1],
  [-237, 13.5], [-195, 13.9], [-175, 17.1], [-157, 17.1], [-53, 16.5], [-46, 16.5],
];

// Leave plain stone across junctions and the entrance to Lenin Square.
// A full crosspiece closes each end of the longitudinal inlay.
// Where no wall meets the paving, join the crosspieces to the main stripe
// as T junctions. Never leave a free end in a square, side lane or park.
const openings = [
  [[-1105,-1099], [-990,-970], [-930,-915], [-855,-849], [-758,-738],
   [-660,-528], [-515,-513], [-487,-472], [-383,-339], [-247,-46]],
  [[-1053,-1038], [-1000,-978], [-937,-918], [-878,-860],
   [-643,-618], [-386,-361], [-195,-154], [-54,-46]],
];
const core = 0.17, trim = 0.27, pitch = 9.6;
function widthAt(profile, z) {
  const i = profile.findIndex(([end]) => end >= z);
  if (i <= 0) return profile[i === 0 ? 0 : profile.length - 1][1];
  const [a, u] = profile[i - 1], [b, v] = profile[i];
  return u + (v - u) * (z - a) / (b - a);
}

export function sidewalk(road, m, side, rail, runs) {
  const profile = side < 0 ? west : east;
  const gaps = openings[side < 0 ? 0 : 1];
  const rows = new Set(profile.map(([z]) => z));
  const cross = [];
  for (const [lo, hi] of runs) {
    cross.push(lo + trim, hi - trim);
    for (let k = Math.ceil(lo / pitch - .5); (k + .5) * pitch < hi; k++) {
      const z = (k + .5) * pitch;
      if (z > lo + 4 && z < hi - 4) cross.push(z);
    }
  }
  for (const z of cross)
    for (const offset of [-trim, -core, core, trim]) rows.add(+(z + offset).toFixed(4));

  // Each rectangle belongs to exactly one material. Use the same boundaries
  // on both sides of each join, including the track bends added by road.add.
  const sorted = [...rows].sort((a, b) => a - b);
  const surfaces = [m.pave, m.edging, m.inlay];
  const at = (d) => (z) => rail(z) + side * d;
  const edge = (z) => rail(z) + side * widthAt(profile, z);
  const along = [0, 1, 2, 1, 0];
  const curb = at(1.69);
  for (let i = 1; i < sorted.length; i++) {
    const a = sorted[i - 1], b = sorted[i], mid = (a + b) / 2;
    const run = runs.find(([lo, hi]) => mid > lo && mid < hi);
    const cap = run && Math.min(mid - run[0], run[1] - mid) < trim - core;
    // Shift inward after the square where the west walk narrows.
    const line = side > 0 ? 5.59 : mid < runs[1][1] ? 9.19 : 6.79;
    const cuts = [curb, at(line - trim), at(line - core),
      at(line + core), at(line + trim), edge];
    const distance = Math.min(...cross.map(z => Math.abs(mid - z)));
    const across = distance < core ? 2 : distance < trim ? 1 : 0;
    const open = gaps.some(([lo, hi]) => mid > lo && mid < hi);
    for (let j = 0; j < along.length; j++) {
      const band = open && j > 2 ? along[j] : Math.max(across, along[j]);
      const mat = !run ? m.pave : cap && band ? m.edging : surfaces[band];
      const l = cuts[j], r = cuts[j + 1];
      road.pave(mat, a, b, side > 0 ? l : r, side > 0 ? r : l);
    }
  }
}

// Rounded return lanes, sampled against the local width and the rail geometry.
export function footpaths(tracks,kirova,blocks){
 const paths=[];
 function loop(id,a,b,point){
  const points=[],n=Math.ceil((b-a)/2);
  for(let i=0;i<=n;i++)points.push(point(a+(b-a)*i/n,0));
  for(let j=1;j<10;j++)points.push(point(b+1.34*Math.sin(Math.PI*j/10),.5-.5*Math.cos(Math.PI*j/10)));
  for(let i=n;i>=0;i--)points.push(point(a+(b-a)*i/n,1));
  for(let j=1;j<10;j++)points.push(point(a-1.34*Math.sin(Math.PI*j/10),.5+.5*Math.cos(Math.PI*j/10)));
  points.push(points[0].slice());
  paths.push({id,points,closed:true,laneClearance:.18,count:Math.max(4,Math.round((b-a)/13))});
 }
 for(const s of [-1,1])for(const [lo,hi] of blocks){
  const profile=s<0?west:east,rail=tracks[s<0?0:1];
  loop('walk-'+(s<0?'west':'east')+lo,lo+5,hi-5,(z,l)=>{
    let w=widthAt(profile,z);
    for(let d=-18;d<=18;d++)w=Math.min(w,widthAt(profile,z+d)+.18*Math.abs(d));
    const near=3.63+.59*Math.sin(z*.117+s)+.27*Math.cos(z*.219);
    const far=Math.min(w-2.22,near+3.1+(w-8)*(.31+.19*Math.cos(z*.083)));
    return [rail(z)+s*(near+l*(far-near)),.105,z]
  });
 }
 for(const [a,b] of [[-220,-150],[-96,19]])for(const s of [-1,1])
  loop('kirova-'+s+'-'+a,a,b,(x,l)=>[x,.082,kirova[s<0?0:1](x)+s*(1.45+l*1.94+.28*Math.sin(x*.19))]);
 return paths
}
