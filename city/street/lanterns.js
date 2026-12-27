import {three as T} from '../three.js';
import {tt as Shader, at as Sphere, s as merge} from '../../assets/three-B0k_xZFU.js';

const arm=1.27, head=6.49, iron=0x30333a, brass=0xb48b4e;
const tiers=[[3.06,.48,.35],[3.57,.685,.48],[4.08,.48,.35]];

// One repeatable strip of fine vertical strings. Mipmaps preserve the band in the distance.
function garland(){
  const c=document.createElement('canvas');
  c.width=1024;c.height=128;
  const ctx=c.getContext('2d');
  ctx.fillStyle='black';ctx.fillRect(0,0,c.width,c.height);
  let seed=92;
  const rand=()=>((seed=(1664525*seed+1013904223)>>>0)/4294967296);
  ctx.globalCompositeOperation='lighter';
  for(let i=0;i<48;i++){
    const x=(i+.5)*c.width/48;
    ctx.fillStyle='#003500';ctx.fillRect(x-1,0,2,128);
    for(let j=0;j<6;j++){
      const X=x+rand()*5-2.5,y=10+j*21.4+rand()*10-5;
      const bright=.4+.6*rand();
      for(const u of [X-1024,X,X+1024]){
        const grad=ctx.createRadialGradient(u,y,0,u,y,16);
        grad.addColorStop(0,'rgba(255,0,0,'+bright+')');
        grad.addColorStop(.24,'rgba(150,0,0,'+bright+')');
        grad.addColorStop(.6,'rgba(35,0,0,'+bright+')');
        grad.addColorStop(1,'rgba(0,0,0,0)');
        ctx.fillStyle=grad;ctx.fillRect(u-16,y-16,32,32);
        ctx.beginPath();ctx.arc(u,y,1.8+bright*1.35,0,Math.PI*2);
        ctx.fillStyle='rgba(125,20,255,'+bright+')';ctx.fill();
      }
    }
  }
  const map=new T.CanvasTexture(c);
  map.wrapS=T.RepeatWrapping;
  return map;
}

export function avenueLanterns(model){
  const pole=model(({post,put})=>{
    // Fluted foot and neck, service mast, crown.
    for(const [lo,hi,r,t] of [
      [0,.105,.197,.197],[.105,.18,.194,.151],[.18,1.14,.146,.119],
      [1.14,1.25,.148,.148],[1.25,1.42,.144,.087],[1.42,2.4,.087,.074],
      [2.4,6.91,.071,.056],[6.91,7.46,.06,.044],[7.46,7.55,.085,.086],
      [7.55,7.69,.064,.012]
    ]) post((lo+hi)/2,hi-lo,r,t,iron,12);
    for(const y of [.23,1.07,1.33,1.47,2.41,2.67,4.46,5.55,6.9,7.4])
      post(y,.056,y<1.38?.15:.1,y<1.38?.15:.1,iron,12);
    for(const [y,r,h] of tiers){
      for(const level of [y-h/2,y+h/2]){
        put(new T.TorusGeometry(r,.012,4,24).rotateX(Math.PI/2),brass,0,level,0);
        for(let i=0;i<3;i++)
          put(new T.BoxGeometry(r*2,.013,.012).rotateY(i*Math.PI/3),brass,0,level,0);
      }
      for(let i=0;i<10;i++){
        const angle=i*Math.PI/5;
        put(new T.BoxGeometry(.012,h,.012),brass,r*Math.cos(angle),y,r*Math.sin(angle));
      }
    }
    // A continuous curved bracket, with a pendant lantern above the catenary.
    const curve=t=>[arm*.5*(1-Math.cos(t)),6.84+.54*Math.sin(t)];
    for(let i=0;i<16;i++){
      const [x,y]=curve(i*Math.PI/16),[u,v]=curve((i+1)*Math.PI/16);
      put(new T.CylinderGeometry(.032,.032,Math.hypot(u-x,v-y)+.009,7)
        .rotateZ(-Math.atan2(u-x,v-y)),iron,(x+u)/2,(y+v)/2,0);
    }
    for(const [y,h,r,t] of [[6.78,.17,.066,.043],[6.69,.12,.117,.077],[6.59,.14,.245,.097],[6.51,.045,.253,.25]])
      put(new T.CylinderGeometry(t,r,h,16),iron,arm,y,0);
  });

  // One instanced draw per street cell for all three cylinders, the lens and glows.
  const parts=[];
  function part(geo,kind){
    const g=geo.index?geo.toNonIndexed():geo;
    g.setAttribute('section',new T.BufferAttribute(new Float32Array(g.attributes.position.count).fill(kind),1));
    parts.push(g);
  }
  for(const [y,r,h] of tiers)
    part(new T.CylinderGeometry(r,r,h,32,1,true).translate(0,y,0),1);
  part(new Sphere(.207,16,6,0,Math.PI*2,Math.PI*.5,Math.PI*.5).scale(1,.86,1).translate(arm,head,0),2);
  part(new T.PlaneGeometry(1,1).translate(arm,head-.068,0),3);
  part(new T.PlaneGeometry(1,1).translate(0,3.57,0),4);
  const glow=merge(parts,false);
  const material=new Shader({
    transparent:true,depthWrite:false,side:2,forceSinglePass:true,
    uniforms:{lights:{value:garland()},lightLevel:{value:0},noBloom:{value:0}},
    vertexShader:`
      attribute float section;
      varying vec2 coord;
      varying float partId,dist;
      void main(){
        partId=section;
        coord=uv;
        vec3 p=position;
        if(section>2.5)p.xy-=uv-.5;
        vec4 mv=modelViewMatrix*instanceMatrix*vec4(p,1.);
        dist=-mv.z;
        if(section>2.5){
          mv.xy+=(uv-.5)*(section<3.5?2.45:2.86);
          mv.z+=min(dist*.08,section<3.5?.22:.68);
        }
        gl_Position=projectionMatrix*mv;
      }`,
    fragmentShader:`
      uniform sampler2D lights;
      uniform float lightLevel,noBloom;
      varying vec2 coord;
      varying float partId,dist;
      void main(){
        float night=lightLevel;
        float visibility=1.-smoothstep(122.,204.,dist);
        vec3 col;
        float a;
        if(partId<1.5){
          vec3 b=texture2D(lights,coord).rgb;
          float avg=smoothstep(10.,48.,dist);
          float lamp=b.r+.43*b.b;
          float hot=smoothstep(.35,1.,lamp);
          vec3 gold=mix(vec3(1.,.50,.075),vec3(1.,.87,.39),hot);
          col=mix(vec3(.33,.22,.115),gold*(.76+2.8*hot+.6*avg),night);
          a=mix(min(.83,2.*b.g+.6*b.b),min(1.,lamp*(1.33+.54*noBloom)+.075+avg*(.10+.16*noBloom)),night);
        }else if(partId<2.5){
          col=mix(vec3(.76,.79,.78),vec3(4.5,4.7,4.55),night);
          a=1.;
        }else{
          float r=2.*length(coord-.5);
          float white=1.-step(3.5,partId);
          col=mix(vec3(1.,.52,.07),vec3(.86,.95,1.),white);
          a=night*(1.+.42*noBloom)*(1.-smoothstep(.48,1.,r))*mix(.17*exp(-r*r*3.),.62*exp(-r*3.7),white);
        }
        if(a*visibility<.004)discard;
        gl_FragColor=vec4(col,a*visibility);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`
  });
  return {arm,pole,glow,material};
}
