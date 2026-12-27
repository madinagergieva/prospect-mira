// Static light masks in each facade's own coordinates. No per-window point lights.
export const evening = {value:0}, powder={value:0};
const fract=x=>x-Math.floor(x);
const rand=x=>fract(Math.sin(x*12.9898+78.233)*43758.5453);
const common=new WeakMap();
export function recordPane(f,geo,batch) {
  geo.computeBoundingBox();
  const {min:a,max:b}=geo.boundingBox;
  const x=(a.x+b.x)*.5, y=(a.y+b.y)*.5, z=(a.z+b.z)*.5;
  const width=Math.hypot(b.x-a.x,b.z-a.z),height=b.y-a.y;
  const origin=f.root.position;
  const seed=Math.round((origin.x+x)*2.1)*.719+Math.round((origin.z+z)*1.6)*1.713+Math.floor(y/3.5)*7.19;
  const r=rand(seed);
  const lit=width>.19 && height>.3 && r<(y<3.6?.46:.32);
  (f.panes??=[]).push({x,y,width,height,base:a.y});
  // The curved bays at 38 are extruded as single pieces spanning two floors.
  // Keep the frame coordinates in metres so the lighting follows the mullions.
  const shop=f.root.name==='avenue-mira38' && b.x-a.x>2.8;
  const bay=x<f.w*.44?-1:x>f.w*.56?-2:-3;
  const light=lit?.1+.9*rand(seed+4.32):0;
  const data=batch.room??=[];
  const attr=geo.attributes.position,idx=geo.index;
  for(let i=0;i<(idx?.count??attr.count);i++){
    const j=idx?idx.getX(i):i;
    const u=b.x-a.x>b.z-a.z?(attr.getX(j)-a.x)/Math.max(.01,b.x-a.x):(attr.getZ(j)-a.z)/Math.max(.01,b.z-a.z);
    const v=(attr.getY(j)-a.y)/Math.max(height,.01);
    if(shop){
      const span=b.x-a.x;
      const column=(u*span-.435)/(span-.87)*(bay===-3?3:6);
      data.push(column,attr.getY(j),bay);
    }else data.push(u,v,light);
  }
}
function roomMaterial(base){
  if(common.has(base))return common.get(base);
  const mat=base.clone();
  mat.customProgramCacheKey=()=> 'mira-window-v2';
  mat.onBeforeCompile=s=>{
    s.uniforms.uDusk=evening;
    s.vertexShader='attribute vec3 room; varying vec3 pane;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\npane=room;');
    s.fragmentShader='uniform float uDusk; varying vec3 pane;\n'+s.fragmentShader.replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
    if(pane.z<-.5){
      float y=pane.y;
      float bay=-pane.z;
      float column=clamp(pane.x,0.,bay>2.5?2.999:5.999);
      float group=floor(column);
      float room=bay<1.5 ? step(3.,group) : 1.-step(3.,group);
      float upper=step(4.,y);
      float lit=mix(.22+.68*room,1.-room,upper);
      if(bay>2.5)lit=upper*.58;
      float edge=smoothstep(.0,.13,min(fract(column),1.-fract(column)));
      float v=upper>.5?clamp((y-4.25)/2.4,0.,1.):clamp((y-.74)/2.9,0.,1.);
      vec3 lamp=mix(vec3(1.,.51,.18),vec3(1.,.78,.41),upper);
      vec3 inside=lamp*lit*(.16+.62*v*v)*(.81+.19*edge);
      totalEmissiveRadiance+=uDusk*(inside+vec3(.004,.015,.023));
    }else{
    float strength=step(.05,pane.z);
    float edges=smoothstep(.0,.17,min(pane.x,1.-pane.x))*smoothstep(0.,.16,min(pane.y,1.-pane.y));
    vec3 fill=mix(vec3(1.,.44,.115),vec3(1.,.82,.48),pane.z);
    totalEmissiveRadiance+=uDusk*strength*fill*(.45+pane.z*.87)*(.67+.33*edges)*(.74+.46*pane.y);
    totalEmissiveRadiance+=uDusk*vec3(.007,.012,.024);
    }
    `);
  };
  common.set(base,mat);
  return mat;
}
// Align the uplights with the piers between actual window bays.
function mask(f,height){
  const w=Math.max(.5,f.w),h=height;
  const c=document.createElement('canvas');
  c.width=Math.min(768,Math.ceil(w*14));c.height=Math.min(384,Math.ceil(h*14));
  const ctx=c.getContext('2d');
  ctx.fillStyle='#000';ctx.fillRect(0,0,c.width,c.height);
  ctx.setTransform(c.width/w,0,0,-c.height/h,0,c.height);
  ctx.globalCompositeOperation='lighter';
  function beam(x,y,r,length,alpha){
    ctx.save();ctx.translate(x,y);ctx.scale(r,length);
    const g=ctx.createRadialGradient(0,0,0,0,0,1);
    for(const [d,a] of [[0,1],[.12,.91],[.4,.51],[.75,.12],[1,0]])g.addColorStop(d,'rgba(255,255,255,'+a*alpha+')');
    ctx.fillStyle=g;ctx.fillRect(-1,-1,2,2);ctx.restore();
  }
  function line(y,r,alpha){
    const g=ctx.createLinearGradient(0,y-r,0,y+r);
    for(const [d,a] of [[0,0],[.35,.42],[.5,1],[.65,.42],[1,0]])g.addColorStop(d,'rgba(255,255,255,'+a*alpha+')');
    ctx.fillStyle=g;ctx.fillRect(0,y-r,w,2*r);
  }
  const openings=(f.panes||[]).filter(p=>p.width>.38&&p.height>.66&&p.x>=0&&p.x<=w);
  const upper=openings.filter(p=>p.base>2.95&&p.base<7.7);
  const row=upper.length?upper:openings.filter(p=>p.base<3);
  const sill=upper.length?Math.min(...upper.map(p=>p.base))-.34:Math.min(h*.5,4.3);
  const xs=row.sort((a,b)=>a.x-b.x).map(p=>p.x).filter((x,i,a)=>!i||x-a[i-1]>.6);
  let piers=[.28];
  for(let i=1;i<xs.length;i++)piers.push((xs[i]+xs[i-1])/2);
  if(w>1.3)piers.push(w-.28);
  if(xs.length<2||piers.length>w*.86+2){
    const n=Math.max(1,Math.round(w/3.3));
    piers=Array.from({length:n+1},(_,i)=>.26+i*(w-.52)/n);
  }
  for(const x of piers){
    const d=Math.min(6.7,h-sill);
    beam(x,sill+.12,.46,1.66,.47);
    beam(x,sill+1.6,.93,d,.34);
    beam(x,sill-.28,.65,2.38,.26);
    beam(x,1.25,1.15,3.83,.24);
    beam(x,sill,.21,.17,.98);
    if(h>12)beam(x,h-2.2,1.13,5.75,.27);
  }
  line(sill-.29,.68,.13);
  line(h-.6,1.22,.39);line(h-.47,.16,.38);
  const texture=new f.T.CanvasTexture(c);
  texture.name='Architectural uplights';
  return texture;
}
export function illuminate(f,mesh,kind){
  if(f.root.name.startsWith('avenue-vehicle-'))return;
  mesh.layers.enable(5);
  if(kind==='glass'){mesh.material=roomMaterial(mesh.material);return}
  if(!['stone','brick','metal','sign'].includes(kind))return;
  const base=mesh.material;
  const isWall=kind==='stone'||kind==='brick';
  const hull=f.root.name.startsWith('avenue-hull-');
  const useMap=isWall&&!hull&&f.w>1 && f.w<250;
  let map=null;
  if(useMap){
    mesh.geometry.computeBoundingBox();
    const h=Math.max(3,mesh.geometry.boundingBox.max.y);
    map=mask(f,h);
    map.userData.height=h;
  }
  const seed=rand(Math.floor(f.root.position.z*.72)+f.root.position.x);
  const tone=seed<.12?[.53,.89,.83]:seed<.31?[1,.8,.54]:[1,.615,.253];
  const tint=new f.T.Vector3(...tone),width=f.w;
  const m=base.clone();
  mesh.material=m;
  // Batches are unloaded and rebuilt during a walk.
  mesh.geometry.addEventListener('dispose',()=>{map?.dispose();m.dispose()});
  const old=base.onBeforeCompile;
  m.customProgramCacheKey=()=>base.customProgramCacheKey()+'-mira-'+kind+(useMap?'-piers':'');
  m.onBeforeCompile=(s,r)=>{
    old.call(base,s,r);
    s.uniforms.uDusk=evening;
    s.uniforms.uTint={value:tint};
    s.uniforms.uPowder=powder;
    if(map){
      s.uniforms.uWallLight={value:map};
      s.uniforms.uScale={value:[1/width,1/map.userData.height]};
    }
    s.vertexShader='varying vec3 wallPos;varying float facing; varying float onTop;\n'+s.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
      wallPos=position; onTop=normal.y; facing=normal.z*.46+normal.y*.23+.48;`);
    const effect=useMap?`
    vec2 uvLight=wallPos.xy*uScale;
    float power=texture2D(uWallLight,clamp(uvLight,0.,1.)).r;
    float face=clamp(facing,.13,1.);
    float direct=.176+power*(.88+power*1.35);
    vec3 wash=uTint*(diffuseColor.rgb+.052)*direct*(.46+.64*face);
    totalEmissiveRadiance+=uDusk*wash*mix(.22,1.,smoothstep(-.4,.05,wallPos.z));`:
     kind==='sign'?'totalEmissiveRadiance+=uDusk*(diffuseColor.rgb*.76+.018)*mix(uTint,vec3(1.),.72);':
     kind==='metal'?'totalEmissiveRadiance+=uDusk*mix(uTint,vec3(1.),.48)*diffuseColor.rgb*.30;':
     'totalEmissiveRadiance+=uDusk*uTint*diffuseColor.rgb*.135;';
    s.fragmentShader='uniform float uDusk; uniform vec3 uTint; uniform float uPowder; varying vec3 wallPos; varying float facing; varying float onTop;\n'+
      (useMap?'uniform sampler2D uWallLight;uniform vec2 uScale;\n':'')+
      s.fragmentShader.replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\n'+effect+`
      if(uPowder>.001){
        float dust=uPowder*smoothstep(.64,.98,onTop);
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.79,.85,.96),.87*dust);
        totalEmissiveRadiance+=vec3(.09,.115,.16)*uDusk*dust;
      }`);
  };
}
