import { Facade, frame, aperture } from './pilot.js';
import { awning, balcony, base, courses, doors, glazed, iron, pediment, pilaster, plinth, pocket, portal, roof } from './relief.js';
import { oval, placeSign } from './signs.js';

const includes = (list,index) => list==='all'||!!list?.includes(index);
const fractions = (n,pad=.5) => Array.from({length:n},(_,i)=>(i+pad)/n);

function ribbon(f,s,levels) {
  const count=levels.length-1, space=f.w/s.bays, curtain=s.style==='curtain';
  const limit=f.w*(s.fullBands?.858:1);
  for(let i=1;i<count;i++) {
    const bottom=levels[i]+(curtain?.22:.56), top=levels[i+1]-(curtain?.27:.45);
    f.block(limit/2,levels[i],limit,bottom-levels[i],.14,s.wall,.18);
    f.block(limit/2,bottom,limit,top-bottom,.071,'#668298',.018,0,'glass');
    f.block(limit/2,top,limit,levels[i+1]-top,.14,s.wall,.18);
    f.block(limit/2,top-.05,limit,.10,.245,s.trim,.115);
    f.block(limit/2,bottom-.04,limit,.078,.164,s.trim,.111);
    for(let x=.12;x<limit;x+=space/2.5) f.block(x,bottom,.048,top-bottom,.089,'#595854',.092);
  }
  f.block(limit/2,levels[1]-.11,limit,.14,.12,s.trim,.24);
  if(limit<f.w) {
    f.panel(limit,f.w,0,s.h,s.trim,[]);
    f.block(limit-.03,levels[1],.18,s.h-levels[1],.18,s.trim,.23);
  }
}

function tallGlazedBays(f,s,levels) {
  const ground=levels[1], bays=fractions(3).map((t,i)=>({
    u:f.w*t,y:i===1?.18:.57,w:f.w*(i===1?.15:.255),h:s.h-(i===1?.18:.57)-1.45,arch:0,
  }));
  f.panel(0,f.w,0,s.h,s.wall,bays.map(o=>pocket(f,o)));
  for(const [i,o] of bays.entries()) {
    glazed(f,o,{frame:'#546d66',trim:s.trim,light:'#536f80',plain:true});
    for(const delta of [-.25,.25]) f.block(o.u+o.w*delta,o.y,.08,o.h,.072,'#8ba69e',.274);
    f.block(o.u,ground+.22,o.w,.13,.115,s.trim,.259);
    f.block(o.u,ground+.02,o.w,.18,.113,'#5d7e7b',.26);
    if(i===1) doors(f,{u:o.u,w:Math.min(1.7,o.w*.8),y:.17,h:2.57},s.trim);
    f.profile(oval(o.u,s.h-.69,.37,.31),.25,.11,s.trim,[oval(o.u,s.h-.69,.25,.19)],.008);
  }
}

function clock(f,u,y,r,trim) {
  f.profile(oval(u,y,r,r),.27,.125,trim,[],.019);
  f.profile(oval(u,y,r*.83,r*.83),.41,.016,'#e8dcc5');
  for(let i=0;i<12;i++) {
    const angle=i*Math.PI/6,x=u+Math.sin(angle)*r*.69,h=y+Math.cos(angle)*r*.69;
    f.block(x,h-.026,.025,.052,.022,iron,.43);
  }
  f.bar([u,y,.46],[u-.36*r,y+.36*r,.46],.038,iron,5);
  f.bar([u,y,.46],[u+.056*r,y+.66*r,.46],.028,iron,5);
}

function porticos(f,s) {
  for(const u of [f.w*.121,f.w*.882]) {
    const width=f.w*.217;
    f.block(u,.015,width+.69,.21,2.1,s.trim,.17,.011);
    f.block(u,.21,width+.40,.23,1.9,s.trim,.17,.011);
    for(const offset of [-.4,-.14,.14,.4]) {
      const x=u+width*offset;
      f.bar([x,.45,1.36],[x,s.h-1.42,1.36],.94,s.trim,12);
      f.block(x,.45,1.19,.25,1.19,s.trim,.80,.018);
      f.block(x,s.h-1.56,1.22,.31,1.22,s.trim,.79,.023);
    }
    f.band(u-width/2,u+width/2,s.h-1.37,[[.28,1.93,s.trim],[.60,1.81,s.wall],[.32,2.10,s.trim]]);
  }
  f.block(f.w*.50,s.h,f.w*.53,1.02,.52,s.wall,.12);
  for(const x of [f.w*.46,f.w*.54]) {
    f.block(x,s.h+1.02,.047,1.8,.047,iron,.36,0,'metal');
    for(const [i,c] of ['#dedbd0','#ae5047','#ccae56'].entries()) f.block(x+.36,s.h+2.17+i*.157,.71,.157,.068,c,.363);
  }
  for(const fraction of [.45,.5,.55]) {
    const x=f.w*fraction;
    balcony(f,x,11.85,Math.min(f.w*.033,2.45),s.trim,.58);
    f.block(x,.21,2.52,3.11,.24,s.trim,.19);
    f.block(x,.25,1.96,2.85,.075,'#9b7147',.442,.018);
    for(const delta of [-.47,.47]) {
      f.block(x+delta,.35,.77,2.64,.075,'#755434',.485,.009);
      f.block(x+delta,1.84,.48,.95,.031,'#545753',.558);
    }
    pediment(f,x,3.42,2.41,.63,s.trim,s.trim,'triangle');
  }
}

function facadeScreen(f,openings,s,ground) {
  const lo=f.w*.415, hi=f.w*.966;
  f.block((lo+hi)/2,ground+.11,hi-lo,s.h-ground-.64,.094,'#454648',.224);
  const links=Array.from({length:6},(_,i)=>ground+.28+i*.38);
  for(const [row,y] of links.entries()) {
    for(let u=lo+.25;u<hi-.2;u+=.46) {
      const x=u+(row%2?.13:0), radius=.13;
      f.bar([x-radius,y,.37],[x,y+.16,.37],.026,s.trim,5);
      f.bar([x,y+.16,.37],[x+radius,y,.37],.026,s.trim,5);
      f.bar([x+radius,y,.37],[x,y-.16,.37],.026,s.trim,5);
      f.bar([x,y-.16,.37],[x-radius,y,.37],.026,s.trim,5);
    }
  }
  for(const u of [.035,f.w*.41,f.w*.967]) f.block(u,.16,.22,s.h-.32,.38,s.trim,.22);
  for(const o of openings.filter(w=>w.y<ground&&!w.portal)) {
    f.block(o.u,o.y-.16,o.w+.13,.158,.22,'#697986',.215);
  }
}

function turret(f,s,size=1.6) {
  const u=f.w*s.turretAt, y=s.h*.47;
  const color=s.turret==='green'?s.wall:new f.T.Color(s.wall).multiplyScalar(.92);
  const radius=Math.min(Math.max(f.w*.069,1.04),size);
  // A cutaway at the back joins the cylindrical oriel to its masonry frontage.
  const geo=new f.T.CylinderGeometry(radius,radius,s.h-y,16).translate(u,(s.h+y)/2,.23);
  f.add(geo,color);
  for(const [at,r,color] of [[y,radius+.13,s.trim],[s.h-.31,radius+.12,s.trim],[s.h-.11,radius+.23,s.trim]]) {
    f.add(new f.T.CylinderGeometry(r,r,.12,16).translate(u,at,.23),color);
  }
  const capH=s.turret==='green'?1.43:1.75;
  f.add(new f.T.CylinderGeometry(radius*.42,radius+.18,capH,16).translate(u,s.h+.1+capH/2,.23),s.turret==='green'?'#53736f':roof);
  f.add(new f.T.CylinderGeometry(radius*.42,radius*.46,.18,12).translate(u,s.h+capH+.18,.23),s.trim);
  f.add(new f.T.CylinderGeometry(.047,radius*.43,.46,12).translate(u,s.h+capH+.45,.23),roof);
  for(const angle of [-.71,0,.71]) {
    const z=.23+radius*Math.cos(angle)+.035, x=u+radius*Math.sin(angle);
    const glass=new f.T.BoxGeometry(radius*.36,1.91,.068).rotateY(angle).translate(x,y+1.4,z);
    const outline=new f.T.BoxGeometry(radius*.44,2.06,.075).rotateY(angle).translate(x,y+1.4,z-.04);
    f.add(outline,s.trim); f.add(glass,'#526675','glass');
  }
  if(s.endBalcony) balcony(f,u,y-.025,radius*1.94,s.trim,radius+.24,true);
}

function addHistoricFeatures(f,s,levels,centres,openings,side) {
  const w=f.w, ground=levels[1], upper=levels[2]??s.h,single=levels.length===2, spaced=w/centres.length;
  const baseColor=s.base??base;
  plinth(f,openings,.43,baseColor);
  if(s.rustication||s.rusticBase||s.brick||s.brickBase) {
    courses(f,openings,.48,ground-.17,s.ground,s.brick||s.brickBase);
  }
  if(s.bands) courses(f,openings,.61,ground-.17,s.trim,false,true);
  if(s.brick&&!single&&s.style!=='screen') {
    courses(f,openings,ground+.20,s.h-.60,s.wall,true);
  }
  if(!single) {
    f.band(0,w,ground-.10,[[.13,.14,s.trim],[.07,.23,s.trim]]);
    for(let i=2;i<levels.length-1;i++) f.block(w/2,levels[i]-.10,w,.11,.115,s.trim,.21);
  }
  if(s.pilasters&&!s.style) {
    for(let i=0;i<=centres.length;i++) {
      const u=Math.max(.15,Math.min(w-.15,w*i/centres.length));
      pilaster(f,u,ground+.18,upper-ground-.34,i===0||i===centres.length?.29:.15,s.trim);
    }
  }
  if(!s.roofSlope&&s.cornice==='dentils') f.cornice(0,w,s.h-.48,s.trim);
  else if(!s.roofSlope) f.band(0,w,s.h-.31,[[.094,.16,s.trim],[.12,.28,s.trim],[.091,.337,roof]]);
  if(side) return;
  const railY=ground+.22;
  for(const index of s.balconies??[]) if(centres[index]) {
    balcony(f,centres[index],railY,Math.min(3.55,spaced*.92),s.trim,.75,s.roundCorner);
  }
  if(s.balconySpan) {
    const [a,b]=s.balconySpan;
    balcony(f,(centres[a]+centres[b])/2,railY,((b-a)+.9)*spaced,s.trim,.87);
  }
  if(s.columnBalcony) {
    balcony(f,w*.16,railY,w*.25,s.trim,1.45,true);
    for(const t of [.065,.253]) pilaster(f,w*t,.30,railY-.47,.40,s.trim,'column');
  }
  if(s.endBalcony&&!s.turret) balcony(f,w*(s.cornerAt??.856),railY,Math.min(4.05,spaced*1.33),s.trim,1.12,true);
  if(s.bayWindows||s.roundCorner) {
    const x=w*(s.cornerAt??.74), bw=Math.min(2.5,spaced*.92);
    for(let j=1;j<levels.length-1;j++) {
      const y=levels[j]+.31, h=(levels[j+1]-levels[j])*.67;
      f.block(x,y,bw,.20,1.03,s.trim,.22,.031);
      f.block(x,y+.22,bw*.89,h,.59,s.trim,.313,.039);
      f.block(x,y+.32,bw*.753,h-.18,.04,'#536672',.902,0,'glass');
      f.block(x,y+.31,.064,h-.18,.08,s.trim,.93);
      if(!s.bayWindows) balcony(f,x,y,bw,s.trim,.94,true);
    }
  }
  for(const mark of s.gables??[]) pediment(f,w*mark,s.h-.015,Math.min(w*.28,spaced*1.25),s.crest?1.64:1.08,s.wall,s.trim);
  for(const mark of s.pediments??[]) pediment(f,w*mark,s.h-.045,Math.min(w*.28,spaced*1.65),1.10,s.wall,s.trim,'triangle');
  if(s.crest) {
    f.profile([[w*.5-.26,s.h+.40],[w*.5+.26,s.h+.40],[w*.5+.25,s.h+.11],[w*.5,s.h-.035],[w*.5-.25,s.h+.11]],.405,.056,s.trim,[],.01);
  }
  if(s.attic&&!s.style) f.block(w*.51,s.h-.13,w*.52,.62,.56,s.wall,-.265,.04);
  if(s.roundels) {
    for(const u of centres.filter((_,i)=>i%2===0)) {
      f.profile(oval(u,s.h-.56,.191,.167),.226,.099,s.jewel??s.trim,[],.009);
      f.profile(oval(u,s.h-.56,.10,.087),.329,.015,s.wall);
    }
  }
  if(s.jewel) {
    for(const u of centres) {
      f.profile(oval(u,ground+.25,.22,.20),.302,.086,s.jewel,[],.013);
      f.block(u,ground+.20,.39,.09,.09,s.trim,.29,.01);
    }
  }
  if(s.busts) {
    for(const u of [w*.134,w*.88]) {
      f.profile(aperture(u,.81,.62,1.59,.31),.222,.066,s.trim,[aperture(u,.889,.49,1.44,.24)],.013);
      f.add(new f.T.CylinderGeometry(.105,.18,.30,9).translate(u,1.24,.311),s.trim);
      f.add(new f.T.CylinderGeometry(.086,.113,.18,9).translate(u,1.48,.319),s.trim);
      f.block(u,1.02,.31,.095,.15,s.trim,.294,.015);
    }
  }
  if(s.turret) turret(f,s);
  if(s.style==='government') porticos(f,s);
  if(s.style==='square-side') {
    const u=w*.51;
    const red='#785349', shade='#64463e';
    for(const direction of [-1,1]) {
      const centre=u+direction*4.2;
      const bays=[-.48,-.17,.16].map(t=>({u:centre+t*3.4,y:.64,w:.97,h:1.75}));
      f.profile([[centre-3.1,.09],[centre+3.1,.09],[centre+3.1,ground-.63],[centre-3.1,ground-.63]],
        .25,.18,red,bays.map(o=>pocket(f,o)));
      for(const o of bays) glazed(f,o,{frame:s.trim,plain:true});
      f.block(centre,ground-.66,6.28,.19,.23,shade,.24,.017);
    }
    const opening={u,y:.15,w:2.13,h:2.81};
    f.profile([[u-2.05,.05],[u+2.05,.05],[u+2.05,ground+.90],[u-2.05,ground+.90]],
      .24,.20,red,[pocket(f,opening)]);
    doors(f,opening,shade,'#4e4240');
    f.block(u,3.26,4.87,.17,1.58,shade,.22,.022);
    f.block(u,ground+.90,4.28,.28,.37,shade,.20,.021);
    for(const [i,t] of [.48,.54].entries()) {
      const x=w*t;
      f.block(x,s.h-.13,.058,2.14,.058,iron,.26,0,'metal');
      for(const [j,color] of (i?['#d7ad52','#ad554c','#e7e2d5']:['#a34e49','#516c96','#e7e2d5']).entries()) {
        f.block(x+.40,s.h+1.32+j*.153,.79,.153,.045,color,.28);
      }
    }
  }
  if(s.style==='theatre') clock(f,w*.5,s.h-1.44,.62,s.trim);
  for(const {bays,color,stripe,shape} of s.awnings??[]) {
    for(const index of bays) if(centres[index]!==undefined) {
      awning(f,centres[index],s.key==='letual'?3.26:ground-.56,Math.min(spaced*.89,3.8),color,stripe,shape,
        shape==='half'?.50:s.key==='syndicate'?.69:.85);
    }
  }
  if(!s.style&&w>7) {
    f.pipe(.16,s.h-.38);
    if(w>16) f.pipe(w-.19,s.h-.38);
  }
  if(s.roofSlope) {
    f.profile([[0,ground-.03],[w,ground-.03],[w,s.h],[0,ground+1.08]],-.08,.37,s.wall);
    f.bar([0,ground+1.08,.29],[w,s.h,.29],.164,roof,6);
    for(const u of [w*.65,w*.74,w*.83]) {
      f.block(u,ground+1.77,.27,.68,.069,'#493e3a',.291);
      f.block(u,ground+1.79,.187,.61,.038,'#506374',.359,0,'glass');
    }
  }
}

function openingRows(f,s,levels) {
  const w=f.w, column=w/s.bays, centres=fractions(s.bays).map(t=>t*w);
  const rows=[];
  for(let j=0;j<levels.length-1;j++) {
    const low=levels[j], high=levels[j+1], h=high-low, first=j===0;
    const row=centres.map((u,i)=>{
      const isPortal=first&&includes(s.portal,i);
      const door=first&&includes(s.doors,i);
      const arch=first?(s.groundArch||isPortal):includes(s.arches,i);
      const broad=first?(s.style==='institution'?.49:s.style==='screen'?.78:s.groundArch?.66:.69):s.style==='ribbon'?.76:s.deepFins?.70:.55;
      const span=Math.min(first?3.37:2.80,column*(isPortal?.86:broad));
      const ceiling=high-(isPortal?.43:first?.81:.68);
      const maximum=first?(s.floors===1?3.5:door?3.07:2.88):s.style==='institution'?2.50:3.02;
      const bottom=low+(isPortal?.035:door?.176:first?(s.floors===1?1.03:.64):.55);
      const height=Math.min(ceiling-bottom,isPortal?3.4:maximum);
      const y=bottom+(first?0:Math.max(0,ceiling-bottom-height)*.43);
      return {u,i,y,w:span,h:height,arch:arch?Math.min(span*.46,height*.36,1.15):0,door,portal:isPortal};
    });
    rows.push(row);
  }
  return {centres,rows};
}

function panelsForRow(f, s, openings, j, bottom, top) {
  const split=j===0?s.groundAccent?.after??s.accent?.end:s.accent?.end;
  if(split!==undefined) {
    const i=Math.round(split*s.bays), cut=f.w*i/s.bays;
    const first=j===0?s.ground:s.wall;
    f.panel(0,cut,bottom,top,s.groundAccent?first:s.accent.color,openings.filter(o=>o.i<i).map(o=>pocket(f,o)));
    f.panel(cut,f.w,bottom,top,s.groundAccent?s.groundAccent.color:s.accent.next??first,openings.filter(o=>o.i>=i).map(o=>pocket(f,o)));
    return;
  }
  f.panel(0,f.w,bottom,top,j===0?s.ground:s.wall,openings.map(o=>pocket(f,o)));
}

function renderFace(f,s,side) {
  const floors=s.floors??2;
  const first=floors===1?(s.roofSlope?4.65:s.h):Math.min(s.h*.48,Math.max(3.87,s.h*.224+1.99));
  const levels=[0,first,...Array.from({length:floors-1},(_,i)=>first+(s.h-first)*(i+1)/(floors-1))];
  const {centres,rows}=openingRows(f,s,levels), ground=levels[1];
  if(s.style==='glazed-bays') {
    tallGlazedBays(f,s,levels);
    f.band(0,f.w,s.h-.29,[[.20,.31,s.trim],[.11,.40,roof]]);
    for(const {bays,color,shape} of s.awnings??[]) for(const i of bays) awning(f,centres[i],ground-.74,3.6,color,undefined,shape,.68);
  } else {
    for(const [j,row] of rows.entries()) {
      if(j>0&&['ribbon','curtain'].includes(s.style)) continue;
      panelsForRow(f,s,row,j,levels[j],levels[j+1]);
      for(const o of row) {
        const trim=s.style==='ribbon'?s.trim:s.brick&&j===0&&!s.groundArch?undefined:s.trim;
        if(o.portal) portal(f,o,s.trim);
        else if(o.door) doors(f,o,trim??s.trim,s.doorColor);
        else glazed(f,o,{trim,frame:j===0?s.frameColor??'#5a493e':s.frameColor??'#8c7c69',
          store:j===0,plain:['ribbon','screen','institution','government'].includes(s.style)});
      }
    }
    if(['ribbon','curtain'].includes(s.style)) ribbon(f,s,levels);
    if(['government','institution','square-side'].includes(s.style)) {
      for(let i=0;i<=centres.length;i++) {
        const pos=Math.max(.22,Math.min(f.w-.22,f.w*i/centres.length));
        if(s.style==='government'||s.style==='square-side'||s.deepFins||i%2===0) pilaster(f,pos,ground+.09,s.h-ground-.53,s.deepFins?.40:.32,s.trim,s.deepFins?'fin':undefined);
      }
    }
    if(s.raisedEnds) {
      const cap=Math.min(1.25,f.w*.06);
      for(const x of [f.w*.105,f.w*.895]) f.block(x,s.h,.206*f.w,cap,1.19,s.wall,-.64,.019);
    }
    addHistoricFeatures(f,s,levels,centres,rows.flat(),side);
    if(s.style==='screen') facadeScreen(f,rows.flat(),s,ground);
  }
  for(const spec of s.signs??[]) {
    if(!!spec.side!==side) continue;
    placeSign(f,spec,ground-.50);
  }
}

function renderCompact(f,s) {
  const count=s.floors??2;
  const first=count===1?(s.roofSlope?4.65:s.h):Math.min(s.h*.48,Math.max(3.87,s.h*.224+1.99));
  const levels=[0,first,...Array.from({length:count-1},(_,i)=>first+(s.h-first)*(i+1)/(count-1))];
  const {rows}=openingRows(f,s,levels);
  for(const [j,row] of rows.entries()) {
    if(j>0&&['ribbon','curtain'].includes(s.style)) continue;
    f.block(f.w/2,levels[j],f.w,levels[j+1]-levels[j],.223,j===0?s.ground:s.wall,0);
    for(const o of row) {
      f.block(o.u,o.y-.06,o.w+.13,o.h+.135,.074,s.trim,.221);
      f.block(o.u,o.y+.025,o.w,o.h-.02,.035,o.portal?'#392f2a':'#5f6e77',.291,0,o.portal?'stone':'glass');
      f.block(o.u,o.y,.043,o.h,.055,s.frameColor??'#86796d',.308);
    }
    if(j>0) f.block(f.w/2,levels[j]-.084,f.w,.12,.17,s.trim,.22);
  }
  if(['ribbon','curtain'].includes(s.style)) ribbon(f,s,levels);
  f.block(f.w/2,0,f.w,.36,.15,s.base??base,.21);
  f.block(f.w/2,levels.at(-1)-.245,f.w,.19,.33,s.trim,.206);
  f.block(f.w/2,levels.at(-1)-.065,f.w,.073,.40,roof,.208);
  for(const t of s.gables??[]) pediment(f,f.w*t,s.h-.045,Math.min(f.w*.25,f.w/s.bays*1.35),1.08,s.wall,s.trim);
  for(const t of s.pediments??[]) pediment(f,f.w*t,s.h-.045,Math.min(f.w*.26,f.w/s.bays*1.52),1.04,s.wall,s.trim,'triangle');
  for(const i of s.balconies??[]) f.block(f.w*(i+.5)/s.bays,first,Math.min(3.2,f.w/s.bays),.18,.72,s.trim,.22);
  if(s.turret) turret(f,s);
  if(s.style==='government') porticos(f,s);
  if(s.roofSlope) f.profile([[0,first-.03],[f.w,first-.03],[f.w,s.h],[0,first+1.08]],-.06,.34,s.wall);
}

export function createFacade(T, spec, layout, materials, compact=false) {
  const f=new Facade(T,frame(layout.edge),'avenue-'+spec.key,materials);
  if(spec.preserveModel) {
    for(const sign of spec.signs??[]) placeSign(f,{...sign,z:1.32},3.41);
    return f.finish();
  }
  if(compact) renderCompact(f,spec);
  else renderFace(f,spec,false);
  for(const [i,edge] of (layout.sides??[]).entries()) {
    const sideFrame=frame(edge);
    const side=new Facade(T,sideFrame,f.root.name+'-return-'+i,materials);
    const bays=Math.max(2,Math.round(side.w/3.2));
    const flank={...spec,bays,balconies:undefined,balconySpan:undefined,bayWindows:false,cornerShop:false,
      portal:undefined,doors:spec.cornerShop?[0]:[],arches:spec.groundArch?'all':undefined,style:undefined,turret:undefined,
      gables:undefined,pediments:undefined,accent:undefined,groundAccent:undefined,attic:false,roofSlope:false,roundels:false,raisedEnds:false};
    if(compact) renderCompact(side,flank);
    else renderFace(side,flank,true);
    // Transform the return to world coordinates before adding it to this building.
    const root=side.finish();
    f.root.updateMatrixWorld(true);
    root.applyMatrix4(f.root.matrixWorld.clone().invert());
    f.root.add(root);
  }
  return f.finish();
}
