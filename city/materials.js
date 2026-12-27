import {glassEnvironment} from './pilot.js';
export function createMaterials(T) {
  return {
    stone:new T.MeshStandardMaterial({vertexColors:true,roughness:.80}),
    metal:new T.MeshStandardMaterial({vertexColors:true,roughness:.46,metalness:.28}),
    sign:new T.MeshStandardMaterial({vertexColors:true,roughness:.52,metalness:.10}),
    glass:new T.MeshStandardMaterial({vertexColors:true,roughness:.32,metalness:.56,envMap:glassEnvironment(T),envMapIntensity:1.17}),
  };
}

export function pilotMaterials(THREE) {
  return {
    stone:new THREE.MeshStandardMaterial({vertexColors:true,roughness:.79}),
    metal:new THREE.MeshStandardMaterial({vertexColors:true,roughness:.40,metalness:.40}),
    sign:new THREE.MeshStandardMaterial({vertexColors:true,roughness:.46,metalness:.11}),
    glass:new THREE.MeshStandardMaterial({vertexColors:true,roughness:.27,metalness:.62,envMap:glassEnvironment(THREE),envMapIntensity:1.26}),
  };
}
