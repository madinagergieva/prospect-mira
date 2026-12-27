import {recordPane,illuminate} from './environment/illuminations.js';
import { letters } from './lettering.js';
const blend = (v, w, t) => v + (w - v) * t;
export function frame([a, b]) {
  const width = Math.hypot(b[0] - a[0], b[1] - a[1]);
  const dx = (b[0] - a[0]) / width, dz = (b[1] - a[1]) / width;
  return { a, dx, dz, nx: -dz, nz: dx, width,
    at(u, d = 0) { return [a[0] + dx * u - dz * d, a[1] + dz * u + dx * d]; },
  };
}

export function splitPolygon(vertices, axis, bound, direction, append) {
  const inside = [], outside = [];
  for (let i=0;i<vertices.length;i++) {
    const a=vertices[i], b=vertices[(i+1)%vertices.length];
    const da=(a[axis]-bound)*direction, db=(b[axis]-bound)*direction;
    (da>=0?inside:outside).push(a);
    if((da>=0)===(db>=0)) continue;
    const weight=da/(da-db);
    const crossing={u:blend(a.u,b.u,weight),d:blend(a.d,b.d,weight),between:[a,b,weight]};
    inside.push(crossing); outside.push(crossing);
  }
  for(let i=1;i+1<outside.length;i++) append(outside[0],outside[i],outside[i+1]);
  return inside;
}

function canvas(width, height) {
  const node = document.createElement('canvas');
  node.width = width; node.height = height;
  return node.getContext('2d');
}

export function glassEnvironment(THREE) {
  const ctx = canvas(768, 384);
  const sky = ctx.createLinearGradient(0, 0, 0, 384);
  for (const [pos,color] of [[0,'#2d62a3'],[.32,'#6093c9'],[.49,'#d7c6ba'],[.59,'#6d5850'],[1,'#363d50']]) sky.addColorStop(pos,color);
  ctx.fillStyle = sky; ctx.fillRect(0,0,768,384);
  // Soft, static reflected shapes. No additional render of the street is needed.
  for (let i = 0; i < 17; i++) {
    const x = i * 59 % 820, y = 110 + (i * 39 % 50);
    ctx.filter = 'blur(10px)';
    ctx.fillStyle = i % 3 ? '#f6c99b73' : '#ffe5cbcf';
    ctx.beginPath(); ctx.ellipse(x,y,30 + (i % 5) * 7,5 + (i % 4) * 3,0,0,2 * Math.PI);ctx.fill();
    const tx = (i * 73 + 29) % 768, ty = 181 + (i * 41 % 49);
    ctx.fillStyle = i % 2 ? '#b3763dbf' : '#45454d';
    ctx.beginPath(); ctx.ellipse(tx,ty,13 + i % 9,17 + i % 10,0,0,2 * Math.PI);ctx.fill();
  }
  ctx.filter = 'none';
  const map = new THREE.CanvasTexture(ctx.canvas);
  map.mapping = 303; // EquirectangularReflectionMapping
  map.colorSpace = THREE.SRGBColorSpace;
  return map;
}

export const palette = {
  cream:'#efd2a8', sunCream:'#ffe0ac', light:'#ffe6bd', darkCream:'#bb956d', ochre:'#dac08d',
  whiteWall:'#e6c6a0', softGreen:'#b2b46d', pistachio:'#b3b675', mortar:'#a65540',
  terra:'#a6422e', rust:'#743522', base:'#b6a48e', greyStone:'#969080', grayMetal:'#72777b',
  darkMetal:'#343a43', darkBrown:'#392a24', frame:'#2b292a', brass:'#eab56a', roof:'#343c47',
};

function contour(THREE, points) {
  const path = new THREE.Shape();
  path.moveTo(...points[0]);
  for (const point of points.slice(1)) path.lineTo(...point);
  path.closePath();
  return path;
}
const rect = (u, y, w, h) => [[u-w/2,y],[u+w/2,y],[u+w/2,y+h],[u-w/2,y+h]];
export function aperture(u,y,w,h,arch=0) {
  if (!arch) return rect(u,y,w,h);
  const curve = Array.from({length:17}, (_,i) => {
    const a=i/16*Math.PI;
    return [u+Math.cos(a)*w/2,y+h-arch+Math.sin(a)*arch];
  });
  return [[u-w/2,y],[u+w/2,y],...curve];
}

export class Facade {
  constructor(THREE, axis, name, materials) {
    this.T=THREE;
    this.w=axis.width; this.materials=materials; this.batches=new Map();
    this.root=new THREE.Group();
    this.root.name=name;
    this.root.position.set(axis.a[0]+axis.nx*.024,0,axis.a[1]+axis.nz*.024);
    this.root.rotation.y=Math.atan2(axis.nx,axis.nz);
  }

  add(geo, color, kind='stone') {
    const tint = new this.T.Color(color);
    let batch=this.batches.get(kind);
    if (!batch) { batch={position:[],normal:[],color:[]}; this.batches.set(kind,batch); }
    if(kind==='glass')recordPane(this,geo,batch);
    const p=geo.getAttribute('position'), n=geo.getAttribute('normal'), indices=geo.getIndex();
    for(let i=0;i<(indices?.count??p.count);i++) {
      const j=indices?indices.getX(i):i;
      batch.position.push(p.getX(j),p.getY(j),p.getZ(j));
      batch.normal.push(n.getX(j),n.getY(j),n.getZ(j));
      batch.color.push(tint.r,tint.g,tint.b);
    }
    geo.dispose();
  }

  finish() {
    for (const [kind, batch] of this.batches) {
      const geo=new this.T.BufferGeometry();
      for(const [key,value] of Object.entries(batch)) geo.setAttribute(key,new this.T.BufferAttribute(new Float32Array(value),3));
      geo.computeBoundingSphere();
      const mesh=new this.T.Mesh(geo,this.materials[kind]);
      illuminate(this,mesh,kind);
      mesh.name=this.root.name+'-'+kind; mesh.castShadow=kind!=='glass';mesh.receiveShadow=true;
      this.root.add(mesh);
    }
    return this.root;
  }

  block(u,y,w,h,d,color,depth=.17,bevel=0,kind='stone') {
    if(w<=0||h<=0) return;
    if(bevel) this.profile(rect(u,y,w,h),depth,d,color,[],bevel,kind);
    else this.add(new this.T.BoxGeometry(w,h,d).translate(u,y+h/2,depth+d/2),color,kind);
  }

  profile(outline, z, depth, color, holes=[], bevel=0, kind='stone') {
    const shape=contour(this.T,outline);
    shape.holes=holes.map(points=>contour(this.T,points));
    this.add(new this.T.ExtrudeGeometry(shape,{depth,bevelEnabled:bevel>0,bevelThickness:bevel,bevelSize:bevel,bevelSegments:2,steps:1,curveSegments:2}).translate(0,0,z),color,kind);
  }

  panel(lo,hi,bottom,top,color,holes) {
    this.profile([[lo,bottom],[hi,bottom],[hi,top],[lo,top]],-.009,.229,color,holes);
  }

  pipe(u,y) {
    const path = [[u,.10,.53],[u,.25,.40],[u,y-.40,.40],[u+.11,y-.20,.50],[u+.11,y,.59]];
    for(let i=1;i<path.length;i++) this.bar(path[i-1],path[i],.091,palette.grayMetal);
    for(const z of [.48,y*.32,y*.65,y-.47]) this.bar([u,z,.40],[u,z+.058,.40],.132,'#858385');
    this.bar([u+.11,y-.09,.57],[u+.11,y+.08,.57],.208,'#7c7f87');
  }

  bar(from,to,diameter,color,segments=12) {
    const a=new this.T.Vector3(...from), b=new this.T.Vector3(...to), dir=b.clone().sub(a);
    const geo=new this.T.CylinderGeometry(diameter/2,diameter/2,dir.length(),segments,1);
    const matrix=new this.T.Matrix4().lookAt(new this.T.Vector3(),dir,new this.T.Vector3(0,1,.001));
    geo.rotateX(-Math.PI/2).applyMatrix4(matrix).translate(...a.lerp(b,.5).toArray());
    this.add(geo,color,'metal');
  }

  band(left,right,y,sections) {
    let bottom=y;
    for(const [h,depth,color] of sections) {
      this.block((left+right)/2,bottom,right-left,h,depth,color,.175,.012);
      bottom+=h;
    }
  }

  cornice(a,b,y,face) {
    this.band(a,b,y,[[.09,.24,palette.darkCream],[.13,.37,face],[.15,.51,palette.cream],[.086,.59,palette.light],[.075,.63,palette.roof]]);
    const count=Math.floor((b-a)/1.07);
    for(let i=0;i<count;i++) {
      const u=a+(i+.5)*(b-a)/count;
      this.block(u,y-.29,.245,.31,.22,face,.24,.021);
      this.block(u,y-.095,.32,.11,.34,palette.cream,.25,.017);
    }
  }

  brickRows(w,bottom,top,holes) {
    const colors=['#b34c34','#b95238','#ae4732','#b14b35','#bc553a','#af4d35'];
    const h=.208,s=.635;
    for(let row=0;bottom+row*h<top-.07;row++) {
      const y=bottom+row*h;
      for(let j=0;j<=Math.ceil(w/s);j++) {
        const a=Math.max(0,(j-(row%2)*.5)*s)+.006,b=Math.min(w,(j+1-(row%2)*.5)*s)-.006;
        if(b-a<.02) continue;
        const cut=holes.flatMap(o=>y+Math.min(h,top-y)>o.y&&y<o.y+o.h?[[o.u-o.w/2,o.u+o.w/2]]:[]);
        let cursor=a;
        const segments=[];
        for(const [lo,hi] of cut) {
          if(hi<=cursor||lo>=b) continue;
          if(lo>cursor) segments.push([cursor,lo]);
          cursor=Math.max(cursor,hi);
        }
        if(cursor<b) segments.push([cursor,b]);
        for(const [l,r] of segments) this.block((l+r)/2,y+.006,r-l,Math.min(h-.012,top-y-.006),.028,colors[(row*7+j*11+row*j)%6],.216);
      }
    }
  }

  window(o, options={}) {
    const {u,y,w,h,arch=0}=o, {trim=palette.cream, inner=palette.frame, ledge=true, ornament=true}=options;
    const {transom=.68, mullion=true, glassColor='#566c8a', glassMaterial='glass', sillColor=trim||palette.terra}=options;
    const outline=aperture(u,y,w,h,arch);
    // Outer trim and recessed glass have separate depth, including at the arch.
    if(trim) this.profile(aperture(u,y-.105,w+.25,h+.24,arch?arch+.12:0),.223,.115,trim,[outline],.017);
    const sash=aperture(u,y+.082,w-.164,h-.164,arch?Math.max(.09,arch-.052):0);
    this.profile(outline,.05,.083,inner,[sash],.008);
    this.profile(sash,.076,.01,glassColor,[],0,glassMaterial);
    this.block(u,y+h*transom,w-.06,.063,.071,inner,.069,.007);
    if(mullion) this.block(u,y+.066,.067,h*(transom===.68?.659:transom-.021),.078,inner,.071,.007);
    if(ledge) {
      this.block(u,y-.14,w+.30,.115,.39,sillColor,.158,.014);
      this.block(u,y-.189,w+.23,.04,.255,sillColor,.17,.009);
    }
    if(ornament) {
      this.profile([[u-.13,y+h+.09],[u+.13,y+h+.09],[u+.17,y+h+.31],[u-.17,y+h+.31]],.322,.085,trim||palette.terra,[],.013);
    }
  }

  door(o,solid=false) {
    const {u,y,w,h}=o;
    if (solid) {
      this.block(u,y,w,h,.14,palette.darkBrown,.054,.013);
      for(const x of [u-w/4,u+w/4]) {
        this.block(x,y+.13,w*.37,h*.71,.052,'#4e382c',.194,.012);
        this.block(x,y+.23,w*.29,h*.63,.034,'#392b26',.248,.012);
      }
    } else {
      this.window(o,{trim:null,ledge:false,ornament:false});
      this.block(u,y,w-.09,.31,.073,'#29282c',.108,.009);
    }
    for(const side of [-.105,.105]) this.bar([u+side,1.01,.285],[u+side,1.44,.285],.036,palette.brass);
    this.block(u,.013,w+.52,.075,.83,palette.base,.10,.012);
    this.block(u,.078,w+.34,.079,.55,palette.base,.10,.012);
    this.block(u,.148,w+.15,Math.max(.02,y-.14),.29,palette.base,.10,.012);
  }

  text(text,u,y,width,height,color,z=.43) {
    const spans=[...text].map(char=>letters[char]);
    if(spans.some(span=>!span)) throw new Error('Unmapped pilot sign: '+text);
    const total=spans.reduce((sum,glyph)=>sum+glyph[0]+45,0);
    const scale=Math.min(width/total,height/760);
    let offset=u-total*scale/2;
    for(const [advance,...shapes] of spans) {
      for(const [outside,...inside] of shapes) {
        const fit=points=>points.map(([x,v])=>[offset+x*scale,y+v*scale]);
        this.profile(fit(outside),z,.039,color,inside.map(fit),.004,'sign');
      }
      offset+=(advance+45)*scale;
    }
  }
}

