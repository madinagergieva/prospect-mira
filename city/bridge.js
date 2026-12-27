import { useCampusPaving } from './gau.js';
import { loadGranite } from './environment/pavement.js';
import { avenueLight } from './environment/lighting.js';
import {three} from './three.js';
import { installFacadePilot } from './historic-pair.js';
import { installAvenue, updateAvenueDetail, addVehicleCollision } from './scene.js';
export { avenueOwnsFacade } from './scene.js';

export const installMiraPilot = (sector, id) => installFacadePilot(three, sector, id);
export const installMiraAvenue = (sector, id, data) => installAvenue(three, sector, id, data);
export const updateMiraAvenue = (data, point) => updateAvenueDetail(data, point);
export const addAvenuePhysics = (world, shape) => addVehicleCollision(world, shape);
export const getMiraPilotLight = (preset, mode, point) => avenueLight(three, preset, mode, point);
export function fitMiraPilotShadow(shadow, view, radius) {
  const size = view.isOrthographicCamera ? 95 : radius ?? 95;
  if (shadow.right === size) return;
  shadow.left = shadow.bottom = -size;
  shadow.right = shadow.top = size;
  shadow.updateProjectionMatrix();
}

export async function loadMiraPavement(){
  const map=await loadGranite(three);
  useCampusPaving(three,map);
  return map;
}
