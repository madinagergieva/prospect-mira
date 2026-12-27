import { aperture, Facade, frame, palette } from './pilot.js';
import { oval } from './signs.js';
import { addressGlyphs, wordmarkStrokes } from './limer-lettering.js';

const wall = palette.whiteWall;
const stone = '#e2bd96';
const cutStone = '#caa380';
const cream = palette.cream;
const trim = palette.light;
const iron = '#332922';
const gold = '#b78c54';
const openingHead = 3.46;
const groundTransom = 2.82;
const floor = 4.46;
const roofline = 9.6;
const materialSets = new WeakMap();

// Joint levels follow the adjoining Dunéon and the shared building footprint.
function materialsFor(T, shared) {
  let materials = materialSets.get(shared);
  if (!materials) {
    materials = {
      ...shared,
      entrance: new T.MeshStandardMaterial({vertexColors:true, roughness:.37, metalness:.26,
        envMap:shared.glass.envMap, envMapIntensity:.43}),
      lamp: new T.MeshStandardMaterial({vertexColors:true,color:'#fff5df',emissive:'#ffbf73',
        emissiveIntensity:1.55,roughness:.48,metalness:.03}),
      bronze: new T.MeshStandardMaterial({vertexColors:true,roughness:.53,metalness:.34}),
      address: new T.MeshStandardMaterial({vertexColors:true,roughness:.64,metalness:.04}),
    };
    materialSets.set(shared,materials);
  }
  return materials;
}

function railOval(f,x,y,z,rx,ry) {
  const shape=oval(x,y,rx,ry,28);
  f.profile(shape,z,.023,iron,[oval(x,y,rx-.024,ry-.026,28)],0,'metal');
}

function moldedPediment(f,u,w,y,h) {
  const arch=(width,base,height) => Array.from({length:21},(_,i)=>{
    const a=i/20*Math.PI;
    return [u+width/2*Math.cos(a),base+height*Math.sin(a)];
  });
  const a=arch(w,y+.16,h-.16);
  f.profile([[u-w/2,y-.09],[u+w/2,y-.09],...a],-.23,.56,wall,[],.022);
  for(const [delta, lift, depth, color] of [
    [.06,.21,.53,cutStone],[-.045,.18,.60,cream],[-.22,.13,.66,trim],
  ]) {
    const outer=arch(w+delta,y+lift,h-lift);
    const inner=arch(w+delta-.19,y+lift,h-lift-.105);
    f.profile([...outer,...inner.reverse()],.33,depth-.33,color,[],.011);
  }
  f.band(u-w*.53,u+w*.53,y-.071,[[.09,.43,cutStone],[.075,.51,cream],[.045,.54,trim]]);
  f.block(u,y-.10,w*.78,.14,.171,stone,.34,.012);
}

function chimney(f,u) {
  f.block(u,roofline-.06,.49,.42,.49,wall,-.43,.017);
  f.block(u,roofline+.30,.61,.09,.58,cream,-.47,.012);
  f.block(u,roofline+.37,.66,.047,.62,trim,-.49,.008);
}

function upperWindow(f,o,balconyDoor=false) {
  f.window(o,{
    trim:cream,inner:'#c3a78a',transom:balconyDoor?(7.0924-o.y)/o.h:.68,ledge:!balconyDoor,
    ornament:!balconyDoor,sillColor:cream,
  });
}

function insetPanel(f,u,y,w,h) {
  const rim=aperture(u,y,w,h);
  f.profile(rim,.215,.113,cream,[aperture(u,y+.066,w-.138,h-.132)],.008);
  f.block(u,y+.069,w-.128,h-.138,.018,cutStone,.217,.005);
}

function pier(f,u,w,y,h) {
  f.block(u,y,w,h,.151,stone,.215,.013);
  f.block(u,y,w+.105,.142,.206,cream,.220,.010);
  f.block(u,y+h-.109,w+.13,.118,.217,cream,.228,.011);
}

function rusticatedPier(f,u,w) {
  f.block(u,.511,w,3.54,.064,stone,.216,.008);
  for(let i=0;i<8;i++) {
    const y=.585+i*.415;
    f.block(u,y,w,.390,.057,i%3===0?'#e4c09a':'#dfba94',.271,.007);
  }
}

function groundWindow(f,o) {
  f.window(o,{
    trim:cream,inner:'#51443b',glassColor:'#53657e',mullion:false,
    transom:(groundTransom-o.y)/o.h,ornament:false,sillColor:cream,
  });
}

function glassDoor(f,o,{frameColor,glassColor,trimColor=cream,glassMaterial='glass',transomY=groundTransom}) {
  const {u,y,w,h}=o;
  f.window(o,{
    trim:trimColor,inner:frameColor,glassColor,glassMaterial,ledge:false,ornament:false,
    transom:(transomY-y)/h,
  });
  f.block(u,y+.025,w-.121,.137,.065,frameColor,.072,.008);
  for(const side of [-.102,.102]) {
    const x=u+side;
    f.bar([x,y+.938,.198],[x,y+1.246,.198],.034,gold,9);
    for(const dy of [.938,1.246]) f.bar([x,y+dy,.125],[x,y+dy,.198],.034,gold,9);
  }
}

function woodDoor(f,{u,y,w,h}) {
  const head=y+h, leafTop=groundTransom-.054;
  const surround=aperture(u,y,w,h);
  f.profile(aperture(u,y-.076,w+.24,h+.225),.222,.103,cream,[surround],.012);
  const sash=aperture(u,y+.095,w-.177,h-.179);
  f.profile(surround,.040,.100,'#49362e',[sash],.012);
  f.block(u,leafTop,w-.105,.100,.071,'#49362e',.085,.009);
  f.block(u,groundTransom+.031,w-.168,head-groundTransom-.115,.026,'#475971',.076,0,'glass');
  const leafHeight=leafTop-y-.09, leafWidth=(w-.20)/2-.015;
  for(const side of [-1,1]) {
    const x=u+side*(leafWidth+.018)/2;
    const leafBase=y+.072;
    f.block(x,leafBase,leafWidth,leafHeight,.087,'#745039',.056,.012);
    const panelWidth=leafWidth*.67;
    for(const [dy,ratio] of [[.105,.255],[.407,.478]]) {
      const by=leafBase+leafHeight*dy, bh=leafHeight*ratio;
      f.profile(aperture(x,by,panelWidth,bh),.150,.057,'#8e6245',
        [aperture(x,by+.061,panelWidth-.124,bh-.122)],.011);
      f.block(x,by+.060,panelWidth-.119,bh-.120,.013,'#63442f',.142,.007);
    }
    const grip=u+side*.102;
    f.bar([grip,y+.94,.224],[grip,y+1.22,.224],.034,gold,9);
    for(const dy of [.94,1.22]) f.bar([grip,y+dy,.144],[grip,y+dy,.224],.034,gold,9);
  }
}

function stoop(f,u,width,depth,top,color,corner=false) {
  const levels=corner?4:3;
  for(let i=0;i<levels;i++) {
    const shape=new f.T.Shape();
    const w=width-i*.105,end=depth-i*(depth-.51)/levels;
    const c=corner?.26:.069;
    const outline=[[u-w/2,0],[u+w/2,0],[u+w/2,end-c],[u+w/2-c,end],[u-w/2+c,end],[u-w/2,end-c]];
    for(const [j,[x,z]] of outline.entries()) {
      if(j===0) shape.moveTo(x,-z);
      else shape.lineTo(x,-z);
    }
    shape.closePath();
    const geometry=new f.T.ExtrudeGeometry(shape,{depth:(top-.09)/levels,bevelEnabled:false,steps:1});
    geometry.rotateX(-Math.PI/2).translate(0,.09+i*(top-.09)/levels,0);
    f.add(geometry,color);
  }
}

function balconyBay(f,u,y,w) {
  const deck=1.48;
  const left=u-w/2,right=u+w/2,post=.049;
  f.profile([[left,y-.225],[right,y-.225],[right+.04,y-.073],[left-.04,y-.073]],.14,deck-.15,cream,[],.019);
  f.block(u,y-.103,w+.06,.106,deck-.055,trim,.15,.014);
  const low=y+.065,high=y+.99,z=deck+.027;
  for(const yy of [low,high]) {
    f.block(u,yy,w+.09,.046,.048,iron,z-.021,0,'metal');
    for(const x of [left,right]) f.block(x,yy,.046,.046,deck-.14,iron,.195,0,'metal');
  }
  for(const x of [left+.16,right-.16]) {
    f.bar([x,.11,deck-.10],[x,y-.21,deck-.10],.112,'#bbad93',10);
    f.block(x,.105,.17,.13,.163,cutStone,deck-.18,.012);
    f.bar([x,y+.026,.19],[x,y+1.019,.19],post,iron,6);
    for(const d of [.45,.71,.96,1.22]) f.bar([x,y+.08,d],[x,y+.995,d],.037,iron,6);
  }
  for(let i=0;i<=18;i++) {
    const x=left+w*i/18;
    const inOval=[.19,.5,.81].some(q=>Math.abs(x-(left+w*q))<.142);
    if(!inOval) f.block(x,low,.031,high-low,.028,iron,z-.009,0,'metal');
  }
  for(const t of [.19,.5,.81]) railOval(f,left+w*t,y+.52,z-.01,.134,.296);
}

function placeContours(f,contours,u,y,w,z,depth,color,material,bevel=0) {
  const map=ring=>ring.map(([x,v])=>[u+x*w,y+v*w]);
  for(const [exterior,...holes] of contours) {
    f.profile(map(exterior),z,depth,color,holes.map(map),bevel,material);
  }
}

function addressPlate(f,u,y,w) {
  const h=w*(422/1408), z=.365, bevel=.006;
  f.block(u,y,w-bevel*2,h-bevel*2,.031,'#543322',z,bevel,'bronze');
  f.block(u,y+.004,w-.025,h-.010,.008,'#342219',z+.033,.002,'bronze');
  placeContours(f,addressGlyphs,u,y,w,z+.043,.010,'#ffdea9','address',.00145);
}

function elevations(f,corner) {
  const w=f.w;
  const centers=(corner?[.52]:[.097,.232,.367,.502,.637,.846]).map(t=>w*t);
  const lower=centers.map((u,i)=>{
    const y=corner?.470:i===5?.50:i===3?.36:.87;
    const width=corner?w*.552:w*(i===5?.111:i===3?.094:.091);
    return {u,y,w:width,h:(corner?3.05:openingHead)-y};
  });
  const upper=centers.map((u,i)=>{
    const y=!corner&&i===5?5.03:5.27;
    return {u,y,w:corner?w*.410:w*(i===5?.094:.083),h:7.95-y};
  });
  const holes=items=>items.map(o=>aperture(o.u,o.y,o.w,o.h));

  f.panel(0,w,.035,floor,stone,holes(lower));
  f.panel(0,w,floor,roofline,wall,holes(upper));
  f.band(0,w-.015,4.27,[[.075,.250,cutStone],[.11,.410,cream],[.11,.52,stone],[.08,.40,cream]]);
  f.band(0,w-.015,4.91,[[.07,.19,cutStone],[.065,.31,cream]]);
  f.cornice(0,w-.02,roofline-.49,palette.sunCream);

  for(const [i,o] of lower.entries()) {
    if(corner) glassDoor(f,o,{frameColor:gold,glassColor:'#534840',trimColor:null,glassMaterial:'entrance',transomY:2.52});
    else if(i===3) {
      glassDoor(f,o,{frameColor:'#51483f',glassColor:'#596984'});
      stoop(f,o.u,o.w+.45,.88,o.y,cutStone);
    } else if(i===5) {
      woodDoor(f,o);
      stoop(f,o.u,o.w+.45,1.03,o.y,'#7c5e46');
    } else {
      groundWindow(f,o);
      insetPanel(f,o.u,.473,o.w+.15,.252);
    }
    if(!corner) {
      const y=openingHead+.118;
      f.profile([[o.u-.118,y],[o.u+.118,y],[o.u+.159,y+.191],[o.u-.159,y+.191]],
        .312,.094,cream,[],.009);
    }
  }

  for(const [i,o] of upper.entries()) {
    upperWindow(f,o,!corner&&i===5);
    if(!corner&&i!==5) insetPanel(f,o.u,4.64,o.w+.09,.356);
  }

  if(corner) {
    for(const t of [.071,.912]) {
      pier(f,w*t,.219,5.095,3.98);
      rusticatedPier(f,w*t,.27);
    }
  } else {
    const dividers=[.24,...centers.slice(1).map((u,i)=>(u+centers[i])/2),w-.27];
    for(const [i,x] of dividers.entries()) {
      const strong=i===0||i>=5;
      pier(f,x,strong?.244:.162,5.095,3.98);
      rusticatedPier(f,x,strong?.36:.27);
    }
  }

  let cursor=0;
  for(const [i,o] of [...lower,{u:w,w:0}].entries()) {
    if(!corner&&i<lower.length&&i!==3&&i!==5) continue;
    const left=o.u-o.w/2-(i===lower.length?0:.05);
    if(left>cursor) f.block((cursor+left)/2,.05,left-cursor,.40,.19,palette.base,.22);
    cursor=o.u+o.w/2+.05;
  }

  if(corner) moldedPediment(f,w*.50,w*.79,roofline-.12,1.01);
  else {
    for(const t of [.122,.249,.383,.522,.656]) chimney(f,w*t);
    moldedPediment(f,centers[5],w*.164,roofline-.08,1.13);
    balconyBay(f,centers[5],5.03,w*.234);
    addressPlate(f,.315,2.50,.489);
  }
}

function flowers(f,u,width,compact) {
  const reds=['#661624','#961e30','#ae2739','#801521','#c3404b'];
  function bloom(x,y,z,seed) {
    const r=.088+(seed%4)*.014;
    const j=seed*.75;
    const points=Array.from({length:12},(_,i)=>{
      const angle=j+i*Math.PI/6,scale=i%2?.72:1;
      return [x+Math.cos(angle)*r*scale,y+Math.sin(angle)*r*.83*scale];
    });
    f.profile(points,z,.066,reds[seed%reds.length],[],compact||seed%3!==0?0:.009);
    if(!compact) {
      f.profile(oval(x-.014,y+.020,r*.47,r*.3,7),z+.069,.021,reds[(seed+2)%reds.length]);
      f.profile(oval(x+.014,y-.024,r*.33,r*.27,6),z+.078,.017,reds[(seed+3)%reds.length]);
    }
  }
  const flowerCenter=width*.438;
  for(const d of [-flowerCenter,flowerCenter]) {
    f.block(u+d,.60,.36,2.84,.177,'#571e23',.240,.024);
    for(let i=0;i<(compact?12:25);i++) {
      const y=.66+i*(compact?.237:.112);
      const x=u+d+Math.sin(i*2.39)*.131;
      bloom(x,y,.364+(i%3)*.035,i+Math.round(d*12)+30);
      if(!compact&&i%2===0) bloom(x-.146*Math.cos(i),y+.066,.351,i+53);
    }
  }
  f.block(u,3.619,width*.89,.118,.074,'#521a20',.464,.018);
  for(let i=0;i<(compact?10:21);i++) {
    const x=u-width*.42+i*width*(compact?.091:.042);
    const y=3.690+Math.sin(i*1.83)*.030;
    bloom(x,y,.507+(i%4)*.014,i+51);
    if(!compact&&Math.abs((x-u)/width-.232)>.09) bloom(x+.038,y-.073,.473,i+95);
  }
}

function shopEntrance(f,compact) {
  const u=f.w*.52, span=f.w*.941, left=u-span/2,right=u+span/2;
  const face='#a99487';
  stoop(f,u,f.w*.962,1.24,.47,'#cfb397',true);
  f.block(u,3.774,span,.753,1.48,face,.15,.027);
  f.block(u,3.722,span-.065,.062,1.455,'#8e7564',.16,.013);
  const postDepth=1.54;
  for(const x of [left+.14,right-.14]) {
    f.bar([x,.106,postDepth],[x,3.754,postDepth],.096,'#cdb8a0',9);
  }
  for(const d of [-.28,0,.28]) {
    const lamp=new f.T.CylinderGeometry(.083,.067,.017,14).translate(u+span*d,3.713,1.0);
    f.add(lamp,'#ffe8b7','lamp');
  }
  f.block(u,2.966,span*.907,.749,.152,'#361d16',.337,.011);
  flowers(f,u,span,compact);
  placeContours(f,wordmarkStrokes,u,3.008,span*.792,.492,.018,'#fff2d6','lamp',.0036);
}

function sideElevation(f,compact) {
  // The mapped flank continues the color and floor lines around the corner.
  // Its openings are deliberately simpler than the documented street façade.
  const count=Math.floor(f.w/3.37);
  const low=[], high=[];
  for(let i=0;i<count;i++) {
    const u=f.w*(i+.73)/(count+.13);
    const open=(y,w,h)=>({u,y,w,h});
    low.push(open(1.13,1.08,2.01));
    high.push(open(5.42,1.07,2.28));
  }
  const holes=items=>items.map(o=>aperture(o.u,o.y,o.w,o.h));
  f.panel(0,f.w,.036,floor,stone,holes(low));
  f.panel(0,f.w,floor,roofline,wall,holes(high));
  f.block(f.w/2,.055,f.w,.39,.19,palette.base,.22);
  f.band(0,f.w-.015,4.27,[[.075,.25,cutStone],[.11,.41,cream],[.11,.52,stone],[.08,.40,cream]]);
  f.band(0,f.w-.015,4.91,[[.07,.19,cutStone],[.065,.31,cream]]);
  f.band(0,f.w-.015,roofline-.49,[[.09,.24,cutStone],[.13,.37,palette.sunCream],
    [.15,.51,cream],[.086,.59,trim],[.075,.63,palette.roof]]);
  for(const row of [low,high]) for(const o of row) {
    f.window(o,{trim:cream,inner:'#aa9078',ornament:false,transom:.72,mullion:!compact});
  }
  for(const distance of [.22,f.w*.63,f.w-.22]) pier(f,distance,.19,5.08,3.98);
}

export function createLimer(T,layout,shared,compact) {
  const materials=materialsFor(T,shared);
  const main=new Facade(T,frame(layout.edge),'avenue-limer',materials);
  elevations(main,false);
  if(layout.sides.length!==2) throw new Error('Мира, 54 requires the mapped corner and side wall');
  const corner=new Facade(T,frame(layout.sides[0]),'avenue-limer-corner',materials);
  const side=new Facade(T,frame(layout.sides[1]),'avenue-limer-side',materials);
  elevations(corner,true);
  shopEntrance(corner,compact);
  sideElevation(side,compact);
  main.root.updateMatrixWorld(true);
  const local=main.root.matrixWorld.clone().invert();
  for(const part of [corner,side]) {
    const attachment=part.finish();
    attachment.applyMatrix4(local);
    main.root.add(attachment);
  }
  const model=main.finish();
  model.traverse(object=>{
    if(object.isMesh&&(object.material===materials.entrance||object.material===materials.lamp)) object.castShadow=false;
  });
  return model;
}
