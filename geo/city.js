import {graphics} from './v1818/video.js'
import {CitySky} from '../city/environment/sky.js'
import {profiles} from './v1814/profiles.js'
import {landscape} from './land.js'
export async function start(renderer,scene,camera,sun,core,canvas,detail){
 let dirty=true,changedAt=performance.now()
 const land=await landscape(scene,core,()=>{dirty=true;changedAt=performance.now()}),geo=MiraGeo.coordinates(land.cfg),p=camera.position
 const route=land.route
 const sky=new CitySky(scene)
 sky.uniforms.sunDirection.value.set(-58,110,46).normalize()
 const mountain=scene.getObjectByName('Столовая гора · Мадыхох')
 const daylight=scene.children.find(x=>x.isHemisphereLight)
 let timeOfDay='day'
 function lighting(mode){
  timeOfDay=mode;land.lighting14(mode==="night")
  const dusk=mode==='sunset',dark=mode==='night'
  sun.color.set(dark?0xb4cbff:dusk?0xffba7f:0xfff0d0)
  sun.intensity=dark?.63:dusk?2.16:2.6
  if(daylight){daylight.color.set(dark?0x94ace0:dusk?0xe9dbf8:0xe1eff2);daylight.intensity=dark?.86:dusk?1.76:2}
  scene.fog.color.set(dark?0x435477:dusk?0xf0b799:0xcfe3f0)
  sky.uniforms.night.value=Number(dark);sky.uniforms.dark.value=Number(dark);sky.uniforms.dusk.value=Number(dusk)
  dirty=true
 }
 document.body.replaceChildren(canvas)
 if(mountain){
  const img=mountain.material.uniforms.art.value.image
  img?.addEventListener?.('load',()=>dirty=true,{once:true})
 }
 document.title='Прогулка · Алагирская, 24–28'
 document.head.insertAdjacentHTML('beforeend',`<style>body{margin:0;color:#173b40;font:14px Arial;overflow:hidden}#world{position:fixed!important;inset:0;width:100vw!important;height:100vh!important;display:block!important;opacity:1!important;filter:none!important;touch-action:none;image-rendering:pixelated;cursor:grab}#geo nav,#geo footer,#geo aside{position:fixed;background:#fffffff5;border-radius:12px;padding:8px;box-shadow:0 4px 20px #142b4020}#geo nav{top:16px;left:16px;display:flex;align-items:center;gap:4px;flex-wrap:wrap;max-width:95%}#geo button,#geo a{font:14px Arial;padding:9px;border-radius:7px;cursor:pointer;border:none;background:none;color:inherit;text-decoration:none}#geo a,#geo button:hover,#geo .active{background:#17665e;color:white}#geo b{margin:0 12px}#geo footer{bottom:24px;left:16px;font:12px/1.6 monospace;padding:10px}#geo aside{bottom:24px;right:16px;font-size:12px}#osm{position:fixed;bottom:0;right:0;color:#24434a;background:white;padding:2px 6px;font:11px Arial}</style>`)
 document.body.insertAdjacentHTML('beforeend',`<section id="geo"><nav><b>Владикавказ · 17.0</b></nav>
 <footer></footer><aside>P · поиск　 WASD · Shift　 Мышь · обзор　 F · полёт　 Q/E · высота　 1/2/3 · свет　 H · панели</aside></section>
 <a id="osm" href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors · ODbL　/　Geofabrik　/　Mapzen · USGS</a>
 <style>#geo{font:14px Arial;color:#173b40}#geo .walk{border:1px solid #17665e}#geo footer{min-width:260px}#geo button,#geo a{font-weight:500;padding:8px 5px;font-size:12px}#geo b{margin:0 6px}#geo nav{gap:2px}
 @media(max-width:980px){#geo aside{display:none}#geo nav{top:6px;left:6px}#geo button,#geo a{padding:5px;font-size:12px}}</style>`)
 document.head.insertAdjacentHTML('beforeend',`<style>
 #geo nav{right:16px;max-width:fit-content;padding:6px 9px;gap:3px;box-shadow:0 2px 12px #25394024}
 #geo nav b{font-size:13px}#geo nav a{background:#edf1ed;color:#2a554d}
 #geo nav button,#geo nav a{padding:7px 8px}#geo nav,#geo aside,#geo footer{background:#fffaf0f5}
 #geo footer{font:12px/1.5 Arial}#geo button:focus-visible{outline:2px solid #d88a29}
 @media(max-width:850px){#geo nav{max-height:85px;overflow:auto}#geo footer{font-size:10px}}
 </style>`)
 const ui=document.querySelector('#geo'),nav=ui.querySelector('nav'),foot=ui.querySelector('footer')
 const views=[['Патэ',-49.47,1.72,-492.8,3.003,.16],['Мост',-405,1.72,-288.33,-1.82,.015],['Алагирская',-925,1.72,171,1.16,.025],['Терек',-510,133,-625,2.7,-.39],['Кирова',461,41,-1259,0,-1.570796],['Переход',446.7,1.72,-1263.7,2.57,-.115],['Пути',447.4,3.8,-1231.5,.51,-.14],['Чкалова',-331,32,-1927,.35,-.73],['Жилые',2470,144,-668,-.32,-.59],['Дома',-2570,120,-1415,-.83,-.69],['Промзона',1630,210,-1670,.9,-.68],['Гугкаева',-2874,28,-2936,-.46,-.37],['Трамвай',-4080,7,-1779,-2.91,-.235],['Автобус',-980,5,-361,-2.523,-.247],['У фасада',-2874,1.72,-2963,-.93,.16],['Старт',-2874,1.72,-2973.5,-1.34,.1],['Вся карта',-1600,13500,-2400,0,-Math.PI/2]]
 let yaw,pitch,ground,keys={},drag,last=0,stamp=0,mode='',at=0,walked=0,note='',free=0,frames=0,velocity=1,manual=false
 let dist=[0];for(let i=1;i<route.length;i++)dist[i]=dist[i-1]+Math.hypot(route[i][0]-route[i-1][0],route[i][1]-route[i-1][1])
 const length=dist.at(-1)
 function clear(){mode='';walk.textContent='Прогулка';walk.classList.remove('active');note=''}
 function nearest(){
  for(let r=0;r<=55;r+=.5)for(let k=0;k<32;k++){
   let x=p.x+Math.cos(k*Math.PI/16)*r,z=p.z+Math.sin(k*Math.PI/16)*r
   if(!blocked(x,z)){p.x=x;p.z=z;return true}
  }
  return false
 }
 function go(i){
  closeSearch();closePilot();clear()
  const [label,x,y,z,a,b]=views[i];p.set(x,land.y(x,z)+y,z);yaw=a;pitch=b;ground=y<2
  camera.fov=ground?68:57;camera.updateProjectionMatrix();dirty=true
  setTheme(false)
  nav.querySelectorAll('button.view').forEach((el,j)=>el.classList.toggle('active',i===j))
 }
 views.forEach(([label],i)=>{let b=document.createElement('button');b.className="view";b.textContent=label;b.onclick=()=>go(i);nav.append(b)})
 const legend=document.createElement('div')
 legend.style.cssText='position:fixed;top:108px;right:14px;border-radius:12px;padding:13px;background:#fffffff5;font:12px/1.65 Arial;box-shadow:0 6px 26px #17384718;max-height:65vh;overflow:auto'
 legend.hidden=true;ui.append(legend)
 const shades=await fetch('./geo/arch/palette.json').then(r=>r.json())
 legend.innerHTML='<b>Сборка города</b>'+Object.values(shades).map(([label,c])=>'<div><i style="display:inline-block;width:10px;height:10px;margin-right:8px;background:'+c+'"></i>'+label+'</div>').join('')+'<hr>Включены оценки<br>Авторский центр без перекраски'
 const modeBtn=document.createElement('button');modeBtn.textContent='Цвет · B';modeBtn.onclick=()=>setTheme(legend.hidden)
 function setTheme(on){legend.hidden=!on;land.toggle(on);modeBtn.classList.toggle('active',on)}
 nav.append(modeBtn)
 nav.insertAdjacentHTML('beforeend','<a href="./architecture.html" target="_blank" rel="noopener">Атлас ↗</a>')
 const walk=document.createElement('button');walk.className='walk';nav.append(walk)
 walk.onclick=()=>{
  if(mode==='auto'){clear();return}
  go(0);mode='auto';at=0;walked=0;pitch=.025;yaw=-1.86;walk.textContent='Взять управление';walk.classList.add('active')
 }
 nav.insertAdjacentHTML('beforeend','<a href="./routes.html" target="_blank" rel="noopener">Маршруты</a><a href="./pathe.html">Проспект · 16 ↗</a>')
 const panel=document.createElement('div'),assembly=land.assembly,sites=assembly.sites
 panel.style.cssText='position:fixed;left:16px;top:108px;padding:16px;background:#fffffff5;border-radius:14px;box-shadow:0 6px 25px #1233;width:234px;font:13px/1.55 Arial'
 panel.innerHTML='<small style="letter-spacing:1.6px;color:#00776a">ДОМА　/　17.0</small><h3 style="margin:6px 0"></h3><div></div><strong style="display:block;margin:7px 0"></strong>'
 const readout=panel.querySelector('strong')
 ui.append(panel);panel.hidden=true
 let idx=0,enabled=true
 function button(label,fn,parent=panel){let b=document.createElement('button');b.textContent=label;b.onclick=fn;parent.append(b);return b}
 function closePilot(){panel.hidden=true;assembly.apply(-1,true)}
 function show(i){
  closeSearch();clear();idx=(i+sites.length)%sites.length;chooser.value=idx;panel.hidden=false;setTheme(false)
  const b=sites[idx],[x,,z]=b.pivot,[w,d]=b.fit,r=Math.max(40,w*1.14,d*1.7,b.height*2),a=b.yaw+.48
  yaw=Math.PI-a;pitch=-.51;ground=false
  p.set(x-Math.sin(a)*r,b.baseY+b.height/2+r*Math.tan(.51),z-Math.cos(a)*r)
  camera.fov=57;camera.updateProjectionMatrix()
  nav.querySelectorAll('.view').forEach(e=>e.classList.remove('active'))
  panel.querySelector('h3').textContent=b.address||b.name||b.osm
  const reasons={road:'дорога',sidewalk:'тротуар',path:'дорожка',slope:'рельеф',tram:'трамвай'}
  panel.querySelector('div').innerText=(idx+1)+' / '+sites.length+'　·　'+b.osm+'\n'+w+' × '+d+' м　·　'+b.levels+' эт.\nЦоколь '+(b.baseY-b.bottomY).toFixed(2)+' м\n'+(b.hits.length?'Сохранено • '+b.hits.map(t=>reasons[t[0]]||t[0]).join(', '):'Фасад ориентирован по карте')
  assembly.apply(idx,enabled);readout.textContent=enabled?land.info().state:'Исходный объём'
 }
 button('170 GLB',()=>{enabled=true;swap.textContent='До';show(idx)},nav).className='active'
 button('←',()=>show(idx-1));button('→',()=>show(idx+1))
 const swap=button('До',()=>{enabled=!enabled;swap.textContent=enabled?'До':'После';assembly.apply(idx,enabled)})
 button('Исправленные',()=>show(sites.findIndex(b=>b.id==='building_osm_way_120406842')));button('×',closePilot)
 const chooser=document.createElement('select');chooser.style.cssText='width:100%;margin-top:10px;padding:6px;border:1px solid #d5e0dc;border-radius:6px;color:#173b40;background:white'
 sites.forEach((b,i)=>chooser.add(new Option((i+1)+' · '+(b.address||b.osm),i)))
 chooser.onchange=()=>{show(+chooser.value);chooser.blur()};panel.append(chooser)
 

 const tour=await fetch('./geo/v17/tour.json').then(r=>r.json())
 const finder=document.createElement('section')
 finder.id='finder'
 finder.hidden=true;ui.append(finder)
 finder.innerHTML='<header><b>Найти в городе</b><button aria-label="Закрыть">×</button></header><input aria-label="Поиск" placeholder="Например, Гугкаева 24" autocomplete="off"><section class="tabs"></section><div class="hits"></div>'
 document.head.insertAdjacentHTML('beforeend',`<style>
 #finder{position:fixed;top:118px;bottom:115px;left:16px;width:min(350px,92vw);max-height:540px;padding:14px;box-sizing:border-box;border-radius:13px;background:#fffaf0;box-shadow:0 6px 26px #142b403b;z-index:5}
 #finder:not([hidden]){display:flex;flex-direction:column}#finder header{display:flex;align-items:center;justify-content:space-between;font-size:16px}
 #finder header button{font-size:21px;padding:3px 8px}#finder input{width:100%;border:1px solid #c3cdc6;background:white;padding:11px 9px;border-radius:7px;box-sizing:border-box;font:14px Arial;margin:7px 0}
 #finder .tabs{display:flex;gap:4px;flex-wrap:wrap;margin-bottom:8px}#finder .tabs button{padding:7px}
 #finder .hits{overflow:auto;scrollbar-width:thin}#finder .hits button{display:block;text-align:left;width:100%;padding:10px 7px;border-radius:0;border-top:1px solid #173b401a;font:14px Arial}
 #finder .hits small{display:block;margin-top:3px;opacity:.76;line-height:1.35}
 #geo nav button.main{background:#17665e;color:white;font-weight:bold}
 @media(max-height:560px){#finder{top:80px;bottom:10px}}
 </style>`)
 const input=finder.querySelector('input'),hits=finder.querySelector('.hits'),tabs=finder.querySelector('.tabs')
 let records=[],filter='',loadingIndex=false
 const normalize=v=>v.toLowerCase().replaceAll('ё','е').replace(/№|[,.\/]/g,' ').replace(/\s+/g,' ').trim()
 function fly(x,z,h,a,b,title){
  closeSearch();closePilot();clear();finder.hidden=true;setTheme(false);ground=false
  if(window.cityStatus&&Math.hypot(p.x-x,p.z-z)>300){
   travel=true;launched=performance.now();document.documentElement.setAttribute('data-await','Загружаем квартал…')
  }
  const previousPin=document.getElementById('pin26');if(previousPin)previousPin.hidden=true
  keys={};p.set(x,land.y(x,z)+h,z);yaw=a;pitch=b;note=title;camera.fov=57;camera.updateProjectionMatrix();dirty=true
  nav.querySelectorAll('button.view').forEach(el=>el.classList.remove('active'))
 }
 const views15=[[-3809.03, 1.72, -2098.11, -3803.03, 6.45, -2080.11, 62], [-3784.13, 1.72, -2083.31, -3787.73, 3.23, -2072.11, 64], [-3783.03, 1.72, -2037.11, -3793.03, 2.1, -2043.11, 63], [-3761.03, 36, -2111.11, -3798.03, 6, -2066.11, 51]]
 let position15=-1
 function see15(i){
  panelState(false);closeSearch();area=0;selected=-1;position15=i
  view181(views15[i]);manualLook=true;currentSearch='Цоколаева, 12 · '+['Гаражи','Киоск','Подъезд','Двор'][i]+' · F4';sync18()
 }
 function focus14(id){
  if(id==='way/125481081'){see15(0);return true}
  const site=profiles[id]
  if(!site)return false
  area=0;view181(site.view);manualLook=true;currentSearch=site.label;sync18()
  return true
 }
 function look(row){
  if(focus14(row[2]))return
  // The unresolved number 26 retains its original anchor. No automatic remapping.
  if(version>=183&&row[0]?.includes('Алагирская')&&/(?:^| )(24|28)$/.test(row[0])){
   area=0
   if(row[0].endsWith('24')){jump(3);return}
   panelState(false);pose([-26,1.72,21.5,-25.5,9.45,8.2,74]);currentSearch=row[0];manualLook=true;sync18();return
  }
  const [addr,name,id,x,z,t,width,h,kind,source]=row
  let r=Math.max(9,Math.min(43,Math.max(h*.97,width*.73))),elev=Math.max(7,h*.72+4)
  inspect181([x+Math.sin(t)*r,z+Math.cos(t)*r,elev,-t,Math.atan2(h*.38-elev,r),''],addr||name||kind)
  if(version>=184&&addr?.includes('Алагирская')&&/(?:^| )26$/.test(addr)){area=0;currentSearch='№ 26 · проверка адреса';sync18();show26()}
 }
 function refresh(){
  hits.replaceChildren()
  const q=normalize(input.value)
  if(q&&!filter)for(const [id,b]of Object.entries(profiles)){
   if(q&&!(normalize(b.label).includes(q)||q===normalize(id)))continue
   add(b.label,(id==='way/125481081'||b.block16?'v18.16 · ':'v18.14 · ')+b.levels.join(' / ')+' эт. · сверка',()=>focus14(id))
  }
  function add(top,sub,fn){const b=button(top,fn,hits);const a=document.createElement('small');a.textContent=sub;b.append(a)}
  // Put an exact pilot address ahead of the generic block result. No edits to city records.
  if(!filter){
   let m=q.match(/^(?:ул(?:ица)?[. ]+)?(нальчикская|карла маркса|(?:проспект )?коста)(?: ул(?:ица)?[.]?)? (9|11|13|33|35|37|134)$/u)
   if(m){
    let idx={'нальчикская':{'9':16,'11':19,'13':20},'карла маркса':{'33':25,'35':26,'37':27},'коста':{'134':21}}[m[1].replace('проспект ','')]?.[m[2]]
    if(idx){add(['Нальчикская','Карла Маркса','Проспект Коста'][idx===21?2:m[1]==='карла маркса'?1:0]+', '+m[2],'Обзор участка · реконструкция',()=>jump(idx));hits.scrollTop=0;return}
   }
  }
  const exact=!filter&&version>=185&&q.match(/^(?:ул(?:ица)?[. ]+)?алагирская(?: ул(?:ица)?[.]?)? (24|26|28|28а|28a)$/u)
  if(exact){
   const num=exact[1].replace('a','а')
   if(num==='26')add('Алагирская, 26','Проверить точки A и B',()=>{area=0;show26()})
   else if(num==='28а')add('Алагирская, 28А','Вид со стороны проезда · реконструкция',()=>{
    area=0;panelState(false);pose([-34.75,1.72,1.53,-35.52,2.52,-22,61]);currentSearch='У № 28А · условно';manualLook=true;sync18()
   })
   else add('Алагирская, '+num,num==='24'?'Перед калиткой':'Три входа со стороны улицы',()=>{area=0;jump(num==='24'?3:4)})
   hits.scrollTop=0;return
  }
  if(!filter)sites181.forEach(({title,hint,source},i)=>{
   if(!q||q.split(' ').every(w=>normalize(title+' '+hint+' '+(source||'')).includes(w))){
    add(title,hint,()=>visit181(i))
    hits.lastElementChild.dataset.site=i
    if(i===area)hits.lastElementChild.classList.add('current')
   }
  })
  if(!q&&!filter){
   const line=document.createElement('h4');line.textContent='Ещё на карте';hits.append(line)
   tour.forEach(([label,x,h,z,a,b],i)=>add(label,i<4?'Здание на карте':i<8?'Советский двор':i<12?'Частный двор':i<16?'Современный двор':'Городская среда',()=>inspect181([x,z,h,a,b,''],label)))
  }else{
   if(!records.length){if(hits.firstChild)return;hits.textContent=loadingIndex?'Загружаю адреса…':'Список адресов недоступен';return}
   const parts=q.split(' ')
   const result=records.filter(([row,text])=>(!filter||row[8]===filter)&&parts.every(w=>text.includes(w)))
   if(!result.length){if(hits.firstChild)return;hits.textContent='Совпадений нет. Попробуйте фамилию или часть названия улицы.';return}
   const rank=([r,t])=>(q&&t.includes(q+' ')?10:0)+(/Школа №|Гимназия №/.test(r[1])?4:r[1]?1:0)
   result.sort((a,b)=>rank(b)-rank(a))
   for(const [r] of result.slice(0,60))if(filter||!profiles[r[2]]||!normalize(profiles[r[2]].label).includes(q))add(r[1]||r[0],(r[1]&&r[0]?r[0]+' · ':'')+r[8]+(r[9]==='по координатам, оценка'?' · приблизительно':''),()=>look(r))
  }
  hits.scrollTop=0
 }
 const tablist=[]
 for(const [label,k] of [['Обзор',''],['Учёба','образование'],['Здоровье','медицина'],['Магазины','торговля']]){
  const el=button(label,()=>{filter=k;input.value='';tablist.forEach(b=>b.classList.toggle('active',b===el));refresh()},tabs)
  tablist.push(el)
 }
 tablist[0].classList.add('active')
 function closeSearch(){input.blur();finder.hidden=true;ui.querySelector('#places')?.setAttribute('aria-expanded','false')}
 async function openSearch(){
  if(!finder.hidden){closeSearch();return}
  ui.hidden=false;document.querySelector('#osm').hidden=false;closePilot();keys={};finder.hidden=false
  places.setAttribute('aria-expanded','true');input.value='';filter='';tablist.forEach((b,j)=>b.classList.toggle('active',j===0));input.focus();refresh()
  if(records.length||loadingIndex)return
  loadingIndex=true
  try{
   const r=await fetch('./geo/v17/find.json')
   records=(await r.json()).map(row=>[row,normalize(row.slice(0,3).join(' ')+' '+row[8])+' '])
  }finally{loadingIndex=false;refresh()}
 }
 input.oninput=refresh
 input.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();hits.querySelector('button')?.click()}if(e.key==='Escape')closeSearch();e.stopPropagation()}
 finder.querySelector('header button').onclick=closeSearch
 const directory=button('Найти в городе',openSearch,nav)
 directory.className='main';nav.querySelector('b').after(directory)
 const quality=button('Детали · высокие',()=>{quality.textContent=land.areas.quality()?'Детали · высокие':'Детали · средние'},nav)

 nav.insertAdjacentHTML("beforeend",'<a href="./districts.html" target="_blank" rel="noopener">Альбом</a><a href="./register.html" target="_blank" rel="noopener">Библиотека</a>')
 canvas.onpointerdown=e=>{drag=[e.clientX,e.clientY];canvas.setPointerCapture(e.pointerId)}
 canvas.onpointermove=e=>{if(drag){yaw+=(e.clientX-drag[0])*.004;pitch=Math.max(-Math.PI/2,Math.min(1.55,pitch-(e.clientY-drag[1])*.004));drag=[e.clientX,e.clientY];dirty=true}}
 canvas.onpointerup=canvas.onpointercancel=()=>drag=null
 canvas.onwheel=e=>{camera.fov=Math.max(18,Math.min(90,camera.fov+Math.sign(e.deltaY)*4));camera.updateProjectionMatrix();dirty=true}
 window.onkeydown=e=>{
  if(e.target?.tagName==='INPUT')return
  if(e.code==='Escape'){closeSearch();closePilot();return}
  if(e.code==='KeyP'&&!e.repeat){openSearch();return}
  keys[e.code]=1;if(e.repeat)return
  if(/^Key[WASD]$/.test(e.code))clear()
  if(e.code==='KeyF'){
   clear()
   if(ground){ground=false;p.y=land.y(p.x,p.z)+85;pitch=-.46}
   else if(nearest()){ground=true;pitch=.02;p.y=land.y(p.x,p.z)+1.72}
   else note='Для спуска выберите свободное место'
  }
  if(e.code==='KeyM')go(views.length-1)
  if(e.code==='KeyB')setTheme(legend.hidden)
  if(e.code==='Home')go(15);if(e.code==='KeyR')go(0);if(e.code==='KeyG')go(11);if(e.code==='KeyT')go(12)
  if(['Digit1','Digit2','Digit3'].includes(e.code))lighting(['day','night','sunset'][Number(e.code.slice(-1))-1])
  if(e.code==='KeyH')ui.hidden=!ui.hidden
  dirty=true
 }
 window.onkeyup=e=>keys[e.code]=0;window.onblur=()=>keys={}
 renderer.setPixelRatio(.5);renderer.shadowMap.enabled=true;scene.background.set(0xcfe3f0);scene.fog.color.copy(scene.background)
 window.onresize=()=>{renderer.setSize(innerWidth,innerHeight,false);camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();dirty=true}
 window.onresize();

 let baseBias15=null
 const canvasLost=()=>{document.documentElement.setAttribute('data-await','Восстанавливаем графику…')}
 canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();canvasLost()})
 canvas.addEventListener('webglcontextrestored',()=>{
   boot=true;launched=changedAt=performance.now();shadowStamp='';dirty=true
   renderer.shadowMap.needsUpdate=true
 })
 const capture=location.search.includes('record')
 const phi=.4073397618113286, c18=Math.cos(phi),s18=Math.sin(phi)
 const world=(x,z)=>[-665.74+c18*x+s18*z,38.47-s18*x+c18*z]
 const poses=[[-41.5,1.72,21.6,-16.97,10.79,4.34,65],[17.7,1.72,-35,-1,7.6,-12.5,61],[23,87,-73,0,7,-9.6,42],[6.02,1.72,17.71,6.02,2.16,4.47,62]]
 const sites181=await fetch('./geo/v181/sites.json').then(r=>r.json())
 let currentSearch="",travel=false,area=0,selected=0, version=17, block=null
 function site(i,n=0){
  area=i
  pose(n)
 }
 function view181(args){
  const [x,h,z,tx,ty,tz,f]=args
  fly(x,z,h,Math.atan2(tx-x,z-tz),Math.atan2(ty-h+land.y(tx,tz)-land.y(x,z),Math.hypot(tx-x,tz-z)),'')
  ground=h<2;camera.fov=f;camera.updateProjectionMatrix();dirty=true
 }
 function pose(n){
  if(area>0&&typeof n==='number'&&n<3){
   view181(sites181[area].cams[n]);selected=n
   return
  }
  let [X,h,Z,tx,ty,tz,f]=Array.isArray(n)?n:poses[n]
  const [x,z]=world(X,Z)
  fly(x,z,h,Math.atan2(tx-X,Z-tz)-phi,Math.atan2(ty-h+land.y(...world(tx,tz))-land.y(x,z),Math.hypot(tx-X,tz-Z)),'')
  ground=h<2;camera.fov=f;camera.updateProjectionMatrix();selected=Array.isArray(n)?-1:n
  dirty=true
 }
 // Distinct render layers for pilot revisions. The source masks are restored synchronously before each switch.
 const env={scene,land,core,world,phi,sky,sun,daylight,mountain,renderer}
 // Load only the two compared revisions at startup. Older builds are on demand.
 const revisions=new Map(),loads=new Map()
 const sourceVersion=n=>n===17?18:n
 async function prepareRevision(n){
  const k=sourceVersion(n)
  if(revisions.has(k))return
  if(!loads.has(k))loads.set(k,import('./v'+k+'/block.js').then(m=>m.alagir(env))
    .then(layer=>{revisions.set(k,layer)}).finally(()=>loads.delete(k)))
  await loads.get(k)
 }
 await prepareRevision(1811)
 let isDay=false,isNight=false
 function switchTo(n){
  if(![17,18,183,184,185,186,187,188,189,1810,1811].includes(n))return
  if(!revisions.has(sourceVersion(n)))return
  if(block&&n>=185&&version>=185&&n!==version){
   const next=revisions.get(n)
   next.swing(block.isOpen())
   next.banner.visible=block.banner.visible
  }
  if(block)block.apply(false)
  version=n;block=revisions.get(sourceVersion(n))
  lighting(isNight?'night':isDay?'day':'sunset');block.apply(n!==17)
  land.ramp185(n>=185)
  canvas.style.backgroundColor=isNight&&n!==17?'#120c47':''
  if(isNight&&n!==17){
   sky.mesh.visible=true
   scene.background=null
   scene.fog.color.set(0x41395e)
   daylight.color.set(0x9ca9ed);daylight.groundColor.set(0x957ba9);daylight.intensity=.38
   sun.color.set(0xa4bfff)
  }
  if(n>=185)block.lights(isNight)
  
  if(isDay&&n!==17){
   sun.color.set(0xfffcf6);daylight.color.set(0xf1f7ff);daylight.groundColor.set(0xe5e3df)
   scene.fog.color.set(0xd6e5ed);scene.background=scene.fog.color.clone()
  }
  renderer.shadowMap.needsUpdate=true
  dirty=true
 }
 function day(value){isNight=value==='night';isDay=value===true;switchTo(version);sync18()}
 function cycleLight(){day(isNight?false:isDay?'night':true)}
 function latch(){
  if(area!==0||version<185)return
  let [x,z]=block.local(p.x,p.z)
  if(ground&&x>2.65&&x<4.38&&z>5.28&&z<7.3){note='Отойдите от калитки на шаг';dirty=true;return}
  note='';block.swing(!block.isOpen());renderer.shadowMap.needsUpdate=true;dirty=true;sync18()
 }

 const initial=Number(new URLSearchParams(location.search).get('site')??0)
 site(sites181[initial]?initial:0,initial===1?1:0);switchTo(1811)
 
 document.title='Проспект Мира · Владикавказ · v18.18'
 ui.id='area18'
 ui.innerHTML=`<header><button class="seal" id="places" aria-controls="finder" aria-expanded="false" aria-label="Выбрать место или найти адрес" title="По городу · P"><svg width="37" height="32" viewBox="0 0 37 32" fill="none" shape-rendering="crispEdges" aria-hidden="true"><path fill="#fcb681" d="M12 2h12v3h4v4h3v11H5V9h3V5h4z"/><path fill="#e58e7a" d="M5 11h26v9H5z"/><path fill="#ab95cb" d="M0 22v-7h4v-3h3v4h5v-3h4v-3h3V7h3v3h3v3h3v3h5v-2h4v8z"/><path fill="#695575" d="M0 26V15h4v2h5v-4h3v-3h2v3h3v4h4v-2h3v-3h3v4h5v3h5v7z"/><path fill="#f9be8f" d="M0 27h37v2H0zM9 31h19v1H9z"/></svg><div><small>ВЫБРАТЬ МЕСТО</small><span id="placeName"></span></div><svg class="down" width="15" height="10" viewBox="0 0 15 10" fill="none" aria-hidden="true"><path d="m2 2 5.5 5.5L13 2" stroke="currentColor" stroke-width="2"/></svg></button>
 <div class="variants" role="group" aria-label="Сборка"><button data-v="17" title="Сборка 17">v17</button><button data-v="18" title="Исходный город">v18.1</button><button data-v="183" title="Алагирская, 24–28">v18.3</button><button data-v="184" title="Проверка уличных фасадов">v18.4</button><button data-v="185" title="Проверка двора">v18.5</button><button data-v="186" title="Реконструкция двора">v18.6</button><button data-v="187" title="Весь квартал">v18.7</button><button data-v="188" title="Нальчикская и проспект Коста">v18.8</button><button data-v="189" title="Карла Маркса и двор Нальчикской">v18.9</button><button data-v="1810" title="Улица и магазин">v18.10</button><button data-v="1811" title="Карта достоверности · F2">v18.18</button></div></header>
 <div id="options184"><button id="key185" title="Открыть или закрыть калитку · K">Калитка</button><button id="number26" title="Сравнить привязки дома № 26 · N">№ 26 <b>?</b></button><button id="period184" title="Вывеска на панораме 2024 года · B" aria-pressed="false">Вывеска · 2024</button></div>
 <section id="help18" hidden><b>Прогулка по городу</b><button aria-label="Закрыть" id="close18">×</button>
 <dl><dt>G</dt><dd>Настройки графики и FPS</dd><dt>F4</dt><dd>Цоколаева, 12 · 4 вида</dd><dt>F8</dt><dd>Весь квартал · 8 видов</dd><dt>R · C</dt><dd>Нальчикская, 11 и 13</dd><dt>M · Y</dt><dd>Коста, 134 и вход</dd><dt>I · O</dt><dd>Квартал и Нальчикская</dd><dt>T</dt><dd>Двор Нальчикской · обзор, 13, 11</dd><dt>G</dt><dd>Карла Маркса · 33, 35, 37, магазин, двор</dd><dt>Z · X</dt><dd>План и юг</dd><dt>P</dt><dd>Места и поиск по адресу</dd><dt>Home</dt><dd>На Алагирскую</dd><dt>W A S D</dt><dd>Идти</dd><dt>Shift</dt><dd>Ускориться</dd><dt>Мышь</dt><dd>Зажать и осмотреться</dd><dt>Колесо</dt><dd>Приблизить или отдалить</dd><dt>F</dt><dd>Взлететь или спуститься</dd><dt>Q / E</dt><dd>Ниже / выше в полёте</dd><dt>1 · 2 · 3</dt><dd>Вернуть ракурс</dd><dt>4</dt><dd>К воротам № 24</dd><dt>K</dt><dd>Калитка слева</dd><dt>9 · 0</dt><dd>Корпус B вблизи и сверху</dd><dt>J · U</dt><dd>Дворовые двери № 28 и № 24</dd><dt>7 · 8</dt><dd>Ограда и стена</dd><dt>L</dt><dd>День, ночь, закат</dd><dt>V</dt><dd>Алагирская · 18.10 и 18.11</dd><dt>H</dt><dd>Скрыть или вернуть панели</dd></dl>
 <p>Границы дворов и фасады соседей показаны условно. Вид корпуса B и низкого объёма у № 28А условный. Точка адреса № 26 пока не подтверждена.</p><p>Нажмите 4, затем K. Удерживайте W, чтобы войти через левую калитку. Справа расположен спуск. Путь пешком показан условно. Клавиша 5 показывает № 28, 6 — встречную сторону. B включает вывеску 2024 года. N открывает схему № 26.</p>
 <a href="./audit.html" target="_blank" rel="noopener">Карта достоверности · F2 ↗</a>　　<a href="./compare18.html" target="_blank" rel="noopener">Графика · F3 ↗</a>　<a href="./compare15.html" target="_blank" rel="noopener">Цоколаева, 12 · v18.15 ↗</a>　<a href="./compare14.html" target="_blank" rel="noopener">11 домов · v18.14 ↗</a></section>
 <div id="below"><span id="height18" role="status"></span>
 <div class="vList" role="group" aria-label="Ракурс"><button data-p="0"><i>1</i><span id="first181">Улица</span></button><button data-p="3" title="К воротам дома № 24"><i>4</i>Ворота</button><button data-p="4" title="Перед тремя дверями"><i>5</i>№ 28</button><button data-p="8" title="Вероятный № 26. Облик условный"><i>9</i>Корпус B</button><button data-p="1"><i>2</i>Двор</button><button data-p="12" title="Квартал от Нальчикской"><i>I</i>Квартал</button><button data-p="2"><i>3</i>Сверху</button></div>
 <div class="pilotTools"><button id="light183" title="Сменить освещение · L" aria-label="Сменить освещение">Закат</button><button id="info18" title="Управление" aria-expanded="false" aria-controls="help18">?</button></div></div>`
 ui.append(finder)
 const places=ui.querySelector('#places'),placeName=ui.querySelector('#placeName')
 const help=ui.querySelector('#help18'),hint=ui.querySelector('#info18'),hText=ui.querySelector('#height18')
 const panelState=show=>{if(show)closeSearch();help.hidden=!show;hint.setAttribute('aria-expanded',String(show))}
 let manualLook=false
 hint.onclick=()=>panelState(help.hidden)
 ui.querySelector('#close18').onclick=()=>panelState(false)
 const sync18=()=>{
  placeName.textContent=currentSearch||sites181[area].title
  ui.querySelector('[data-p="3"]').hidden=area!==0
  ui.querySelector('[data-p="4"]').hidden=area!==0
  ui.querySelector('[data-p="8"]').hidden=area!==0
  ui.querySelector('#options184').hidden=area!==0||version<184||Math.hypot(p.x+665.74,p.z-38.47)>118
  ui.querySelector('#key185').hidden=version<185
  ui.querySelector('#key185').setAttribute('aria-pressed',String(!!block.isOpen?.()))
  ui.querySelector('#key185').textContent=block.isOpen?.()?'Закрыть · K':'Калитка · K'
  ui.querySelector('#period184').setAttribute('aria-pressed',String(!!block.banner?.visible))
  ui.querySelector('#period184').textContent=block.banner?.visible?'✓ Вывеска · 2024':'Вывеска · 2024' 
  ui.querySelector('#light183').textContent=isNight?'Ночь':isDay?'День':'Закат'
  ui.querySelector('#light183').setAttribute('aria-label',isNight?'Включить закат':isDay?'Включить ночь':'Включить дневной свет')
  ui.querySelector('#first181').textContent=area?'У дома':'Улица'
  for(let button of ui.querySelectorAll('[data-v]'))button.setAttribute('aria-pressed',String(+button.dataset.v===version))
  for(let button of ui.querySelectorAll('[data-p]'))button.setAttribute('aria-pressed',String(!manualLook&&+button.dataset.p===selected))
 }
 const rearViews=[[-34.82, 1.72, -12.49, -26.36, 3.54, -21.1, 70], [-44.32, 25.9, -41.41, -18.74, 2, -17.25, 56], [-26.11, 1.72, -14.74, -28.17, 2.54, -8.22, 72], [-2.63, 1.72, -15.66, -5.22, 2.36, -8.28, 71]]
 function jump(i){
  currentSearch="";manualLook=false;panelState(false)
  if(i===30||i===31){
   area=0;pose(i===30?[33.45,1.72,-73.049,28.429,3.485,-64.401,66]:[45.94,1.72,-26.96,55,2.4,-28.3,64]);selected=i
   currentSearch=i===30?'Нальчикская, 7 · магазин':'Со стороны ворот · двор'
  }else if(i>=25&&i<=29){
   area=0;pose([[59.869, 1.72, 12.572, 53.054, 3.485, 5.254, 66], [65.653, 1.72, -40.867, 57.468, 3.485, -35.122, 66], [54.419, 1.72, -73.442, 50.862, 3.485, -64.096, 66], [-36.5, 1.72, -37.4, -30.83, 3.78, -48, 66], [-21, 1.72, -38, -14, 3.32, -49, 66]][i-25]);selected=i
   currentSearch=['Карла Маркса, 33','Карла Маркса, 35','Карла Маркса, 37','Нальчикская, 13 · двор','Нальчикская, 11 · двор'][i-25]
  }
  else if(i>=19&&i<=24){
   area=0;pose([[-28.157, 1.72, -71.756, -21.767, 3.48, -64.064, 58], [-28.157, 1.72, -71.756, -34.8, 3.48, -64.28, 58], [-115, 1.72, 8, -99, 6, -14, 62], [-111.5, 1.72, -11.2, -99, 3.54, -11.2, 58], [-120, 1.72, -74, -100, 9, -45, 60], [-149, 43, -65, -90, 8, -17, 56]][i-19]);selected=i
   currentSearch=['Нальчикская, 11','Нальчикская, 13','Коста, 134 · с проспекта','Коста, 134 · вход','Коста, 134 · угол','Коста, 134 · сверху'][i-19]
  }
  else if(i>=12&&i<=18){
   area=0;pose([[-54, 45, -98, -24, 14, -38, 64], [-57, 1.72, -78, -25, 13, -63, 68], [-46, 1.72, -34, -13, 10, -49, 66], [-59, 1.72, 7, -58, 7, -44, 59], [16, 32, -14, 21, 6, -54, 61], [-22, 138, -26, -22, 0, -26.001, 49], [13, 106, 88, -22, 4, -25, 54]][i-12]);selected=i
   currentSearch=['Квартал · север','Нальчикская, 11 и 13','Северный двор','Вдоль универмага','Карла Маркса','Квартал · план','Квартал · юг'][i-12]
  }
  else if(i>=8&&i<12){
   area=0;pose(rearViews[i-8]);selected=i
   currentSearch=['Корпус B · гипотеза','Двор · реконструкция','Двор № 28','Двор № 24'][i-8]
  }
  else if(i===3&&version>=185){pose([3.62,1.72,15.92,3.62,1.72,4,58]);selected=3}
  else if(i===6||i===7){pose(i===6?[10.1,1.72,-15.86,3.14,2,-7,63]:[5.4,1.72,-16,4.35,1.8,-32,56]);selected=i}
  else if(i===4||i===5){
   const [x,z]=world(-27.155,17.332)
   fly(x,z,1.72,(i===4?-13.8:139.6)*Math.PI/180,Math.PI/18,'')
   camera.fov=64.928;camera.updateProjectionMatrix();ground=true;selected=i;dirty=true
  }else pose(i)
  sync18()
 }
 function visit181(i){area=i;jump(0)}
 places.onclick=()=>{panelState(false);openSearch()}
 function inspect181(args,label){
  fly(...args);currentSearch=label||'Поиск по городу';manualLook=true;sync18()
 }
 let compareRequest=0
 async function compare(n){
  const ticket=++compareRequest
  if(note.startsWith('Загружаю версию')){note='';dirty=true}
  if(n===version)return
  if(!revisions.has(sourceVersion(n))){
   note='Загружаю версию…';dirty=true
   try{await prepareRevision(n)}catch(err){
    if(ticket===compareRequest){note='Не удалось загрузить сборку. Попробуйте снова.';dirty=true}
    return
   }
   if(ticket!==compareRequest)return
   if(note.startsWith('Загружаю версию'))note=''
  }
  const was=version
  switchTo(n)
  // Never teleport the player when crossing from an empty gate to a solid wall.
  const hit=ground&&blocked(p.x,p.z)
  if(hit&&hit!==2){
   switchTo(was);note='Здесь препятствие в другой версии. Отойдите или нажмите 1'
  }else if(note.startsWith('Здесь препятствие'))note=''
  sync18()
 }
 ui.querySelector('#light183').onclick=()=>cycleLight()
 for(let b of ui.querySelectorAll('[data-p]'))b.onclick=()=>jump(+b.dataset.p)
 for(let b of ui.querySelectorAll('[data-v]'))b.onclick=()=>compare(+b.dataset.v)
 sync18()
 function manualView(){hidePin();if(!manualLook){manualLook=true;sync18()}}
 canvas.addEventListener('pointermove',()=>{if(drag)manualView()})
 canvas.addEventListener('wheel',manualView,{passive:true})
 canvas.addEventListener('pointerdown',()=>{panelState(false);closeSearch()})
 const pin=document.createElement('span')
 pin.id='pin26';pin.hidden=true;ui.append(pin)
 function hidePin(){pin.hidden=true}
 function banner184(){
  if(version<184||area!==0)return
  block.banner.visible=!block.banner.visible;renderer.shadowMap.needsUpdate=true;dirty=true;sync18()
 }
 ui.querySelector('#period184').onclick=banner184;ui.querySelector('#key185').onclick=latch
 function show26(){
  panelState(false);closeSearch();keys={}
  const modal=ui.querySelector('#verify26')
  if(!modal.open)modal.showModal()
 }
 const alert26=document.createElement('dialog');alert26.id='verify26'
 alert26.innerHTML=`<div class="top26"><b>Алагирская, 26</b><button aria-label="Закрыть схему">×</button></div>
<p>Вероятное место — B, отдельный корпус за № 28. В адресном справочнике у № 26 и № 24 разные кадастровые номера.</p>
<svg viewBox="0 0 655 424" xmlns="http://www.w3.org/2000/svg" aria-label="Схема четырёх исходных контуров и двух разных точек адреса 26" role="img">
<rect x="0" y="0" width="655" height="424" rx="14" fill="#211a29"/>
<path d="M12 360H642V410H12Z" fill="#493a4c"/>
<polygon points="124.95,239.56 127.49,354.53 207.55,352.97 204.98,238.07" fill="#705463" stroke="#ecdcca" stroke-width="1.25"/><polygon points="207.20,235.00 207.55,352.97 397.22,352.96 396.88,234.99" fill="#956748" stroke="#ecdcca" stroke-width="1.25"/><polygon points="397.07,234.99 397.40,352.96 587.03,352.93 586.89,264.58 586.69,234.96" fill="#705463" stroke="#ecdcca" stroke-width="1.25"/><polygon points="139.44,77.72 145.08,185.64 240.56,180.94 234.92,73.02" fill="#536e71" stroke="#ecdcca" stroke-width="1.25"/><path d="M302.21494278239146 294.01116427120803L206.094 128.6244" stroke-dasharray="7 5" stroke="#ffe2cf" stroke-width="2.2"/>
<circle cx="302.21494278239146" cy="294.01116427120803" r="16" stroke="#fdd79f" fill="#ffd29d"/><circle cx="206.094" cy="128.6244" r="16" fill="#9ad8cc"/>
<g font-family="Arial,sans-serif" font-weight="bold" font-size="17" text-anchor="middle" fill="#332736">
<text x="302.21494278239146" y="300.01116427120803">A</text><text x="206.094" y="134.6244">B</text></g>
<g fill="#fbe8d5" font-family="Arial,sans-serif" font-size="17">
<text x="284" y="119">Контур 332199865</text><text x="284" y="142">без номера в игре</text>
<text x="283" y="213" fill="#f8d49c">28,13 м</text>
<text x="164" y="298" text-anchor="middle">28</text><text x="485" y="298" text-anchor="middle">24</text>
<text x="327" y="392" text-anchor="middle" font-weight="bold" letter-spacing="3">АЛАГИРСКАЯ</text>
<text x="66" y="53" text-anchor="middle">10 м</text><text x="580" y="44">С</text></g>
<path d="M32 63v7h68v-7 M562 105l20 -46m2 17l-2 -17l-12 10" fill="none" stroke="#f8d49c" stroke-width="2.6"/>
</svg>
<p><strong>A</strong>　Исходная точка поиска OSM на линии улицы.<br><strong>B</strong>　Метка Яндекса внутри контура 332199865.</p>
<div class="cam26"><button data-walk="B">9 · К дому</button><button data-aim="A">А · к улице</button><button data-aim="B">B · за № 28</button></div>
<p>В схемах 2018 и 2020 годов есть запись «24/26». Номер на здании не подтверждён. Фасады B и № 28А реконструированы условно. Реестр адресов сохранён.</p><small>© OpenStreetMap contributors　·　© Яндекс</small>`
 ui.append(alert26)
 ui.querySelector('#number26').onclick=show26
 alert26.querySelector('button').onclick=()=>alert26.close()
 alert26.querySelector('[data-walk]').onclick=()=>{alert26.close();jump(8)}
 for(let el of alert26.querySelectorAll('[data-aim]'))el.onclick=()=>{
  alert26.close();area=0
  let a=el.dataset.aim==='A'
  const [x,z]=world(...(a?[-7.909567237883605, -0.14541701893999415]:[-22.045384833727653, -24.467202359923952]))
  fly(x,z,96,-phi,-Math.PI/2,'')
  camera.fov=52;camera.updateProjectionMatrix();ground=false;selected=-1;dirty=true
  pin.hidden=false;pin.textContent=a?'A':'B';pin.dataset.source=pin.textContent
  currentSearch=a?'№ 26 · точка OSM':'№ 26 · вероятное место';manualLook=true;sync18()
 }
 const auditId=new URLSearchParams(location.search).get('audit')
 const views16=[[-3790.03, 1.72, -1994.11, -3814.03, 4.35, -2016.11, 61], [-3717.78, 1.72, -2134.54, -3732.03, 6, -2108.11, 66], [-3838.03, 1.72, -2066.11, -3866.03, 5, -2070.11, 68], [-3828.03, 1.72, -2060.91, -3794.03, 3.8, -2078.11, 66], [-3733.03, 42, -2219.11, -3799.03, 8, -2152.11, 61], [-3911.03, 39, -2057.11, -3884.03, 8, -1986.11, 64], [-3674.03, 107, -1975.11, -3829.03, 3, -2087.11, 61], [-3777.63, 1.72, -2077.73, -3804.03, 3.54, -2070.31, 65]]
 let next16=0
 function show16(i){
  panelState(false);closeSearch();area=0;selected=-1
  next16=(i+1)%views16.length;view181(views16[i]);manualLook=true
  currentSearch='Цоколаева · '+['14А · рынок','8 · двор','14 и 14/1','Гаражи','10 и 10/1','16, 18 и 18/1','Весь квартал','Киоск и проезд'][i]+' · F8';sync18()
 }
 const video=graphics({scene,camera,renderer,sun,ui,canvas,land,invalidate(){dirty=true},manual(){clear();manualView()}})
 const onkeys=window.onkeydown
 window.onkeydown=e=>{
  if(e.target?.tagName!=='INPUT'&&e.code==='KeyG'&&!e.repeat&&!e.ctrlKey&&!e.metaKey&&!alert26.open){e.preventDefault();video.open();return}
  if(video.shown)return
  if(e.code==='F8'&&!e.repeat){
   e.preventDefault();show16(next16);return
  }
  if(e.code==='F4'&&!e.repeat&&!e.altKey){e.preventDefault();see15((position15+1)%4);return}
  if(e.code==='F3'&&!e.repeat){e.preventDefault();window.open('./compare18.html','_blank','noopener');return}
  if(e.code==='F2'&&!e.repeat){
   e.preventDefault()
   window.open('./audit.html'+(auditId?'?id='+encodeURIComponent(auditId):''),'_blank','noopener')
   return
  }
  if(alert26.open){if(e.code==='Escape')alert26.close();return}
  if(e.code==='Escape'){closeSearch();panelState(false);hidePin();return}
  if(e.code==='KeyP'&&!e.repeat){e.preventDefault();places.click();return}
  if(!finder.hidden)return
  if(e.code==='KeyH'&&!e.repeat){ui.hidden=!ui.hidden;document.querySelector('#osm').hidden=ui.hidden;return}
  const viewKey={KeyR:19,KeyC:20,KeyM:21,KeyY:22,KeyI:12,KeyO:13,KeyT:selected===14?28:selected===28?29:14,KeyG:(selected>=25&&selected<27?selected+1:selected===27?30:selected===30?31:25),KeyZ:17,KeyX:18,Digit9:8,Numpad9:8,Digit0:9,Numpad0:9,KeyJ:10,KeyU:11}[e.code]
  if(viewKey!==undefined&&!e.repeat){jump(viewKey);return}
  if(e.code==='KeyV'&&!e.repeat){compare(version===1811?1810:1811);return}
  if(e.code==='KeyK'&&!e.repeat){latch();return}
  if(e.code==='KeyB'&&!e.repeat){banner184();return}
  if(e.code==='KeyN'&&!e.repeat){show26();return}
  if(/^(Digit|Numpad)[5678]$/.test(e.code)&&!e.repeat){area=0;jump(+e.code.slice(-1)-1);return}
  if(e.code==='KeyL'&&!e.repeat){cycleLight();return}
  if(['Digit4','Numpad4'].includes(e.code)&&!e.repeat){area=0;jump(3);return}
  if(/^(Digit|Numpad)[1-3]$/.test(e.code)&&!e.repeat){jump(Number(e.code.slice(-1))-1);return}
  if(e.code==='Home'){visit181(0);return}
  if(!['KeyW','KeyS','KeyA','KeyD','KeyE','KeyQ','ShiftLeft','ShiftRight','KeyF'].includes(e.code))return
  if(!e.code.startsWith('Shift'))manualView()
  onkeys(e)
 }
 const showLevel=above=>{
  const label=note||(ground?'Пешком · 1,72 м':'Полёт · '+Math.round(above)+' м')
  if(hText.textContent!==label){hText.textContent=label;hText.classList.toggle('warn',note.startsWith('Здесь препятствие'))}
 }


 if(capture){
  window.qa={video,latch,clock:()=>timeOfDay,site,view181,banner184,show26,get block(){return block},switchTo,day,blocked,move,version:()=>version,core,camera,renderer,scene,land,sun,daylight,world,sky,mountain,pose,
   snap:()=>{renderer.render(scene,camera);return canvas.toDataURL('image/png')},
   ready:()=>({pending:core.active+core.queue.length,collision:land.collision(p.x,p.z)||Number(block.obstacle(p.x,p.z)),...window.cityStatus()})}
 }


 function blocked(x,z){return land.collision(x,z)||block.obstacle(x,z)}
 let shadowStamp=""
 let boot=true,launched=performance.now()
 function move(dx,dz){
  let n=Math.max(1,Math.ceil(Math.hypot(dx,dz)/.16))
  for(let i=0;i<n;i++){
   let x=p.x+dx/n,z=p.z+dz/n
   if(!blocked(x,z)){p.x=x;p.z=z}
   else if(!blocked(x,p.z))p.x=x
   else if(!blocked(p.x,z))p.z=z
  }
 }
 function advance(distance){
  while(distance>.00001&&at<route.length-1){
   const [x,z]=route[at+1],dx=x-p.x,dz=z-p.z,len=Math.hypot(dx,dz),step=Math.min(.15,distance,len)
   if(len<.00001){at++;continue}
   const xx=p.x+step*dx/len,zz=p.z+step*dz/len
   if(land.collision(xx,zz)){note='Проверка прохода';return}
   note='';p.x=xx;p.z=zz;walked+=step;distance-=step
   if(len-step<.00001)at++
  }
  if(at===route.length-1){clear();note='Алагирская · маршрут пройден'}
 }
 function draw(now){
  const dt=Math.min(.22,(now-last)/1000);last=now
  let above=p.y-land.y(p.x,p.z)
  const speed=dt*(keys.ShiftLeft||keys.ShiftRight?4:1)*(ground?2.3:Math.max(28,above*.78))
  let f=(keys.KeyW||0)-(keys.KeyS||0),d=(keys.KeyD||0)-(keys.KeyA||0),u=((keys.KeyE||0)-(keys.KeyQ||0))*speed
  if(video.shown){f=d=u=0}else{d+=video.axes[0];f+=video.axes[1]}
  if(!(f||d||u||drag||mode==='auto'))video.frame(now,false)
  const factor=speed/Math.max(1,Math.hypot(f,d));f*=factor;d*=factor
  const dx=Math.sin(yaw)*f+Math.cos(yaw)*d,dz=-Math.cos(yaw)*f+Math.sin(yaw)*d
  let needs=dirty||f||d||u||mode==='auto'
  if(mode==='auto'){
   advance(dt*(keys.ShiftLeft||keys.ShiftRight?11:2.5))
   const [x,z]=route[Math.min(at+17,route.length-1)],a=Math.atan2(x-p.x,p.z-z)-yaw
   if(!drag)yaw+=Math.atan2(Math.sin(a),Math.cos(a))*(1-Math.exp(-dt*3))
  }else if(ground){if(f||d)move(dx,dz)}
  else{p.x=Math.min(4398,Math.max(-7598,p.x+dx));p.z=Math.min(3598,Math.max(-8398,p.z+dz))}
  const base=land.y(p.x,p.z)
  p.y=ground?base+1.72:Math.max(base+1.72,Math.min(14000,p.y+u));above=p.y-base
  if(needs){
   dirty=false;land.update(p,above,yaw,pitch)
   camera.rotation.set(pitch,-yaw,0,'YXZ')
   camera.near=above>500?5:.18;camera.far=above>500?25000:Math.max(1250,above*22);camera.updateProjectionMatrix()
   detail(core.data,p);sun.position.set(p.x-58,base+110,p.z+46);sun.target.position.set(p.x,base,p.z)
   scene.fog.near=above>720?14000:95+above*2;scene.fog.far=above>720?26000:370+above*13
   sky.update(camera,0,'medium',timeOfDay)
   if(mountain){
    mountain.position.set(p.x,p.y,p.z)
    mountain.material.uniforms.dusk.value=Number(timeOfDay==='sunset')
    mountain.material.uniforms.night.value=Number(timeOfDay==='night')
   }
   const close15=Math.hypot(p.x+3799.03,p.z+2049.11)<201
   if(close15){baseBias15??=[sun.shadow.normalBias,sun.shadow.bias];sun.shadow.normalBias=.32;sun.shadow.bias=-.00136}else if(baseBias15){[sun.shadow.normalBias,sun.shadow.bias]=baseBias15;baseBias15=null}
   sun.castShadow=renderer.shadowMap.enabled&&above<135;block.frame(yaw,pitch,above,p)
   if(isNight&&version!==17){
    sun.intensity=.31
    sun.position.copy(sun.target.position);sun.position.x-=28;sun.position.z+=12;sun.position.y+=62
   }
   if(isDay&&version!==17){
    sun.color.set(0xfffcf6);sun.intensity=2.42
    sun.position.copy(sun.target.position);sun.position.x+=18;sun.position.z+=45;sun.position.y+=78
   }
   showLevel(above)
   let status=land.info()
   let pending=!status.error&&(status.loading||status.loading17||status.loadingProps||core.active||core.queue.length||status.tiles<status.requested)
   if((boot||travel)&&!status.error&&(pending||now-changedAt<180)&&now-launched<90000){dirty=true}
   else{
    const cache=version!==17 && above<135
    const key=[version,isDay,isNight,changedAt,Math.floor(p.x/3),Math.floor(p.z/3),Math.floor(above/5),status.walls181,status.triangles17,status.trees,status.cars].join('/')
    renderer.shadowMap.autoUpdate=!cache
    if(shadowStamp!==key||!cache)renderer.shadowMap.needsUpdate=true
    shadowStamp=key
    if(!capture){renderer.render(scene,camera);video.frame(performance.now(),!!(f||d||u||drag||mode==='auto'))}
    if(status.error)note='Ошибка карты · '+status.error+' · повторите загрузку';if(boot||travel){boot=false;travel=false;document.documentElement.removeAttribute('data-await')}
   }
   frames++
  }
  requestAnimationFrame(draw)
 }
 // Resolve the stable ID inside the local dataset. Never use URL coordinates.
 if(auditId){
  try{
   const records=Object.hasOwn(profiles,auditId)?[[auditId]]:await fetch('./geo/v17/assignments.json').then(r=>r.json())
   const match=records.find(r=>r[0]===auditId)
   if(match){
    const [id,addr,name,,,,h,,,,x,z]=match
    const aliases={'way/181089543':'Нальчикская, 11 и 13','way/332199865':'Алагирская, 26 · вариант B','way/262672201':'Алагирская, 26 · вариант A'}
    const height=Math.min(145,Math.max(44,h*1.28+11))
    const viewsById={'way/181089543':14,'way/181089333':3,'way/262672202':4,'way/332199865':8,'way/181089415':21,'way/262672204':25,'way/332193338':27,'way/332238116':26}
    const view16=new URLSearchParams(location.search).get('blockview')
    if(id==='way/125481081'&&view16&&/^[0-7]$/.test(view16)){show16(+view16)}
    else if(focus14(id)){}else if(Object.hasOwn(viewsById,id)){
     jump(viewsById[id]);currentSearch=aliases[id]||addr||name||id;sync18()
     }else {
     const [fx,fz,fh]=({'way/164931589':[-1513,-1326,52],'way/1078728242':[-2044,-3609,112]})[id]||[x,z,height]
     inspect181([fx,fz+fh*.39,fh,0,-1.20,''],aliases[id]||addr||name||id)
    }
   }else note='Контур не найден'
  }catch{note='Не удалось загрузить список зданий'}
 }
 window.cityStatus=()=>({...land.info(),position:p.toArray(),at,walked,ground,note,frames,mode})
 window.testWalk=distance=>{if(mode==='auto'){advance(distance);p.y=land.y(p.x,p.z)+1.72;dirty=true}return window.cityStatus()}
 requestAnimationFrame(draw)
}
