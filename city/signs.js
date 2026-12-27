import { glyphs } from './avenue-glyphs.js';

export function oval(u,y,rx,ry,parts=18) {
  return Array.from({length:parts},(_,i)=>[
    u+rx*Math.cos(i/parts*2*Math.PI), y+ry*Math.sin(i/parts*2*Math.PI),
  ]);
}

const stars = (u, y, radius) => Array.from({length:10},(_,i)=>[
  u + radius*(i%2?.45:1)*Math.sin(i*Math.PI/5),
  y + radius*(i%2?.45:1)*Math.cos(i*Math.PI/5),
]);
const kidColors = ['#9e4a95','#c59c34','#aa4b52','#229899'];

export function lettering(f, text, u, y, width, height, color, options={}) {
  const {face='sans',spacing=.045,z=.43,depth=.038,kids=false}=options;
  const lineOptions=glyphs[face];
  const spans=[...text].map(char=>lineOptions[char]);
  if(spans.some(span=>!span)) throw new Error('Undefined sign glyph in '+text);
  const advance=spans.reduce((sum,glyph)=>sum+glyph[0]+spacing*1000,0);
  const scale=Math.min(width/advance,height/.74/1000);
  const skew=face==='script'?.075:0;
  let offset=u-advance*scale/2;
  for(const [i,[step,...shapes]] of spans.entries()) {
    if(kids) f.block(offset+step*scale/2,y-.105,(step+30)*scale,height+.17,.077,kidColors[i%4],z-.075,.026,'sign');
    for(const [outside,...inside] of shapes) {
      const fit=points=>points.map(([x,v])=>[offset+(x+v*skew)*scale,y+v*scale]);
      f.profile(fit(outside),z,depth,color,inside.map(fit),0,'sign');
    }
    offset+=(step+spacing*1000)*scale;
  }
}

function signBadge(f, type, u, y, r, z) {
  if(type==='peak') {
    for(const [scale,dx] of [[1,-.28],[.77,.35]]) {
      const centre=u+dx*r;
      for(const side of [-1,1]) f.bar([centre+side*r*.68*scale,y-r*.41,z+.04],[centre,y+r*.70*scale,z+.04],.091,'#9b7958',6);
    }
    return;
  }
  if(type==='rings') {
    for(const du of [-r*.41,r*.41]) f.profile(oval(u+du,y,r*.58,r),z,.04,'#f1dfca',[oval(u+du,y,r*.44,r*.85)],.006,'sign');
    return;
  }
  const background={star:'#f2c740',cross:'#ffffff',dodo:'#b84d36',orange:'#dc7334',round:'#e4dec6',book:'#b28352'}[type];
  if(!background) return;
  const ink={star:'#36302b',cross:'#7c3c6b',dodo:'#fbecda',orange:'#ffe3af',round:'#855c4d',book:'#fcf1d4'}[type];
  f.profile(oval(u,y,r,r),z,.047,background,[],.009,'sign');
  if(type==='star') f.profile(stars(u,y,r*.66),z+.05,.014,ink,[],0,'sign');
  if(type==='cross') {
    f.block(u,y-r*.61,r*.29,r*1.22,.014,ink,z+.048,0,'sign');
    f.block(u,y-r*.15,r*1.23,r*.30,.014,ink,z+.048,0,'sign');
  }
  if(type==='dodo') {
    f.profile(oval(u-r*.13,y,r*.38,r*.51),z+.05,.012,ink,[],0,'sign');
    f.profile([[u,y+r*.25],[u+r*.61,y],[u,y-r*.14]],z+.05,.015,ink,[],0,'sign');
  }
  if(type==='orange') {
    f.block(u,y-r*.40,r*.85,.15*r,.013,ink,z+.052,0,'sign');
    f.profile(oval(u,y+r*.21,r*.45,r*.16),z+.052,.012,ink,[],0,'sign');
  }
  if(type==='round') f.profile(stars(u,y,r*.52),z+.05,.015,ink,[],0,'sign');
  if(type==='book') f.profile([[u-r*.59,y+r*.42],[u,y+r*.13],[u+r*.59,y+r*.42],[u+r*.54,y-r*.33],[u,y-r*.52],[u-r*.54,y-r*.33]],z+.052,.018,ink,[],0,'sign');
}

export function placeSign(f, spec, defaultY) {
  const {text,at,width,color,board,y=defaultY,size=.34,z=board?.52:.325,badge,face,spacing}=spec;
  const span=Math.min(width, f.w*.91);
  const u=Math.max(span*.49,Math.min(f.w-span*.49,at*f.w));
  const lines=text.split('\n'), pad=.16;
  const h=lines.length*(size+.06)-.06;
  if(board) f.block(u,y-pad,span,h+2*pad,.125,board,z-.108,.031,'sign');
  if(badge==='muztorg') {
    const right=u+span*.235;
    f.profile(oval(right,y+h*.38,h*1.12,h*1.03),z-.038,.12,'#e7e1d8',[],.015,'sign');
    lettering(f,'МУЗ',u-span*.157,y,span*.43,size,'#faf2e4',{z:z+.09,face:'italic',spacing:.052});
    lettering(f,'ТОРГ',right,y,span*.40,size*.82,'#343d73',{z:z+.105,face:'italic',spacing:.034});
    for(let i=0;i<5;i++) {
      f.profile([[u+span*.368+i*.104,y-.102],[u+span*.389+i*.104,y-.102],[u+span*.42+i*.104,y+h+.102],[u+span*.40+i*.104,y+h+.102]],z+.029,.023,'#dfdce0',[],0,'sign');
    }
    return;
  }
  if(text==='ЛЭТУАЛЬ') {
    const x=u-span*.37,w=.74*span, ink='#f5ebe1';
    const paths=[
      [[.02,.08],[.38,.88],[.67,.88],[.95,.08]],
      [[.12,.84],[.72,.84],[.97,.64],[.97,.28],[.69,.13],[.12,.13]],[[.44,.50],[.96,.50]],
      [[.02,.85],[.98,.85]],[[.50,.85],[.50,.12]],
      [[.04,.89],[.49,.49],[.89,.89]],[[.49,.49],[.30,.12]],
      [[.01,.12],[.50,.88],[.99,.12]],[[.25,.42],[.75,.42]],
      [[.02,.12],[.41,.84],[.71,.84],[.98,.12]],
      [[.09,.86],[.09,.14],[.68,.14],[.88,.27],[.84,.44],[.10,.44]],
    ];
    const step=w/7,height=size*.63;
    let glyph=-1;
    for(const [i,path] of paths.entries()) {
      if(![2,4,6,8].includes(i)) glyph++;
      for(let j=1;j<path.length;j++) {
        const pos=([px,py])=>[x+(glyph+px*.83)*step,y+py*height,z+.049];
        f.bar(pos(path[j-1]),pos(path[j]),.022,ink,5);
      }
    }
    return;
  }
  const r=size*.49, gap=badge&&badge!=='kids'?r*2.85:0;
  if(gap) signBadge(f,badge,u-span*.46+r,y+h/2,r,z+.024);
  for(const [i,line] of lines.entries()) {
    lettering(f,line,u+gap*.45,y+(lines.length-1-i)*(size+.06),span-.17-gap,size,color,
      {z,face,spacing,kids:badge==='kids'});
  }
}
