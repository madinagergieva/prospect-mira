// Static spatial packs. Tile rows are shared by the district, greenery and pilot.
const keys=new Set(["-1_-1", "-1_-2", "-1_-3", "-1_-4", "-1_0", "-1_1", "-1_2", "-2_-1", "-2_-2", "-2_-3", "-2_-4", "-2_0", "-2_1", "-2_2", "-3_-1", "-3_-2", "-3_-3", "-3_-4", "-3_0", "-3_1", "-4_-1", "-4_-2", "-4_-3", "-4_0", "-4_1", "0_-1", "0_-2", "0_-3", "0_-4", "0_0", "0_1", "0_2", "1_-1", "1_-2", "1_-3", "1_-4", "1_0", "1_1", "1_2", "2_-1", "2_-2", "2_-3", "2_-4", "2_0"])
const cache=new Map()
let legacy
async function fallback(){
 if(!legacy)legacy=Promise.all(['v17/faces','v17/objects','fleet/places'].map(async name=>{
  const r=await fetch('./geo/'+name+'.json');if(!r.ok)throw Error(name);return r.json()
 })).catch(e=>{legacy=null;throw e})
 return legacy
}
async function load(id){
 if(!keys.has(id))return {}
 if(window.DecompressionStream){
  for(let n=0;n<2;n++)try{
   const r=await fetch('./geo/v1817/'+id+'.bin',{cache:n?'reload':'default'})
   if(!r.ok)throw Error(id+' '+r.status)
   return await new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).json()
  }catch(err){if(n)console.warn('Резервная карта',err)}
 }
 const maps=await fallback()
 return new Proxy({},{get:(_,key)=>typeof key==='string'&&key.includes('_')?maps.map(m=>m[key]||[]):undefined})
}
export async function sector(key){
 const [x,z]=key.split('_').map(Number),id=Math.floor((x+2)/5)+'_'+Math.floor((z+3)/5)
 let job=cache.get(id)
 if(!job)job=load(id).catch(e=>{cache.delete(id);throw e})
 cache.delete(id);cache.set(id,job)
 if(cache.size>6)cache.delete(cache.keys().next().value)
 return (await job)[key]||[[],[],[]]
}
