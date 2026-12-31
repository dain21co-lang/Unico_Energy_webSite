/* Walkable City, street edition: the street itself.
   Lays the rows of the list out along one lane (first row front left, second front right, …), then draws the
   ground, the gate, the little square with its fountain, lamps, trees, benches, the strings of lights and the hills.
   The lane runs north along -z; the visitor starts at the south end, z > 0. */
import * as THREE from '../vendor/three.module.min.js';
import { Batch, rng, canvas, canvasTex, tree, leafBall, flowers, pool, fontCSS, spaced } from './kit.js?v=frost1';
import { buildProject, styleOf, seedOf, nominalWidth } from './buildings.js?v=frost1';

export const HW = 5.2;                                     // half the distance between the two rows of facades
export const DEPTH = 8, APRON = 18, PLAZA_R = 12;

/* Where every building stands. Works for the six houses along the entrance; a side that comes up short gets a garden. */
export function planStreet(projects) {
  const sides = [[], []];
  projects.forEach((p, i) => { const style = styleOf(p, i); sides[i % 2].push({ p, i, style, w: nominalWidth(style, seedOf(p)) }); });
  const sum = a => a.reduce((s, k) => s + k.w, 0), len = Math.max(sum(sides[0]), sum(sides[1]), 9), gardens = [];
  sides.forEach((arr, s) => {
    let gap = len - sum(arr);
    if (arr.length && gap > .01 && gap <= arr.length * .9) { arr.forEach(k => k.w += gap / arr.length); gap = 0; }
    let acc = 0; for (const k of arr) { k.side = s; k.z0 = -acc; k.z = -(acc + k.w / 2); acc += k.w; }
    if (gap > .01) gardens.push({ side: s, z0: -acc, z1: -len });
  });
  return { lots: [...sides[0], ...sides[1]].sort((a, b) => a.i - b.i), gardens, len, plaza: { x: 0, z: -len - PLAZA_R + 1.5, r: PLAZA_R } };
}

/* a clipped hedge: a dark core with a row of leafy clumps over it, so it never reads as a green box */
function hedge(B, M, w, h, d, x, y, z, r, ry = 0) {
  const long = Math.max(w, d), along = w >= d, core = new THREE.BoxGeometry(along ? w - .3 : w * .6, h * .78, along ? d * .6 : d - .3).toNonIndexed(), cc = new Float32Array(core.attributes.position.count * 3), c = new THREE.Color().setHSL(.3, .4, .07);
  for (let k = 0; k < cc.length; k += 3) { cc[k] = c.r; cc[k + 1] = c.g; cc[k + 2] = c.b; } core.setAttribute('color', new THREE.BufferAttribute(cc, 3)); B.push(M.leaf(), core, x, y + h * .39, z, 0, ry, 0);
  const n = Math.max(2, Math.round(long / (h * .5))), cs = Math.cos(ry), sn = Math.sin(ry), rad = Math.min(w, d) * .62;
  for (let i = 0; i < n; i++) { const t = (i + .5) / n - .5, lx = along ? t * (w - rad) : (r() - .5) * .1, lz = along ? (r() - .5) * .1 : t * (d - rad); B.push(M.leaf(), leafBall(rad * (.92 + r() * .2), r, { hue: .3, detail: 1, squash: h / (rad * 2) * .98, sat: .44, light: .13 }), x + lx * cs + lz * sn, y + h * .52, z - lx * sn + lz * cs, 0, r() * 6.28, 0); }
}
function lamp(B, M, halos, blocks, x, z, { h = 3.7, glowC = '#ffd59a' } = {}) {
  B.cyl(M.dark, .1, .15, .5, x, 0, z, 10); B.cyl(M.dark, .05, .06, h - .5, x, .5, z, 8); B.cyl(M.dark, .09, .05, .1, x, h, z, 8);
  B.box(M.glow(glowC, 3.4), .26, .36, .26, x, h + .1, z); B.cyl(M.dark, .02, .24, .16, x, h + .46, z, 4, { ry: Math.PI / 4 }); B.sph(M.dark, .04, x, h + .65, z, { seg: 6, rings: 4 });
  for (const k of [-1, 1]) B.box(M.dark, .02, .38, .02, x + k * .13, h + .09, z + k * .13); for (const k of [-1, 1]) B.box(M.dark, .02, .38, .02, x - k * .13, h + .09, z + k * .13);
  B.cyl(M.snow,.044,.225,.155,x,h+.505,z,4,{ry:Math.PI/4});
  halos.push([x, h + .28, z, 2.6]); pool(B, M, x, z, 3.4, 3.4, '#ffb060', .42); blocks.push({ x, z, r: .28 });
}
function bench(B, M, blocks, x, z, ry) {
  const g = new Batch(), wood = M.wood('#a9825a');
  for (let i = 0; i < 4; i++) g.box(wood, 1.7, .04, .1, 0, .43, -.17 + i * .115); for (let i = 0; i < 3; i++) g.box(wood, 1.7, .1, .035, 0, .58 + i * .13, -.26 - i * .03);
  for (const k of [-.72, .72]) { g.box(M.dark, .05, .44, .44, k, 0, -.02); g.box(M.dark, .05, .5, .05, k, .44, -.27, { rx: -.2 }); g.box(M.dark, .05, .04, .46, k, .62, -.02); }
  g.box(M.snow,1.72,.048,.085,0,.93,-.32);
  g.sph(M.snow,1,-.25,.46,.01,{sx:.55,sy:.064,sz:.2,seg:7,rings:4});
  const m = new THREE.Matrix4().makeRotationY(ry).setPosition(x, 0, z);
  for (const [mat, list] of g.parts) for (const geo of list) { geo.applyMatrix4(m); B.push(mat, geo); }
  blocks.push({ x: x - Math.cos(ry) * .5, z: z + Math.sin(ry) * .5, r: .5 }, { x: x + Math.cos(ry) * .5, z: z - Math.sin(ry) * .5, r: .5 });
}
function planter(B, M, blocks, x, z, w, d, r, tones) { B.box(M.stone('#bfb6a8'), w, .46, d, x, 0, z, { tile: 1.4 }); B.box(M.soil, w - .14, .03, d - .14, x, .44, z); flowers(B, M, x, .47, z, w - .2, d - .2, r, tones); blocks.push({ x, z, r: Math.max(w, d) * .55 }); }
function streetTree(B, G, M, blocks, x, z, r, y = 0) {
  G.sheet(M.metal('#2a2c2f', .7), 1.25, 1.25, x, .012, z);
  // Snow-laden firs are narrow at eye level to keep the signs visible.
  const twig=rng(71+Math.abs(131*x+z*9)),h=4.3+twig()*.76;
  B.cyl(M.wood('#6a453b'),.073,.15,h*.78,x,y,z,8);
  for(let i=0;i<6;i++){
    const rad=1.015-i*.121,base=y+1.14+i*(h-1.16)/6;
    const height=1.47-i*.084;
    B.cyl(M.paint(i%2?'#194553':'#14364b'),.018,rad,height,x,base,z,10,{ry:i*.71});
    B.cyl(M.snow,.025,rad*.88,height*.88,x,base+height*.155,z,10,{ry:i*.71});
    for(let j=0;j<9;j++){
      const a=j*Math.PI*2/9+i*.71;
      B.sph(M.glow('#ffe3a1',2.35),.042,x+Math.sin(a)*rad*.97,base+.062,z+Math.cos(a)*rad*.97,{seg:5,rings:3})
    }
  }
  blocks.push({ x, z, r: .32 });
}
function bike(B, M, blocks, x, z, ry, color) {
  const g = new Batch(), fr = M.paint(color, .4), tyre = M.paint('#1b1b1d', .9);
  for (const k of [-.52, .52]) { g.push(tyre, new THREE.TorusGeometry(.33, .022, 6, 24), k, .35, 0); g.cyl(M.metal('#9a9da3', .3), .02, .02, .06, k, .32, 0, 6, { rx: Math.PI / 2 }); }
  const tube = (x1, y1, x2, y2, rad = .018) => { const L = Math.hypot(x2 - x1, y2 - y1); g.push(fr, new THREE.CylinderGeometry(rad, rad, L, 6), (x1 + x2) / 2, (y1 + y2) / 2, 0, 0, 0, Math.atan2(y2 - y1, x2 - x1) - Math.PI / 2); };
  tube(-.52, .35, -.12, .78); tube(-.12, .78, .36, .82); tube(.36, .82, .52, .35); tube(-.12, .78, .05, .36); tube(.05, .36, .36, .82); tube(-.52, .35, .05, .36); tube(.36, .82, .34, 1.0);
  g.box(tyre, .24, .04, .1, -.14, .82, 0); g.box(M.metal('#9a9da3', .3), .04, .03, .46, .34, 1.0, 0);
  const m = new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(.12, ry, 0, 'YXZ')).setPosition(x, 0, z);
  for (const [mat, list] of g.parts) for (const geo of list) { geo.applyMatrix4(m); B.push(mat, geo); }
  blocks.push({ x, z, r: .55 });
}

let lite47 = false;
// Traditional cheongsachorong, red silk over blue, with a brass frame and knotted fringe.
function silkLantern(B,M,halos,x,top,z,side){
  const brass=M.brass(),red=M.glow('#f03928',1.4),blue=M.glow('#166bc3',1.18);
  const silk=side<0?M.paint('#b82232'):M.paint('#194884');
  B.cyl(brass,.017,.017,.22,x,top-.22,z,7);
  B.cyl(brass,.045,.265,.105,x,top-.32,z,4,{ry:Math.PI/4});
  B.cyl(M.snow,.045,.224,.075,x,top-.273,z,4,{ry:Math.PI/4});
  const y=top-.94;
  B.box(red,.326,.32,.326,x,y+.307,z);
  B.box(blue,.326,.307,.326,x,y,z);
  for (const hh of [0,.3,.615])B.box(brass,.371,.023,.371,x,y+hh,z);
  for(const i of [-1,1])for(const k of [-1,1]){
    B.box(brass,.021,.61,.021,x+i*.164,y+.012,z+k*.164);
  }
  for(const k of [-1,1]){
    B.box(brass,.114,.114,.008,x,y+.254,z+k*.172,{rz:Math.PI/4});
    B.box(M.glow('#ffe299',1.1),.068,.068,.01,x,y+.277,z+k*.178,{rz:Math.PI/4});
  }
  B.cyl(brass,.099,.05,.067,x,y-.061,z,8);
  B.push(silk,new THREE.OctahedronGeometry(.063),x,y-.098,z);
  B.cyl(brass,.044,.044,.037,x,y-.176,z,8);
  for(let i=-2;i<3;i++){
    const len=.196+.024*Math.cos(i*1.8);
    B.cyl(silk,.01,.014,len,x+.021*i,y-.17-len,z+.008*Math.sin(i),5,{rz:i*.039});
  }
  halos.push([x,y+.396,z+.09,1.35]);
}

// Snow on the rails and beyond the travelled way only. Its RNG is isolated
// from the street seed, so the existing doors and walking paths don't move.
function snowDrifts(B,M,plaza,len,south){
  const r=rng(17037);
  function bank(x,z,rx,rz,ry){
    B.sph(M.snow,1,x,-.035,z,{sx:rx,sy:ry,sz:rz,seg:8,rings:4});
  }
  for(const k of [-1,1]){
    B.box(M.snow,.54,.095,south,k*(HW+.08),.922,south*.5);
    for(let j=0;j<14;j++)bank(k*(4.83+r()*.18),.65+j*1.25,.44+r()*.33,1.04+r()*.53,.13+r()*.25);
    for(let j=0;j<10;j++)bank(k*(4.88+r()*.17),-len*(j+.45)/10,.23+r()*.2,1.25+r()*.38,.086+r()*.15);
    for(let j=0;j<9;j++)bank(k*(2.69+r()*.3),2+j*1.88,.18+r()*.18,.66+r()*.84,.072+r()*.064);
    const span=(k<0?3:2)*9.1;
    for(const sign of [-1,1])for(let j=0;j<(k<0?11:7);j++){
      bank(k*(13.6+span*(j+.5)/(k<0?11:7)),plaza.z+sign*(4.91+r()*.13),1.28+r()*.48,.33+r()*.18,.12+r()*.14);
    }
    for(let j=0;j<8;j++){
      const a=.94+j*.087;
      bank(k*Math.cos(a)*11.55,plaza.z-11.55*Math.sin(a),1.06+r()*.36,.72+r()*.3,.25+r()*.28);
    }
  }
  B.box(M.snow,HW*2+.74,.096,.64,0,.923,south);
}

// Angled crystal facets pick up the sky and sunset as visitors walk round the well.
function iceBloom(B,M,halos,pz){
  const heart=M.glow('#b2f4ff',1.16);
  B.push(M.ice,new THREE.TorusGeometry(2.37,.092,5,40),0,.624,pz,Math.PI/2);
  B.push(M.snow,new THREE.TorusGeometry(1.055,.052,5,26),0,2.25,pz,Math.PI/2);
  B.push(M.ice,new THREE.OctahedronGeometry(1),0,3.74,pz,0,.48,0,.43,.82,.43);
  for(let i=0;i<6;i++){
    const a=i*Math.PI/3, u=Math.sin(a),v=Math.cos(a),size=i%2?.49:.68;
    const gem=new THREE.OctahedronGeometry(1);
    gem.scale(.176,size,.176);gem.rotateZ(-.76);gem.rotateY(a-Math.PI/2);
    B.push(M.ice,gem,u*.432,3.35,pz+v*.432);
    B.push(heart,new THREE.OctahedronGeometry(.085),u*.848,3.85,pz+v*.848,0,a,0,.53,1.42,.53);
  }
  B.push(heart,new THREE.OctahedronGeometry(.116),0,4.71,pz,0,.32,0,.54,1,.54);
  halos.push([0,3.7,pz,1.68],[0,4.72,pz,.8]);
}

export function buildStreet({ scene, M, S, T, projects, street, lite }) {
  lite47 = !!lite;
  const plan = planStreet(projects.slice(0,6)), { len, plaza } = plan, r = rng(20261201), B = new Batch(), G = new Batch(), halos = [], blocks = [], sites = [];
  const root = new THREE.Group(); scene.add(root);

  /* ----- the buildings ----- */
  const doorZ = [[], []];
  for (const lot of plan.lots) {
    const s = buildProject(S, lot.p, lot.i, lot.w, DEPTH); s.side = lot.side;
    s.group.position.set(lot.side ? HW : -HW, 0, lot.z); s.group.rotation.y = lot.side ? -Math.PI / 2 : Math.PI / 2; s.group.updateMatrixWorld(true); root.add(s.group);
    const w2l = v => s.group.localToWorld(v); s.doorW = w2l(new THREE.Vector3(s.door[0], 0, s.door[1])); s.hit.userData.site = s;
    { const fx = lot.side ? HW : -HW, fz = (s.doorW.z + lot.z) / 2; s.yaw = Math.atan2(-(fx - s.doorW.x), -(fz - s.doorW.z)); }      // at the door the visitor is turned a little toward the middle of the front, so the sign and the picture are in view
    for (const h of s.halos) { const v = w2l(new THREE.Vector3(h[0], h[1], h[2])); halos.push([v.x, v.y, v.z, h[3]]); }
    for (const b of s.blocks) { const v = w2l(new THREE.Vector3(b[0], 0, b[1])); blocks.push({ x: v.x, z: v.z, r: b[2] }); }
    doorZ[lot.side].push(s.doorW.z + .31 * ((s.doorW.z + lot.z) / 2 - s.doorW.z)); sites.push(s);      // where the visitor's line of sight from the door stop crosses the kerb: no post or trunk may stand there
  }
  // The two shorter lanes meet at the light well. Local +z faces the street.
  const wings=[{k:-1,n:3},{k:1,n:2}];
  for (const {k,n} of wings) {
    const start=13.6, span=n*9.1, end=start+span;
    for(let j=0;j<2*n+(k>0?1:0);j++){
      const i=(k<0?6:12)+j, p=projects[i], north=j%2===0, cap=j===2*n;
      const x=k*(cap?end:start+(Math.floor(j/2)+.5)*9.1), z=plaza.z+(cap?0:north?-HW:HW);
      const b=buildProject(S,p,i,cap?2*HW:9.1,DEPTH);
      b.side=north?0:1; b.wing=k; b.group.position.set(x,0,z);
      b.group.rotation.y=cap?-Math.PI/2:north?0:Math.PI; root.add(b.group); b.group.updateMatrixWorld(true);
      const world=v=>b.group.localToWorld(v);
      b.doorW=world(new THREE.Vector3(b.door[0],0,3)); b.hit.userData.site=b;
      b.yaw=Math.atan2(b.doorW.x-x,b.doorW.z-z);
      for(const [hx,hy,hz,rad] of b.halos){const v=world(new THREE.Vector3(hx,hy,hz));halos.push([v.x,v.y,v.z,rad])}
      for(const [bx,bz,rad] of b.blocks){const v=world(new THREE.Vector3(bx,0,bz));blocks.push({x:v.x,z:v.z,r:rad})}
      sites.push(b)
    }
    const L=end-8, cx=k*(8+L/2), pz=plaza.z;
    G.sheet(M.cobble,L,5,cx,0,pz,{tile:1.7});
    for(const a of [-1,1]){
      G.sheet(M.flag,L,HW-2.5,cx,0,pz+a*(HW+2.5)/2,{tile:2.4});
      G.box(M.stone('#ab9b8d'),L,.035,.18,cx,-.012,pz+2.5*a,{tile:1.2});
      for(let j=0;j<n;j++){
        const x=k*(start+9.1*j), z=pz+a*3.7;
        if((j%2)===(a>0?1:0))lamp(B,M,halos,blocks,x,z);
        else streetTree(B,G,M,blocks,x,z,r)
      }
    }
    if(k<0){
      B.box(M.frozen('#d7f6ff'),.45,.9,HW*2,-end,0,pz,{tile:1.3});
      bench(B,M,blocks,-end+.82,pz,Math.PI/2);
      for(const a of [-1,1])lamp(B,M,halos,blocks,-end+.55,pz+3.7*a);
    }
    for(let j=0;j<n*2;j++){
      const x=k*(start+2+j*4.55), w=[];
      for(let h=0;h<=16;h++){
        const d=(h-8)/8,y=4.75+.97*d*d,z=pz+d*HW;
        w.push(new THREE.Vector3(x,y,z));
        if(h%2){B.sph(M.glow('#ffda98',3),.068,x,y-.06,z,{seg:6,rings:4});halos.push([x,y-.06,z,.75])}
      }
      root.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(w),new THREE.LineBasicMaterial({color:'#32251f'})))
    }
  }
  // Leave room for a portrait phone to see the full sign and window.
  for (const b of sites) {
    b.approach=b.group.localToWorld(new THREE.Vector3(b.door[0]*.15,0,b.style==='marquee'?7.25:5.65));
    b.yaw=Math.atan2(b.approach.x-b.group.position.x,b.approach.z-b.group.position.z);
    b.pitch={marquee:.345,terrace:.18,gallery:.19,gable:.328}[b.style]
  }
  const clearOfDoors = (side, z, pad = 1.5) => doorZ[side].every(d => Math.abs(d - z) > pad);
  const inGarden = (side, z) => plan.gardens.some(g => g.side === side && z <= g.z0 && z >= g.z1);

  /* ----- ground ----- */
  const zS = APRON, zN = -len - 1, L = zS - zN, zc = (zS + zN) / 2, lane = 2.5;
  G.sheet(M.cobble, lane * 2, L, 0, 0, zc, { tile: 1.7 });
  for (const k of [-1, 1]) { G.sheet(M.flag, HW - lane, L, k * (HW + lane) / 2, 0, zc, { tile: 2.4, u0: k * .31 }); G.box(M.stone('#8f877c'), .22, .03, L, k * lane, -.012, zc, { tile: 1.2 }); }
  const disc = new THREE.CircleGeometry(plaza.r, 56); { const uv = disc.attributes.uv, pos = disc.attributes.position; for (let i = 0; i < uv.count; i++) uv.setXY(i, pos.getX(i) / 2.6, pos.getY(i) / 2.6); }
  G.push(M.cobblePlaza, disc, plaza.x, .012, plaza.z, -Math.PI / 2, 0, 0);
  const ring = new THREE.RingGeometry(plaza.r - 1.6, plaza.r, 56, 1); { const uv = ring.attributes.uv, pos = ring.attributes.position; for (let i = 0; i < uv.count; i++) uv.setXY(i, pos.getX(i) / 2.4, pos.getY(i) / 2.4); }
  G.push(M.flagPlaza, ring, plaza.x, .02, plaza.z, -Math.PI / 2, 0, 0);
  const lawn = new THREE.CircleGeometry(420, 48); { const uv = lawn.attributes.uv, pos = lawn.attributes.position; for (let i = 0; i < uv.count; i++) uv.setXY(i, pos.getX(i) / 7, pos.getY(i) / 7); }
  G.push(M.grass, lawn, 0, -1.25, zc, -Math.PI / 2, 0, 0);

  G.sheet(M.grass,145,65,0,-.08,-30,{tile:6});
  G.sheet(M.water,165,25,0,-.76,14.9);
  G.sheet(M.water,110,38,0,-.07,plaza.z-28,{tile:5});
  const spark=M.glow('#ffc980',1.12);
  for(let j=0;j<260;j++){const z=3+r()*22,x=(r()-.5)*85;
    G.sheet(spark,.12+r()*1.42,r()*.042+.014,x,-.743,z)}
  for(let j=0;j<140;j++)G.sheet(spark,.1+r()*1.7,r()*.069+.01,(r()-.5)*14,-.06,plaza.z-12-r()*18);
  /* ----- the gate at the south end, carrying the street's name ----- */
  const gz = 3.2, gx = 3.55, gh = 4.7;
  for (const k of [-1, 1]) { B.box(M.frozen('#adf5ff'), .7, .9, .7, k * gx, 0, gz, { tile: 1.4 }); B.cyl(M.dark, .08, .1, gh - .9, k * gx, .9, gz, 10); B.sph(M.dark, .14, k * gx, gh + .12, gz); blocks.push({ x: k * gx, z: gz, r: .55 });
    B.push(M.dark, new THREE.TorusGeometry(.5, .025, 6, 16, Math.PI / 2), k * (gx - .5), gh - 1.35, gz, 0, 0, k > 0 ? Math.PI / 2 : 0); }
  const title = street.title.toUpperCase(), bw = gx * 2 - .5, bh = .92;
  const gt = canvasTex(canvas(1024, Math.round(1024 * bh / bw), (x, W, H) => { x.fillStyle = '#10354c'; x.fillRect(0, 0, W, H); x.strokeStyle = '#f1dcae'; x.lineWidth = 5; x.strokeRect(12, 12, W - 24, H - 24); x.lineWidth = 2; x.strokeRect(22, 22, W - 44, H - 44); x.fillStyle = '#f6e7c4'; x.textAlign = 'center'; x.textBaseline = 'middle';
    let size = H * .62; for (;;) { x.font = fontCSS('caps', size); const tw = [...title].reduce((a, ch) => a + x.measureText(ch).width, 0) + size * .14 * (title.length - 1); if (tw < W - 110 || size < 14) break; size -= 2; } spaced(x, title, W / 2, H / 2 + size * .06, size * .14); }));
  const gm = M.sign(gt, .5); B.box(M.dark, bw + .1, bh + .1, .08, 0, gh - 1.0, gz); B.panel(gm, bw, bh, 0, gh - .95, gz + .045); B.panel(gm, bw, bh, 0, gh - .95, gz - .045, { ry: Math.PI });
  B.box(M.dark, .02, .5, .02, 0, gh - 1.5, gz); B.box(M.glow('#ffd9a0', 3.4), .2, .28, .2, 0, gh - 1.78, gz); B.box(M.dark, .24, .04, .24, 0, gh - 1.5, gz); halos.push([0, gh - 1.64, gz, 2.2]); pool(B, M, 0, gz, 3, 3, '#ffb060', .36);
  B.box(M.snow,bw+.14,.085,.18,0,gh+.012,gz);
  for (const k of [-1, 1]){
    gooseSpot(k*2.2);
    const x=k*2.69;
    B.box(M.dark,.08,.08,.68,x,gh-1.04,gz+.23);
    silkLantern(B,M,halos,x,gh-1.04,gz+.49,k);
    for (let j=0;j<5;j++){
      const len=.125+.074*(1+Math.cos(j*2.9+k));
      B.cyl(M.ice,.038,.004,len,k*(1.68+j*.126),gh-1.003-len,gz+.029,5);
    }
  }
  // Timber posts, jade dancheong bands and swept, snow-covered roof of the gate.
  const timber=M.paint('#793228'),jade=M.paint('#15716d'),tile=M.paint('#16395c'),gold=M.glow('#ffbe60',1.45);
  for(const k of [-1,1]){
    const x=k*gx;
    B.cyl(timber,.135,.18,3.63,x,.84,gz,12);
    B.cyl(M.ice,.27,.3,.3,x,.77,gz,12);
    for(const y of [1.05,3.33,3.48,4.47])B.cyl(M.brass(),.182,.187,.064,x,y,gz,12);
    B.box(jade,.54,.2,.94,x,gh-.18,gz);
    B.box(timber,.8,.12,1.12,x,gh+.01,gz);
    B.box(gold,.54,.032,.975,x,gh-.04,gz)
  }
  const roofY=x=>gh+.16+.58*Math.pow(Math.abs(x)/4.6,3.8);
  for(let i=-18;i<18;i++){
    const x=(i+.5)*.255,a=roofY(x-.128),b=roofY(x+.128),h=(a+b)/2,rz=Math.atan2(b-a,.255);
    const width=Math.hypot(.255,b-a)+.01;
    B.box(jade,width,.125,1.22,x,h-.105,gz,{rz});
    B.box(timber,width,.08,1.34,x,h+.02,gz,{rz});
    B.box(gold,width,.022,1.36,x,h+.095,gz,{rz});
    for(const k of [-1,1]){
      B.box(tile,width,.14,.914,x,h+.195,gz+k*.39,{rz,rx:k*.44});
      B.box(M.snow,width,.09,.923,x,h+.312,gz+k*.39,{rz,rx:k*.44});
      B.cyl(tile,.094,.094,.94,x,h-.272,gz+k*.423,8,{rx:Math.PI*.5+k*.44});
      B.sph(M.brass(),.041,x,h+.456-.402,gz+k*.854,{seg:6,rings:4});
    }
    B.box(tile,width,.135,.22,x,h+.49,gz,{rz});
    B.box(M.snow,width,.086,.25,x,h+.62,gz,{rz})
  }
  // Cut-ice markers guide the visitor across the bridge without narrowing the path.
  for(const k of [-1,1]){
    for(let n=0;n<5;n++){
      const z=5.1+n*2.94,x=k*2.51;
      B.box(M.frozen('#cdf6ff'),.33,.54,.33,x,0,z,{tile:1.3});
      blocks.push({x,z,r:.18});
      B.box(M.brass(),.362,.05,.362,x,.54,z);
      B.sph(M.glow('#ffb74e',1.83),.147,x,.717,z,{seg:10,rings:6});
      B.cyl(M.snow,.043,.122,.064,x,.826,z,10);
      halos.push([x,.705,z,1.87]);pool(B,M,x,z,2.13,2.8,'#ffb45c',.52)
    }
  }

  function gooseSpot(x) { for (const dz of [.4, -.4]) { B.box(M.dark, .03, .03, .4, x, gh + .08, gz + dz / 2); B.sph(M.glow('#ffe3b0', 3), .05, x, gh + .04, gz + dz, { seg: 6, rings: 4 }); } }

  /* ----- walls and hedges that close the south end, with trees behind ----- */
  const wallM=M.frozen('#c6f3ff');
  for(const k of [-1,1]){
    const x=k*(HW+.08);
    B.box(wallM,.45,1.35,zS,x,-1,zS/2,{tile:1.2});
    B.box(M.sill,.5,.09,zS,x,.84,zS/2);
    for(let z=.2;z<zS;z+=.58)B.cyl(M.dark,.042,.06,.55,x,.32,z,6);
    for(let z=2;z<zS;z+=5){
      B.box(wallM,.62,1,.62,x,0,z,{tile:1.25});
      B.box(M.sill,.72,.12,.72,x,1,z);
      lamp(B,M,halos,blocks,x,z,{h:3.34})
    }
    planter(B,M,blocks,k*(HW-.75),zS-1.2,1.1,1.1,r);
    for(let j=0;j<9;j++)tree(B,M,k*(8+j*3),-r()*4+1.7,r,{h:6+r()*7,crown:2.45,hue:j%3?.28:.10})
  }
  B.box(wallM,HW*2+.6,.84,.5,0,0,zS,{tile:1.25});
  B.box(M.sill,HW*2+.7,.09,.6,0,.84,zS);

  for (const side of [0, 1]) {
    const lots = plan.lots.filter(l => l.side === side); if (!lots.length) continue; const k = side ? 1 : -1, last = lots[lots.length - 1], ends = [[.0, 1]]; if (Math.abs(last.z0 - last.w + len) < .05) ends.push([-len, -1]);
    for (const [z, f] of ends) {
      for (const dx of [2.3, 5.4]) { const x = k * (HW + dx), y = 4.75; B.panel(S.pane(r, dx < 3), .95, 1.6, x, y, z + f * .03, { ry: f > 0 ? 0 : Math.PI }); B.box(M.cream, 1.09, .07, .08, x, y - .07, z + f * .04); B.box(M.cream, 1.09, .07, .08, x, y + 1.6, z + f * .04); for (const e of [-1, 1]) B.box(M.cream, .07, 1.74, .08, x + e * .51, y - .07, z + f * .04); B.box(M.cream, .95, .05, .09, x, y + .78, z + f * .04); B.box(M.sill, 1.3, .09, .26, x, y - .16, z + f * .1); }
      tree(B, M, k * (HW + 3.6), z + f * 2.25, r, { h: 6.8, crown: 2.5, hue: f > 0 ? .1 : .28 });
    }
  }

  /* ----- gardens where a side has no building ----- */
  for (const g of plan.gardens) {
    const k = g.side ? 1 : -1, gl = g.z0 - g.z1, gzc = (g.z0 + g.z1) / 2, x0 = k * (HW + .2);
    B.box(wallM, .4, .7, gl, x0, 0, gzc, { tile: 1.6 }); B.box(M.sill, .5, .08, gl, x0, .7, gzc); hedge(B, M, .9, 1.25, gl - .3, k * (HW + .9), 0, gzc, r);
    G.sheet(M.grass, DEPTH + 4, gl, k * (HW + 1.3 + (DEPTH + 4) / 2), .03, gzc, { tile: 5 });
    if (plan.lots.some(l => l.side === g.side)) B.box(M.brick('#dcc7a2'), DEPTH, 3.4, .3, k * (HW + DEPTH / 2), 0, g.z0 - .15, { tile: 2.2 });       // the neighbour's garden wall
    const n = Math.max(1, Math.round(gl / 4.2)); for (let i = 0; i < n; i++) { const z = g.z0 - (i + .5) * gl / n; tree(B, M, k * (HW + 3 + r() * 2.5), z + (r() - .5), r, { h: 5.5 + r() * 2, crown: 2.2 + r() * .6, hue: [.11, .27, .3, .09][(r() * 4) | 0] }); if (gl > 5) tree(B, M, k * (HW + 7.5 + r() * 3), z + (r() - .5) * 3, r, { h: 6.5 + r() * 2, crown: 2.6, hue: .28 }); }
    if (gl > 3.4) bench(B, M, blocks, k * (HW - .55), gzc, k > 0 ? -Math.PI / 2 : Math.PI / 2);
    if (gl > 6) for (const dz of [-1, 1]) planter(B, M, blocks, k * (HW - .7), gzc + dz * Math.min(2.6, gl / 2 - 1), 1.5, .7, r);
  }

  /* ----- lamps, trees, benches and planters along the kerbs ----- */
  const kerb = lane + .62;                                 // lamps and trees stand where two buildings meet, so no front is hidden behind a post
  const nudge = (side, z, pad) => { for (let n = 0; n < 9; n++) for (const sg of [1, -1]) { const zz = z + sg * n * .5; if (zz < 1 && zz > -len - 1.2 && clearOfDoors(side, zz, pad)) return zz; } return z; };      // an end post may step out past the last front rather than stand before a sign
  for (const side of [0, 1]) {
    const k = side ? 1 : -1, mine = plan.lots.filter(l => l.side === side), bounds = [0, ...mine.map(l => l.z0 - l.w)]; if (bounds[bounds.length - 1] > -len + .5) bounds.push(-len);
    bounds.forEach((bz, j) => { const z = Math.max(-len + .9, Math.min(-.9, bz)); if ((j + side) % 2 === 0) lamp(B, M, halos, blocks, k * kerb, nudge(side, z, 1.45)); else streetTree(B, G, M, blocks, k * (kerb - .05), nudge(side, z, 1.6), r); });
    mine.forEach((l, j) => { if ((j + side) % 2 === 0 && clearOfDoors(side, l.z, 2) && blocks.every(q => Math.hypot(q.x - k * (kerb + .05), q.z - l.z) > 1.6)) planter(B, M, blocks, k * (kerb + .05), l.z, .7, 1.5, r); });
  }
  if (sites.length > 2) { const s = sites[Math.min(2, sites.length - 1)], k = s.side ? 1 : -1, z = s.doorW.z + (s.door[0] > 0 === !!s.side ? -1 : 1) * 2.6 * (s.side ? 1 : -1); if (clearOfDoors(s.side, z, 1.4) && blocks.every(b => Math.hypot(b.x - k * (HW - .42), b.z - z) > 1)) bike(B, M, blocks, k * (HW - .42), z, s.side ? .15 : Math.PI - .15, '#2f6f8f'); }

  /* ----- strings of lights across the lane ----- */
  const bulbM = M.glow('#ffdc9c', 3.6), wire = [], top = 5.6; let prev = null, i = 0;
  for (let z = -1.6; z > -len + .8; z -= 3.3, i++) {
    const side = i % 2, k = side ? 1 : -1, here = new THREE.Vector3(k * (HW - .08), top + (i % 3) * .12, z);
    if (inGarden(side, z) || !plan.lots.some(l => l.side === side)) { here.x = k * (HW + .4); B.cyl(M.dark, .05, .07, top + .3, here.x, 0, z, 8); }
    if (prev) { const n = Math.round(prev.distanceTo(here) / .62), sag = .75; for (let j = 0; j <= n; j++) { const t = j / n, p = prev.clone().lerp(here, t); p.y -= sag * 4 * t * (1 - t); wire.push(p); if (j > 0 && j < n) { B.sph(bulbM, .055, p.x, p.y - .07, p.z, { seg: 6, rings: 4 }); if (j % 2) halos.push([p.x, p.y - .07, p.z, .62]); } } }
    prev = here;
  }
  if (wire.length) { const lg = new THREE.BufferGeometry().setFromPoints(wire); root.add(new THREE.Line(lg, new THREE.LineBasicMaterial({ color: '#15171a' }))); }

  /* ----- the little square at the north end: fountain, benches, a ring wall ----- */
  const px = plaza.x, pz = plaza.z, PR = plaza.r, st = M.ice, st2 = M.frozen('#acdcff');
  B.cyl(st2, 2.5, 2.6, .16, px, 0, pz, 32); B.cyl(st, 2.4, 2.46, .4, px, .16, pz, 32); B.cyl(st2, 2.56, 2.5, .1, px, .5, pz, 32); B.cyl(M.water, 2.25, 2.25, .02, px, .585, pz, 32);
  B.cyl(st, .3, .42, .5, px, .5, pz, 12); B.cyl(st2, .22, .3, .95, px, 1.0, pz, 12); B.cyl(st, 1.05, .28, .28, px, 1.9, pz, 24); B.cyl(st2, 1.1, 1.05, .06, px, 2.18, pz, 24); B.cyl(M.water, .96, .96, .02, px, 2.225, pz, 24);
  B.cyl(st, .1, .16, .55, px, 2.2, pz, 8); B.sph(st2, .19, px, 2.9, pz, { seg: 14, rings: 10 }); B.cyl(M.jet, .012, .05, .5, px, 3.05, pz, 6);
  blocks.push({ x: px, z: pz, r: 2.85 }); pool(B, M, px, pz, 5.5, 5.5, '#ffb873', .16);
  for (let a = 0; a < 40; a++) { const ang = (a + .5) / 40 * 6.283, x = px + Math.sin(ang) * (PR + .2), z = pz + Math.cos(ang) * (PR + .2); if ((z > pz && Math.abs(x) < HW + .5)||Math.abs(z-pz)<HW+1) continue; const seg = 6.283 * (PR + .2) / 40 + .06; B.box(wallM, seg, .75, .4, x, 0, z, { ry: ang, tile: 1.6 }); B.box(M.sill, seg, .08, .5, x, .75, z, { ry: ang }); if (a % 2) hedge(B, M, seg * 2, 1.3, .8, px + Math.sin(ang) * (PR + .95), 0, pz + Math.cos(ang) * (PR + .95), r, ang); }
  for (const ang of [2.54,-2.54]) { const x = px + Math.sin(ang) * (PR - 1.0), z = pz + Math.cos(ang) * (PR - 1.0); bench(B, M, blocks, x, z, ang + Math.PI); }
  for (const ang of [.82,-.82,2.28,-2.28,2.84,-2.84]) lamp(B, M, halos, blocks, px + Math.sin(ang) * (PR - .9), pz + Math.cos(ang) * (PR - .9));
  for (const ang of [.93,-.93,2.22,-2.22]) streetTree(B, G, M, blocks, px + Math.sin(ang) * (PR - 2.2), pz + Math.cos(ang) * (PR - 2.2), r);

  /* ----- trees all round, so nothing behind the street is bare ----- */
  const far = lite ? 34 : 60;
  for (let n = 0; n < far; n++) {
    const a = r() * 6.283, zone = r(); let x, z;
    if (zone < .5) { const k = r() < .5 ? -1 : 1; x = k * (HW + DEPTH + 2 + r() * 20); z = zS + 12 - r() * (len + 46); }
    else if (zone < .75) { x = (r() - .5) * 50; z = zS + 3 + r() * 16; if (Math.abs(x) < HW + 1.5) x += Math.sign(x || 1) * (HW + 2); }
    else { const rr = PR + 3 + r() * 18; x = px + Math.sin(a) * rr; z = pz + Math.cos(a) * rr; if (z > pz && Math.abs(x) < HW + DEPTH + 1) continue; }
    if (Math.abs(z-pz)<14.5 || (z<pz && Math.abs(x)<11) || (z>2 && z<26))continue;
    tree(B, M, x, z, r, { h: 6 + r() * 4.5, crown: 2.4 + r() * 1.4, hue: [.27, .3, .25, .11, .09, .31][(r() * 6) | 0], y: -.1 });
  }

  // Amber navigation boards at both forks and a little glowing crystal on the fountain.
  for(const k of [-1,1]){
    const x=5.6*k,z=pz+5.4;
    B.cyl(M.dark,.052,.09,3.5,x,0,z,10); blocks.push({x,z,r:.16});
    B.sph(M.glow('#ffdfa3',2.9),.145,x,3.5,z);halos.push([x,3.5,z,1.7]);
    const board=canvasTex(canvas(768,170,(c,w,h)=>{
      c.fillStyle='#182e34'; c.fillRect(0,0,w,h); c.strokeStyle=c.fillStyle='#ffe6b9'; c.lineWidth=5;c.strokeRect(10,10,w-20,h-20); c.font='bold 78px sans-serif';c.textAlign='center';c.fillText(k<0?'West Lane  07–12':'East Lane  13–17',384,111)
    }));
    B.box(M.dark,2.94,.67,.11,x,2.44,z);
    for(const a of [-1,1])B.panel(M.sign(board,.7),2.9,.64,x,2.46,z+a*.064,{ry:a<0?Math.PI:0})
  }
  iceBloom(B,M,halos,pz);
  // Smaller crystal clusters at water level and a necklace of lantern-light.
  for(let i=0;i<24;i++){
    const a=i*Math.PI/12,u=Math.sin(a),v=Math.cos(a);
    const x=1.54*u,z=pz+1.54*v;
    const h=.37+.17*Math.cos(a*8)+.075*Math.sin(3*a);
    B.cyl(M.ice,.138,.183,h,x,.59,z,6);
    B.cyl(M.ice,0,.138,.16,x,.59+h,z,6);
    B.sph(M.glow('#ffd798',1.75),.052,2.31*u,.698,pz+2.31*v,{seg:7,rings:4});
    if(i%3===0)halos.push([2.31*u,.72,pz+2.31*v,1.16])
  }
  B.cyl(M.glow('#79eaff',.93),2.26,2.26,.019,0,.599,pz,40);
  B.cyl(M.glow('#93faff',1.21),.956,.956,.018,0,2.244,pz,28);
  for(let j=0;j<26;j++){
   const a=j*Math.PI/13,x=Math.sin(a)*1.055,z=pz+Math.cos(a)*1.055,h=.29+.18*Math.sin(a*7);
   B.cyl(M.ice,.047,.003,h,x,2.215-h,z,5)
  }
  snowDrifts(B,M,plaza,len,zS);
  for(let j=0;j<35;j++){
    const x=(j%2?1:-1)*(9+r()*45),z=pz-15-r()*14,h=3+r()*7;
    B.cyl(M.paint('#493834'),.1,.23,h*.55,x,-1,z,6);
    for(let a=0;a<4;a++){
      const skirt=h*(.26-.037*a),y=h*(.12+.16*a);
      B.cyl(M.paint(['#18363d','#214345','#2c5055','#3a5c61'][a]),0,skirt,h*.46,x,y,z,8);
      B.cyl(M.snow,0,skirt*.8,h*.362,x,y+h*.112,z,8);
    }
  }
  // Balance the low sun with a visible silhouette of the mountain range.
  for(const layer of [0,1]){
    const pos=[],ind=[],cols=[],c=new THREE.Color(),N=184;
    for(let i=0;i<=N;i++){
      const a=2*Math.PI*i/N,rad=120+layer*82;
      const ht=.085+.04*Math.cos(9*a+.6)+.051*Math.sin(5*a+layer)+.019*Math.sin(23*a+layer)+r()*.014;
      const boost=Math.min(1,Math.abs(a-Math.PI-.13)*2.8);
      const h=rad*(.003+boost*(ht+.025+layer*.072));
      const x=Math.sin(a)*rad,z=zc+Math.cos(a)*rad;
      pos.push(x,-2,z,x,h,z);
      c.set(layer?'#8d899e':'#4b596b').multiplyScalar(.94+Math.sin(i)*.05);
      cols.push(c.r*.5,c.g*.6,c.b*.73);
      c.lerp(M.snow.color,Math.max(0,Math.min(.68,(h/rad-.088-layer*.061)*6.3)));
      cols.push(c.r,c.g,c.b);
      if(i){const k=i*2;ind.push(k-2,k-1,k,k,k-1,k+1)}
    }
    const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('color',new THREE.Float32BufferAttribute(cols,3));g.setIndex(ind);g.computeVertexNormals();
    root.add(new THREE.Mesh(g,new THREE.MeshBasicMaterial({side:THREE.DoubleSide,vertexColors:true})))
  }
  /* ----- hills on the horizon ----- */
  { const seg = 72, rings = [70, 110, 165, 240, 330], pos = [], col = [], idx = [], c = new THREE.Color();
    const hgt = (a, k) => [0, 5, 13, 9, 0][k] * (1 + .55 * Math.sin(a * 3 + 1.3) + .35 * Math.sin(a * 7 + .4) + .2 * Math.sin(a * 13));
    for (let k = 0; k < rings.length; k++) for (let s = 0; s <= seg; s++) { const a = s / seg * 6.283; pos.push(Math.sin(a) * rings[k], hgt(a, k) - .5, zc + Math.cos(a) * rings[k]); c.setHSL(.58 + .03 * Math.sin(a * 5), .46, .28 + k * .032 + .03 * Math.sin(a * 9)); col.push(c.r, c.g, c.b); }
    for (let k = 0; k < rings.length - 1; k++) for (let s = 0; s < seg; s++) { const a = k * (seg + 1) + s, b = a + seg + 1; idx.push(a, b, a + 1, b, b + 1, a + 1); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.setIndex(idx); g.computeVertexNormals();
    const hills = new THREE.Mesh(g, new THREE.MeshLambertMaterial({ vertexColors: true })); root.add(hills); }

  G.build(root, { cast: false }); B.build(root);
  return { root, plan, sites, blocks, halos, len, plaza, spawn: { x: 0, z: zS - 2.55, yaw: 0 }, south: zS - 1.3 };
}

/* Is a point somewhere the visitor may stand? If not, the nearest point that is. */
export function constrain(pos, st) {
  const cx = HW - .62, z0 = -st.len - 1.5, z1 = st.south, p = st.plaza, pr = p.r - .85;
  const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
  const d=Math.hypot(pos.x,pos.z-p.z)||.001, f=Math.min(1,pr/d);
  let nearest=Infinity, nx=pos.x, nz=pos.z;
  function test(x,z){const d=(x-pos.x)**2+(z-pos.z)**2; if(d<nearest){nearest=d;nx=x;nz=z}}
  test(clamp(pos.x,-cx,cx),clamp(pos.z,z0,z1));test(clamp(pos.x,-40.2,31.12),clamp(pos.z,p.z-cx,p.z+cx));test(pos.x*f,p.z+(pos.z-p.z)*f);
  pos.x=nx;pos.z=nz;
  for (const b of st.blocks) { const ex = pos.x - b.x, ez = pos.z - b.z, e = Math.hypot(ex, ez), min = b.r + .32; if (e < min && e > 1e-4) { pos.x = b.x + ex / e * min; pos.z = b.z + ez / e * min; } }
  return pos;
}
