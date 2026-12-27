import {tt as ShaderMaterial,ht as Target,D as HalfFloatType,z as Mesh,f as Geometry,d as Attribute,R as Matrix4,pt as Vector3} from '../../assets/three-B0k_xZFU.js';
import {evening,powder} from './illuminations.js';

const skyCover={value:0},wet={value:0},snow=powder,clock={value:0};
const mirror={value:null},projection={value:new Matrix4()},reflected={value:0};
const uniforms={roadway:{value:0},rainAmount:wet,snowAmount:snow,weatherTime:clock,wetMirror:mirror,wetMatrix:projection,wetReady:reflected};

// One camera-centred patch of seeds. World wrapping keeps the drops stationary
// relative to buildings when the player walks or turns.
function particles(){
 const geo=new Geometry(),p=[],corner=[],indices=[];
 let seed=3819;
 const random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
 for(let i=0;i<8600;i++){
   const x=random(),y=random(),z=random(),size=random();
   for(const [u,v] of [[-1,-1],[1,-1],[1,1],[-1,1]]){
     p.push(x,y,z);corner.push(u,v,size);
   }
   const j=i*4;
   indices.push(j,j+1,j+2,j,j+2,j+3);
 }
 geo.setAttribute('position',new Attribute(new Float32Array(p),3));
 geo.setAttribute('corner',new Attribute(new Float32Array(corner),3));
 geo.setIndex(indices);
 const mat=new ShaderMaterial({
   transparent:true,depthWrite:false,side:2,forceSinglePass:true,
   uniforms:{pixelGrid:{value:[352,288]},weatherTime:clock,flakes:{value:0},nightLight:evening,center:{value:new Vector3()},overview:{value:0}},
   vertexShader:`
    uniform float weatherTime,flakes,nightLight,overview;
    uniform vec3 center;uniform vec2 pixelGrid;
    attribute vec3 corner;
    varying vec2 coord;
    varying float alpha,kind;
    void main(){
      float t=weatherTime,seed=corner.z;
      float area=mix(38.,102.,overview), h=mix(19.,34.,overview);
      vec3 p=position*vec3(area,h,area);
      float speed=mix(11.+6.*seed,0.78+seed*.88,flakes);
      p.y=mod(p.y-t*speed,h);
      p.xz+=vec2(.78,.28)*t+flakes*vec2(sin(t*1.7+seed*80.),cos(t+position.x*50.))*.44;
      p.xz=mod(p.xz-center.xz+.5*area,area)-.5*area+center.xz;
      
      float fade=(1.-smoothstep(.27*area,.50*area,length(p.xz-center.xz)))*smoothstep(.02,.4,p.y);
      vec4 view=viewMatrix*vec4(p,1.);
      float range=max(0.,-view.z);
      // Snap the billboards in screen space while retaining world depth and occlusion.
      vec4 clip=projectionMatrix*view;
      vec2 at=floor((clip.xy/max(.01,clip.w)*.5+.5)*pixelGrid)+.5;
      float size=seed*min(1.,12./max(range,1.));
      kind=floor(size*4.);
      vec2 extent=mix(vec2(1.5,2.5+floor(size*3.)),vec2(.5),flakes);
      coord=corner.xy*extent;
      clip.xy=((at+coord)/pixelGrid*2.-1.)*clip.w;
      gl_Position=clip;
      alpha=fade*smoothstep(.55,2.,range)*(.45+.47*seed);
      if(flakes>.5)alpha*=mix(.98,.44,smoothstep(5.,23.+overview*65.,range));
    }`,
   fragmentShader:`
    uniform float flakes,nightLight;
    varying vec2 coord;varying float alpha,kind;
    void main(){
      vec2 q=floor(coord+.5),ab=abs(q);
      float man=ab.x+ab.y;
      vec3 ink;
      float opacity=alpha;
      if(flakes>.5){
        // A single snapped square. Depth and seed vary luminance, never footprint.
        ink=vec3(2.2,2.7,3.35);
      }else{
        float shift=floor((q.y+1.)/3.);
        if(q.x!=shift||abs(q.y)>1.+kind)discard;
        ink=mix(vec3(.33,.56,.91),vec3(1.05,1.63,2.),step(q.y,-kind));
        opacity*=.68-.042*q.y;
      }
      gl_FragColor=vec4(ink,opacity*(1.-.24*nightLight));
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`
 });
 const mesh=new Mesh(geo,mat);
 mesh.name='mira-precipitation';mesh.frustumCulled=false;mesh.visible=false;mesh.renderOrder=12;
 return mesh;
}
const groundHeader=`
varying vec3 weatherPoint;
uniform float rainAmount,snowAmount,weatherTime,wetReady,roadway;
uniform sampler2D wetMirror;uniform mat4 wetMatrix;
float flurryHash(vec2 p){
 vec3 p3=fract(p.xyx*vec3(.1031,.103,.0973));
 p3+=dot(p3,p3.yzx+33.33);
 return fract((p3.x+p3.y)*p3.z);
}
float driftNoise(vec2 p){
 vec2 a=floor(p),b=fract(p);b=b*b*(3.-2.*b);
 return mix(mix(flurryHash(a),flurryHash(a+vec2(1,0)),b.x),mix(flurryHash(a+vec2(0,1)),flurryHash(a+1.),b.x),b.y);
}
`;
const surface=`
if(snowAmount>.002){
 float drift=driftNoise(weatherPoint.xz*.61)*.52+driftNoise(weatherPoint.xz*2.7)*.28+driftNoise(weatherPoint.xz*13.)*.20;
 drift=floor(drift*7.)/7.;
 float cover=snowAmount*mix(1.,.26,roadway)*(.62+.37*smoothstep(.19,.75,drift));
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.78,.85,.96)*(.78+.36*drift),cover);
 totalEmissiveRadiance+=cover*vec3(.079,.105,.151)*cityNight;
}
if(rainAmount>.002){
 vec2 xz=weatherPoint.xz;
 // Ripples are anchored to the paving, with staggered starts and discrete radii.
 vec2 tile=floor(xz/1.26);
 float salt=flurryHash(tile);
 float age=fract(weatherTime*1.07+salt);
 vec2 delta=fract(xz/1.26)-.5-(vec2(flurryHash(tile+.37),flurryHash(tile+3.1))-.5)*.49;
 float ring=length(floor(delta*32.+.5));
 float pulse=(1.-step(.62,abs(ring-1.-floor(age*12.))))*max(0.,1.-age*2.);
 totalEmissiveRadiance+=vec3(.39,.55,.72)*rainAmount*pulse*(1.-smoothstep(12.,23.,distance(cameraPosition,weatherPoint)));
 float film=.54+.46*smoothstep(.24,.74,driftNoise(xz*.87));
 diffuseColor.rgb*=1.-rainAmount*.62;
 vec3 glint=vec3(.069,.09,.13)*(1.-.83*cityNight);
 if(wetReady>.5){
   vec4 mirrorCoord=wetMatrix*vec4(weatherPoint,1.);
   vec2 tc=mirrorCoord.xy/max(mirrorCoord.w,.001)*.5+.5;
   float ripple=driftNoise(xz*32.+weatherTime*2.)-.5;
   float broad=driftNoise(xz*7.7-weatherTime*.49)-.5;
   vec2 shift=vec2(ripple*.012+broad*.006,ripple*.072+broad*.055);
   vec2 q=tc+shift;
   vec3 image=texture2D(wetMirror,q).rgb*.44+
     .2*texture2D(wetMirror,q+vec2(.002,.021)).rgb+
     .2*texture2D(wetMirror,q-vec2(.002,.021)).rgb+
     .16*texture2D(wetMirror,tc-shift*.45).rgb;
   glint+=image*mix(.61,1.14,cityNight);
 }
 float viewSlope=abs(normalize(cameraPosition-weatherPoint).y);
 float sheen=(.13+.59*pow(1.-viewSlope,3.))*film;
 totalEmissiveRadiance+=glint*sheen*rainAmount*mix(1.,.54,roadway);
}
`;
export function groundWeather(s,roadway=false){
 Object.assign(s.uniforms,uniforms,{roadway:{value:Number(roadway)}});
 s.vertexShader='varying vec3 weatherPoint;\n'+s.vertexShader.replace('vCityStreetUv=(cityGroundWorld','weatherPoint=cityGroundWorld;vCityStreetUv=(cityGroundWorld');
 s.fragmentShader=groundHeader+s.fragmentShader.replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\n'+surface);
}
// The university apron and the theatre square have separate paving meshes.
export function exposedPaving(mat){
 mat.customProgramCacheKey=()=> 'mira-squares-weather';
 mat.onBeforeCompile=s=>{
   Object.assign(s.uniforms,uniforms,{cityNight:evening});
   s.vertexShader='varying vec3 weatherPoint;\n'+s.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\nweatherPoint=(modelMatrix*vec4(transformed,1.)).xyz;');
   s.fragmentShader='uniform float cityNight;\n'+groundHeader+s.fragmentShader.replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\n'+surface);
 };
}
export class Weather{
 constructor(scene,sky,promenade){
  this.scene=scene;this.mode='clear';
  this.mesh=particles();scene.add(this.mesh);
  sky.mesh.layers.enable(5);
  sky.uniforms.overcast=skyCover;
  for(const {mesh} of promenade.groups){
    mesh.layers.enable(5);
    if(mesh.name==='linden-leaves'){
      const leaf=mesh.material;
      leaf.customProgramCacheKey=()=> 'mira-frost';
      leaf.onBeforeCompile=s=>{
        s.uniforms.frost=snow;
        s.uniforms.uDusk=evening;
        s.fragmentShader='uniform float frost,uDusk;\n'+s.fragmentShader.replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
          float coverage=frost*smoothstep(.065,.34,diffuseColor.g);
          diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.66,.76,.89),coverage*.88);
          totalEmissiveRadiance+=coverage*vec3(.052,.072,.113)*uDusk;`);
      };
    }
  }
  scene.traverse(o=>{if(o.isLight)o.layers.enable(5)});
 }
 update(dt,playing,cam,point,quality,reduce){
  const rain=this.mode==='rain',winter=this.mode==='snow';
  const speed=1-Math.exp(-dt*5);
  wet.value+=(Number(rain)-wet.value)*speed;
  snow.value+=(Number(winter)-snow.value)*speed;
  skyCover.value=wet.value+snow.value*.83;
  this.mesh.visible=(rain||winter)&&playing;
  if(!this.mesh.visible)return;
  clock.value+=dt*(reduce?.42:1);
  const u=this.mesh.material.uniforms;
  u.flakes.value=Number(winter);
  const back=cam.position.distanceTo(point);
  u.center.value.copy(back>4?point:cam.position);
  u.overview.value=Math.min(1,Math.max(0,(back-12)/42));
  const count=winter?(quality==='low'?4550:quality==='high'?8600:7900):quality==='low'?3300:quality==='high'?8600:5900;
  this.mesh.geometry.setDrawRange(0,Math.floor(count*(reduce?.57:1))*6);
 }
 // Render the visible architecture into a small planar reflection. Ground and
 // particles are excluded from layer 5. Reproject the last frame between updates.
 reflect(renderer,camera,quality){
  reflected.value=0;
  if(this.mode!=='rain'||!this.mesh.visible||camera.isOrthographicCamera)return;
  const now=performance.now();
  if(this.target&&now-this.last<(quality==='low'?155:quality==='high'?42:75)){
   reflected.value=1;return;
  }
  this.last=now;
  const extent=quality==='low'?256:quality==='high'?640:416;
  const w=Math.round(extent*Math.min(1,camera.aspect)),h=Math.round(extent/Math.max(1,camera.aspect));
  if(!this.target){
    this.target=new Target(w,h,renderer.extensions.has('EXT_color_buffer_float')?{type:HalfFloatType}:{});
    this.camera=camera.clone(false);this.camera.layers.set(5);
    this.camera.matrixAutoUpdate=false;this.camera.matrixWorldAutoUpdate=false;
    mirror.value=this.target.texture;
  }
  this.target.setSize(w,h);
  const cam=this.camera;
  camera.updateMatrixWorld();
  cam.projectionMatrix.copy(camera.projectionMatrix);
  cam.projectionMatrixInverse.copy(camera.projectionMatrixInverse);
  cam.matrixWorld.copy(camera.matrixWorld);
  const m=cam.matrixWorld.elements;
  for(const i of [1,5,9,13,4,5,6])m[i]*=-1;
  m[13]+=.20;
  cam.matrixWorldInverse.copy(cam.matrixWorld).invert();
  projection.value.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse);
  const old=renderer.getRenderTarget(),auto=renderer.shadowMap.autoUpdate;
  try{
   renderer.shadowMap.autoUpdate=false;
   renderer.setRenderTarget(this.target);
   renderer.render(this.scene,cam);
   reflected.value=1;
  }finally{renderer.setRenderTarget(old);renderer.shadowMap.autoUpdate=auto}
 }
}
