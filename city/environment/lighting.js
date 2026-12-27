const DESIGN = {
  day: { zenith:'#4489d2', middle:'#82b9ea', horizon:'#e8dad6', cloudLight:'#ffe0b6', cloudShade:'#c294a5',
    fog:'#d7dce4', sun:'#ffd292', ambientSky:'#e8f0ff', ambientGround:'#b48e79',
    sunDirection:[-.80,.48,-.41], sunPower:3.40, ambientPower:1.03, exposure:1.04 },
  sunset: { zenith:'#735398', middle:'#f59389', horizon:'#ffcf80', cloudLight:'#ffd9b5', cloudShade:'#bb91a8',
    fog:'#e4cfc5', sun:'#ffdbb9', ambientSky:'#dbdffa', ambientGround:'#c4afac',
    sunDirection:[-.72,.34,-.6], sunPower:3.85, ambientPower:1.57, exposure:1.19, night:.39 },
};

const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const blend = (v, w, t) => v + (w - v) * t;
const easing = t => t * t * (3 - 2 * t);
let previousLight;

export function pilotLight(THREE, preset, mode, position) {
  const local = DESIGN[mode];
  if (!local) return preset;
  const distance = Math.hypot(position.x + 113, position.z + 1076);
  if (distance >= 145) return preset;
  const weight = Math.round(easing(clamp((145 - distance) / 85, 0, 1)) * 100) / 100;
  if (previousLight?.preset === preset && previousLight.weight === weight) return previousLight.result;
  const result = { ...preset };
  for (const [key, value] of Object.entries(local)) {
    if (typeof value === 'string') result[key] = new THREE.Color(preset[key]).lerp(new THREE.Color(value), weight);
    else if (Array.isArray(value)) result[key] = value.map((v, i) => blend(preset[key][i], v, weight));
    else result[key] = blend(preset[key], value, weight);
  }
  result.pilotShadowRadius = Math.round(blend(95, 35, weight));
  previousLight = { preset, weight, result };
  return result;
}

export function avenueLight(T,preset,mode,point) {
  if(mode!=='day'&&mode!=='sunset') return preset;
  const west=-122+.083*(point.z+1090);
  const distance=Math.hypot(Math.max(0,Math.abs(point.x-west)-50),Math.max(0,-1112-point.z,point.z-82));
  if(distance>=130) return pilotLight(T,preset,mode,point);
  const pilotDistance=Math.hypot(point.x+113,point.z+1076);
  return pilotLight(T,preset,mode,{x:-113+Math.min(pilotDistance,38+distance*.88),z:-1076});
}

export const presets = {
      day: {
        label: `День`,
        zenith: `#3d86bc`,
        middle: `#77b6d4`,
        horizon: `#d1e1de`,
        cloudLight: `#fff4df`,
        cloudShade: `#8fa9bd`,
        fog: `#bfced0`,
        sun: `#fff0ce`,
        ambientSky: `#bfd9ed`,
        ambientGround: `#908779`,
        sunDirection: [-0.55, 0.73, -0.4],
        sunPower: 3.1,
        ambientPower: 1.15,
        exposure: 1.02,
        night: 0,
        fogNear: 190,
        fogFar: 410,
      },
      sunset: {
        label: `Закат`,
        zenith: `#3c396f`,
        middle: `#c67eaa`,
        horizon: `#f5bf88`,
        cloudLight: `#ffb493`,
        cloudShade: `#785b8e`,
        fog: `#bda1ad`,
        sun: `#ffdbbd`,
        ambientSky: `#969ec9`,
        ambientGround: `#94818c`,
        sunDirection: [-0.55, 0.16, -0.82],
        sunPower: 4.25,
        ambientPower: 1.4,
        exposure: 1.08,
        night: 0.55,
        fogNear: 170,
        fogFar: 390,
      },
      night: {
        label: `Ночь`,
        zenith: `#071027`,
        middle: `#294980`,
        horizon: `#26324e`,
        cloudLight: `#3a496b`,
        cloudShade: `#101c37`,
        fog: `#222d45`,
        sun: `#a9c1f3`,
        ambientSky: `#98b6f2`,
        ambientGround: `#69689c`,
        sunDirection: [0.35, 0.6, -0.72],
        sunPower: 0.83,
        ambientPower: 0.69,
        exposure: 1.05,
        night: 1,
        fogNear: 145,
        fogFar: 340,
      },
    };
