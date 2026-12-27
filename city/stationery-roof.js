import { oval } from './signs.js';

export function addOculusGable(f,u,w,eaves) {
  const cream='#edcfa2', pale='#ffe1b1', wall='#b5b174';
  const base=eaves+.186, peak=eaves+1.273, center=base+.36;
  const half=w/2;
  const eye=[.170,.202];
  // The pediment sits entirely above the continuous cornice.
  f.profile([[u-half,base],[u+half,base],[u,peak]],-.10,.36,wall,
    [oval(u,center,...eye,28)],.012);
  f.profile(oval(u,center,.240,.276,32),.253,.100,cream,
    [oval(u,center,...eye,28)],.012);
  f.profile(oval(u,center,.187,.219,28),-.085,.026,'#443a2d');
  f.block(u,center+.211,.104,.101,.091,pale,.300,.009);
  for(const [dy,width,color] of [[.039,.109,cream],[.135,.069,pale]]) {
    f.profile([[u-half,base+dy],[u,peak+dy],[u+half,base+dy],
      [u+half-.016,base+dy+width],[u,peak+dy+width],[u-half+.016,base+dy+width]],
      .241,.213,color,[],.009);
  }
  f.band(u-half,u+half,base-.027,[[.064,.384,cream],[.073,.432,pale]]);
  const riser=w*.58;
  f.block(u,eaves+.462,riser,.645,.734,wall,-.66,.018);
  f.block(u,eaves+1.034,riser+.17,.128,.834,cream,-.72,.013);
  f.block(u,eaves+1.144,riser*.75,.337,.740,wall,-.66,.016);
  for(const x of [u-riser*.207,u+riser*.207]) {
    f.block(x,eaves+1.165,.134,.311,.092,pale,.023,.009);
  }
  f.block(u,eaves+1.456,riser*.86,.096,.815,cream,-.70,.012);
  f.block(u,eaves+1.548,riser*.96,.061,.874,'#716052',-.73,.008);
}
