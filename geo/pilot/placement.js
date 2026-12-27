// Только подбор и подготовка. Ничего не добавляет в сцену.
const positive=x=>Number.isFinite(x)&&x>0
export function makePlanner(catalog, conflicts, {allowEstimated=false}={}){
 const blocked=new Set(conflicts),ids=new Set()
 const models=catalog.filter(m=>m.approved===true).map(m=>{
  if(typeof m.id!=='string'||!m.id||ids.has(m.id)||!Array.isArray(m.size)||m.size.length!==3||
     !m.size.every(positive)||!Number.isInteger(m.levels)||m.levels<1||
     typeof m.file!=='string'||!/^([\w-]+\/)*[\w.-]+\.gl(?:b|tf)$/i.test(m.file))
    throw Error('Ошибка каталога моделей '+m.id)
  ids.add(m.id)
  return m
 })
 return b=>{
  if(b.action!=='candidate'||b.core||b.protectedZone||b.original.length||b.flags.length||
     blocked.has(b.id)||!b.fit||b.status==='unknown'||b.type==='unknown'||b.historicCandidate)return null
  if(!allowEstimated&&[b.status,b.levelStatus].some(t=>!['source','manual','verified'].includes(t)))return null
  let best=null,score=Infinity
  for(const m of models){
   if(m.type!==b.type||m.levels!==b.levels||(b.modelId!=null&&m.id!==b.modelId))continue
   const [w,h,d]=m.size,[W,D]=b.fit
   if(w>W||d>D||w<.75*W||d<.75*D||Math.abs(h/b.height-1)>.15)continue
   const cost=2-w/W-d/D+Math.abs(h/b.height-1)
   if(cost<score||(cost===score&&m.id<best.id)){best=m;score=cost}
  }
  return best?{buildingId:b.id,modelId:best.id,file:best.file,position:[...b.pivot],rotationY:b.yaw,scale:1,requiresReview:true}:null
 }
}
