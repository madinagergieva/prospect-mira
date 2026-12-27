import { petrovskyLettering } from './petrovsky-lettering.js';
import { oval } from './signs.js';

export function addPetrovskyMark(f,key,u,y,w,z,color,{depth=.043,bevel=.004,kind='sign',aspect}={}) {
  const shape=petrovskyLettering[key];
  const sy=w*(aspect??shape.aspect)/shape.aspect;
  const place=ring=>ring.map(([x,v])=>[u+x*w,y+v*sy]);
  for(const [outer,...holes] of shape.paths) {
    f.profile(place(outer),z,depth,color,holes.map(place),bevel,kind);
  }
  return w*(aspect??shape.aspect);
}

export function stationeryBadge(f,u,y,z,r) {
  f.profile(oval(u,y,r,r,40),z,.079,'#b52e27',[],.016,'sign');
  f.profile(oval(u,y,r*.84,r*.84,40),z+.087,.010,'#fff1d9',
    [oval(u,y,r*.773,r*.773,40)],.004,'sign');
  const pencil=[[-.227,-.457],[.227,-.457],[.227,.183],[0,.600],[-.227,.183],[-.227,-.457]];
  const guides=[[[-.228,.181],[.228,.181]],[[-.083,.174],[-.083,-.449]],[[.078,.174],[.078,-.449]]];
  for(const line of [pencil,...guides]) {
    const p=line.map(([x,y0])=>[u+x*r,y+y0*r,z+.109]);
    for(let i=1;i<p.length;i++) f.bar(p[i-1],p[i],r*.051,'#fff4dd',7);
  }
}

export function restaurantBadge(f,u,y,z,w) {
  const r=w*.149;
  f.profile(oval(u-w*.356,y+w*.16,r,r,32),z,.05,'#c53c24',[],.006,'sign');
  for(const x of [u-w*.048,u+w*.167]) {
    f.profile([[x-w*.199,y+w*.49],[x-w*.030,y+w*.49],
      [x+w*.199,y+w*.045],[x+w*.040,y+w*.045]],
      z,.05,'#eb902b',[],.007,'sign');
  }
}

export function addAddress52(f,u,y,z,w) {
  f.block(u,y,w,.302*w,.048,'#aa9c80',z,.007,'sign');
  f.block(u,y+.010,w-.021,.302*w-.020,.029,'#293c54',z+.043,.004,'sign');
  addPetrovskyMark(f,'address52',u,y+.045,w*.78,z+.074,'#f8e9d8',{depth:.009,bevel:.001,aspect:.229});
}
