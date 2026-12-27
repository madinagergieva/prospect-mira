import {updateBirds} from './pigeons.js';
import {steps} from './steps.js';
import {three as T} from './city/three.js';
import {at as Ball,B as Flat} from './assets/three-B0k_xZFU.js';
export {traveller} from './heroine.js';
import {MiraDepth,tt as Shader,ht as Target,G as Ortho,et as Scene,D as Half} from './assets/three-B0k_xZFU.js';
let rt;
const screen=new Scene(),camera=new Ortho(-1,1,1,-1,0,2);
const pass=new Shader({depthTest:false,depthWrite:false,uniforms:{sunset:{value:0},climate:{value:[0,0]},pic:{value:null},depthMap:{value:null},planes:{value:[.1,550]},grid:{value:[352,288]},res:{value:[352,288]},evening:{value:0},time:{value:0}},
vertexShader:'varying vec2 p;void main(){p=uv;gl_Position=vec4(position.xy,0.,1.);}',
fragmentShader:`varying vec2 p;uniform vec2 res; uniform sampler2D pic,depthMap;uniform vec2 planes,grid,climate;uniform float evening,time,sunset;
vec3 sampleAt(vec2 v){vec3 a=max(vec3(0.),texture2D(pic,v).rgb);return sqrt(a/(a+.64));}
float lum(vec3 c){return dot(c,vec3(.27,.58,.15));}
void main(){
// Keep the coarse sampling on the traveller only at close range.
vec2 ij=floor(p*grid),coarse=(ij+.5)/grid,uv=(floor(p*res)+.5)/res;
vec4 surface=texture2D(pic,uv);
if(abs(surface.a-.375)<.0001){
  vec3 peak=pow(max(surface.rgb,vec3(0.)),vec3(1./2.2));
  peak=mix(peak,vec3(.43,.5,.68),climate.x*.26);
  peak=mix(peak,vec3(.69,.78,.92),climate.y*.19);
  gl_FragColor=vec4(peak,1.);return;
}
float d=texture2D(depthMap,coarse).r;
float dist=planes.x*planes.y/(planes.y-d*(planes.y-planes.x));
float nearMix=1.-smoothstep(9.5,15.5,dist);
vec2 dx=vec2(1./res.x,0.),dy=vec2(0.,1./res.y);
vec3 c=sampleAt(uv),m=(sampleAt(uv+dx)+sampleAt(uv-dx)+sampleAt(uv+dy)+sampleAt(uv-dy))*.25;
if(nearMix>.001){
 vec2 a=vec2(1./grid.x,0.),b=vec2(0.,1./grid.y);
 vec3 mc=(sampleAt(coarse+a)+sampleAt(coarse-a)+sampleAt(coarse+b)+sampleAt(coarse-b))*.25;
 c=mix(c,sampleAt(coarse),nearMix);
 m=mix(m,mc,nearMix);
}
float y=lum(c),diff=lum(m)-y;
float plant=smoothstep(.02,.135,c.g-c.b)*smoothstep(-.05,.07,c.g-c.r);
vec3 sunflower=mix(vec3(.224,.345,.258),vec3(.819,.892,.469),smoothstep(.16,.595,y));
vec3 day=vec3(.205,.172,.252)+c*vec3(.863,.842,.659);
float paving=smoothstep(.33,.64,y)*(1.-smoothstep(.15,.43,abs(c.r-c.b)));
day+=paving*vec3(.03,.055,-.008);
day=mix(day,sunflower,plant*.66);
day+=vec3(.08,.063,.029)*smoothstep(.57,.98,y);
vec3 dusk=vec3(.132,.157,.312)+c*vec3(.65,.645,.565);
dusk=mix(dusk,mix(vec3(.21,.296,.244),vec3(.63,.74,.46),min(1.,y*1.62)),plant*.86);
// Warm direct light and cool shadow tones. Keep the brightest lanterns golden.
float lit=smoothstep(.04,.31,c.r-c.b)*smoothstep(.17,.57,y);
dusk+=vec3(.013,.029,.038)+vec3(.085,.096,.105)*smoothstep(.035,.49,y);
dusk+=lit*vec3(.28,.136,-.092);
vec3 gold=day*vec3(.991,.994,1.027)+vec3(.006,.004,.012);
gold+=vec3(.031,.01,-.006)*smoothstep(.42,.88,y);
gold+=vec3(.002,.003,.042)*(1.-smoothstep(.14,.46,y));
vec3 col=mix(mix(day,gold,sunset),dusk,evening);
float bulbs=smoothstep(.71,.95,y)*smoothstep(-.01,.18,c.r-c.b);
col=mix(col,vec3(1.,.945,.684),bulbs*max(evening,sunset));
float red=smoothstep(.29,.55,c.r-c.g)*smoothstep(.25,.55,c.r-c.b);
col=mix(col,vec3(.86,.205,.226)*(.48+.64*c.r)+vec3(.015,.01,.042),red*.76);
col+=mix(-.075,.09,nearMix)*(m-c);
col-=smoothstep(.095,.33,diff)*.145;
float focus=1.-smoothstep(.065,.139,length((uv-vec2(.5,.31))*vec2(1.35,.8)));
col-=focus*smoothstep(.045,.21,diff)*.30;
col=mix(col,mix(vec3(.91,.823,.8),vec3(.386,.457,.67),evening),.028*smoothstep(80.,275.,dist));
col+=max(vec3(0.),m-.76)*.23;
vec2 cell=floor((ij+vec2(time*1.7,time*3.1))/58.);
float seed=fract(sin(dot(cell,vec2(71.1,29.3)))*1563.71);
float dd=length(mod(ij+vec2(time*1.7,time*3.1),58.)-vec2(seed,fract(seed*8.46))*40.-9.);
col+=(1.-max(climate.x,climate.y))*vec3(1.,.98,.85)*(.4+.56*evening)*smoothstep(.36,1.,seed)*(.56+.44*sin(4.6*seed+time*1.35))*(.78*exp(-dd*dd*.84)+.38*exp(-dd*dd*.052));
// Warm daylight, lavender shadows and pale blue winter highlights.
float weather=max(climate.x,climate.y);
vec3 skyTint=mix(vec3(.27,.40,.56),vec3(.145,.195,.37),evening);
col=mix(col,skyTint,climate.x*.18*(1.-red));
col+=climate.y*(1.-red)*vec3(-.028,.037,.093);
col+=vec3(.034,.009,-.017)*(1.-weather)*smoothstep(.48,.8,y);
col+=vec3(.16,.049,.024)*red*evening;
col=mix(col,floor(col*16.+.5)/16.,.36);
col=floor(col*42.+.5)/42.;
gl_FragColor=vec4(col,1.);}`});
screen.add(new T.Mesh(new T.PlaneGeometry(2,2),pass));camera.position.z=1;
export function draw(we,t,play,r,mode){
 if(!play){we.render(t);return}
 pass.uniforms.time.value+=t;
 r.animateHero(t,we);
 steps(we.scene,r,t,we.weather.mode==='snow');
 const ren=we.renderer,canvas=ren.domElement;
 const limit=we.quality==='high'?3686400:we.quality==='low'?921600:2073600;
 const scale=Math.min(1,Math.sqrt(limit/(canvas.width*canvas.height)));
 const w=Math.max(1,Math.round(canvas.width*scale)),h=Math.max(1,Math.round(canvas.height*scale));
 if(!rt||w!==rt.width||h!==rt.height){
   rt?.dispose();
   rt=new Target(w,h,{type:Half,minFilter:1003,magFilter:1003,depthTexture:new MiraDepth(w,h)});
   pass.uniforms.pic.value=rt.texture;
   pass.uniforms.depthMap.value=rt.depthTexture;
   pass.uniforms.res.value=[w,h];
   const gh=Math.min(h,h>w?384:288);
   pass.uniforms.grid.value=[Math.max(1,Math.round(gh*w/h)),gh];
 }
 we.weather.mesh.material.uniforms.pixelGrid.value=pass.uniforms.grid.value;
 const smooth=1.-Math.exp(-5*t);
 for(let i=0;i<2;i++){
   const v=pass.uniforms.climate.value;
   v[i]+=(Number(we.weather.mode===(i?'snow':'rain'))-v[i])*smooth;
 }
 pass.uniforms.planes.value[0]=we.camera.near;
 pass.uniforms.planes.value[1]=we.camera.far;
 pass.uniforms.evening.value+=((we.mode==='night'?1:0)-pass.uniforms.evening.value)*smooth;
 pass.uniforms.sunset.value+=((we.mode==='sunset'?1:0)-pass.uniforms.sunset.value)*smooth;
 updateBirds(we,r,t);
 ren.setRenderTarget(rt);ren.render(we.scene,we.camera);ren.setRenderTarget(null);ren.render(screen,camera);
 toggleLight=mode;
}
let toggleLight;
window.addEventListener('keydown',e=>{
 if(document.body.dataset.state!=='playing'||e.ctrlKey||e.altKey||e.metaKey||e.repeat)return;
 if(e.code==='KeyH')document.body.classList.toggle('clean');
 if(e.code==='Digit1')toggleLight?.('day');
 if(e.code==='Digit3')toggleLight?.('sunset');
 if(e.code==='Digit2')toggleLight?.('night');
});
