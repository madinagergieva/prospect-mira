import { landscape } from './stolovaya.js';
import {
  tt as ShaderMaterial,
  _ as Color,
  pt as Vector3,
  z as Mesh,
  at as Sphere,
} from '../../assets/three-B0k_xZFU.js';

// Work in angular coordinates, independent of resolution, camera position and field of view.
const sky = `
varying vec3 skyRay;
uniform float time,dusk,dark,overcast;
uniform vec3 sunDirection;
uniform float detail;
float hash(vec2 p){
 vec3 q=fract(p.xyx*vec3(.1031,.1030,.0973));
 q+=dot(q,q.yzx+33.33);
 return fract((q.x+q.y)*q.z);
}
vec3 palette(vec3 day,vec3 sunset,vec3 night){
 return mix(mix(day,sunset,dusk),night,dark);
}
float noise(vec2 p){
 vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
 return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);
}
// Fixed angular texels follow the sky sphere, including during free look.
float puff(vec2 p,vec2 origin,vec2 size){
 return 1.-length((p-origin)/size);
}
vec3 bank(vec3 sky,vec2 a,float count,float altitude,float scale,float seed){
 float strip=a.x*count+time*.0035*scale+seed;
 float id=mod(floor(strip),count);
 float k=hash(vec2(id,seed));
 vec2 p=vec2(fract(strip)-.5,(a.y-altitude-.12*k)*count/6.28318)/scale;
 if(abs(p.y)>.26||abs(p.x)>.54)return sky;
 p.x*=(1.34-.38*k)*(k<.42?-1.:1.);
 p.y*=.86+hash(vec2(seed,id+3.))*.65;
 float w=.08+.109*k;
 float shape=max(puff(p,vec2(-.158,.032),vec2(.152,.078)),puff(p,vec2(-.105+.14*k,.044),vec2(.133,w)));
 shape=max(shape,puff(p,vec2(.114,.038),vec2(.135,.065+.095*hash(vec2(seed,id)))));
 shape=max(shape,puff(p,vec2(.238,.015),vec2(.126,.047)));
 shape=max(shape,puff(p,vec2(-.259,.016),vec2(.125,.036)));
 float n=noise(p*19.+seed)*.22+noise(p*53.)*.13;
 float edge=shape+n-.153;
 float low=p.y+.012+.02*noise(vec2(p.x*11.,seed));
 if(edge<0.||low<0.)return sky;
 vec3 rim=palette(vec3(1.,.992,.921),vec3(1.,.819,.558),vec3(.555,.601,.789));
 vec3 sun=palette(vec3(1.,.956,.917),vec3(1.,.613,.461),vec3(.371,.43,.664));
 vec3 mid=palette(vec3(.84,.868,.968),vec3(.874,.464,.51),vec3(.258,.301,.515));
 vec3 bottom=palette(vec3(.671,.755,.91),vec3(.596,.383,.61),vec3(.167,.207,.409));
 float lit=p.y+.076*n-.059*edge-.052*p.x;
 vec3 paint=lit>.057?sun:(lit>.018?mid:bottom);
 if(edge<.145&&low>.032)paint=rim;
 if(low<.014)paint=mid;
 return mix(sky,paint,.89-.19*dark);
}
void main(){
 vec3 d=normalize(skyRay);
 float h=max(0.,d.y);
 vec2 a=vec2(atan(d.x,d.z)/6.283185,asin(clamp(h,0.,1.)));
 a=(floor(a*vec2(1800.,286.))+.5)/vec2(1800.,286.);
 vec3 horizon=palette(vec3(1.,.959,.822),vec3(1.,.776,.524),vec3(.524,.489,.699));
 vec3 mid=palette(vec3(.596,.832,.963),vec3(1.,.529,.412),vec3(.241,.31,.566));
 vec3 high=palette(vec3(.271,.575,.896),vec3(.518,.316,.652),vec3(.074,.131,.341));
 vec3 col=mix(horizon,mid,smoothstep(.04,.48,h));
 col=mix(col,high,smoothstep(.405,.723,h));
 col=mix(col,palette(vec3(.202,.392,.794),vec3(.203,.167,.505),vec3(.043,.057,.207)),smoothstep(.72,1.,h));
 vec3 m=normalize(vec3(.065,.765,1.));
 vec3 ray=vec3(sin(a.x*6.283185)*cos(a.y),sin(a.y),cos(a.x*6.283185)*cos(a.y));
 float moon=length(ray-m);
 float sun=length(ray-normalize(mix(sunDirection,vec3(-.278,.414,1.),dusk)));
 col+=vec3(.29,.215,.084)*exp(-sun*7.)*(1.-dark);
 col=mix(col,vec3(1.,.928,.677),(1.-step(.046,sun))*(1.-dark));
 float stars=max(dark,dusk*smoothstep(.57,.84,h)*.53);
 vec2 coord=a*vec2(1800.,286.);
 float star=hash(floor(coord));
 col+=vec3(.91,.829,.651)*stars*step(.9981,star)*smoothstep(.18,.42,h);
 col+=dark*vec3(.19,.225,.49)*exp(-moon*10.);
 col=mix(col,vec3(1.,.957,.844),dark*(1.-step(.032,moon)));
 // Narrow broken ribbons and two decks of sunlit cumulus.
 vec2 q=vec2(a.x*6.283185+time*.003,a.y);
 float ribbon=noise(vec2(12.*sin(q.x),floor(q.y*114.)))*.68+noise(vec2(34.*cos(q.x),q.y*42.))*.32;
 vec3 stroke=palette(vec3(.989,.976,.936),vec3(1.,.731,.556),vec3(.417,.452,.701));
 col=mix(col,stroke,step(.768,ribbon)*.54*smoothstep(.18,.37,h)*(1.-smoothstep(.625,.86,h)));
 col=bank(col,a,15.,.264,.99,4.27);
 col=bank(col,a,10.,.449,1.04,7.23);
 col=bank(col,a,8.,.755,.94,2.77);
 if(overcast>.001){
   float mass=noise(ray.xz*4.8+vec2(time*.013,ray.y*2.7))*.55+noise(ray.xz*9.5+time*.02)*.3+noise(ray.xz*21.-time*.01)*.15;
   vec3 storm=palette(vec3(.58,.65,.76),vec3(.645,.536,.65),vec3(.187,.219,.419));
   storm*=.75+.067*floor(mass*7.);
   col=mix(col,mix(horizon*.85,storm,smoothstep(.0,.42,h)),overcast*.74);
 }
 gl_FragColor=vec4(pow(clamp(col,0.,1.),vec3(2.2)),.375);
 #include <colorspace_fragment>
}
`;

export class CitySky {
  uniforms = {
    sunDirection: { value: new Vector3() },
    night: { value: 0 },
    overcast: { value: 0 },
    dark: { value: 0 },
    dusk: { value: 0 },
    time: { value: 0 },
    detail: { value: 5 },
  };
  constructor(scene) {
    // Keep the lighting controller's shared uniform interface.
    for (const name of ['zenith', 'middle', 'horizon', 'cloudLight', 'cloudShade', 'sunColor'])
      this.uniforms[name] = { value: new Color() };
    this.landscape = landscape(scene);
    this.mesh = new Mesh(
      new Sphere(900, 32, 16),
      new ShaderMaterial({
        name: 'mira-procedural-sky',
        uniforms: this.uniforms,
        side: 1,
        depthWrite: false,
        toneMapped: false,
        vertexShader:
          'varying vec3 skyRay;void main(){skyRay=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
        fragmentShader: sky,
      }),
    );
    this.mesh.name = 'city-sky';
    this.mesh.frustumCulled = false;
    this.mesh.renderOrder = -1000;
    scene.add(this.mesh);
  }
  update(camera, time, quality, mode) {
    const u = this.uniforms;
    this.landscape(camera, mode, u.night.value);
    const now = performance.now(),
      k = this.last === undefined ? 1 : 1 - Math.exp(-(now - this.last) * 0.006);
    this.last = now;
    for (const [name, target] of [
      ['dusk', 'sunset'],
      ['dark', 'night'],
    ])
      u[name].value += (Number(mode === target) - u[name].value) * k;
    this.mesh.position.copy(camera.position);
    u.time.value = time;
    u.detail.value = quality === 'low' ? 3 : 5;
  }
}
