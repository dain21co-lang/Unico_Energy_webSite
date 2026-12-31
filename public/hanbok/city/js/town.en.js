/* Walkable City, street edition: the engine.
   createTown() takes a canvas and the rows of the list and returns a small street you can walk: renderer, sky and
   light, the buildings, first-person controls for keyboard, mouse and touch, walking to a tapped building, and a
   callback when the visitor stands at a door. It knows nothing about the page around it, so the same file runs
   inside plain HTML, React or anything else that can hand it a <canvas>. */
import * as THREE from '../vendor/three.module.min.js';
import { makeMats, flagTex, grainTex, glowTex } from './kit.js?v=frost1';
import { makeShared } from './buildings.js?v=frost1';
import { buildStreet, constrain, HW, DEPTH, APRON } from './street.en.js?v=frost1';
import {route} from './routes.js';
import { polarSky } from './polar-sky.js?v=frost1';
import { makePost } from './post.js?v=winter27a';
import {createResidents} from './citizens.js?v=winter27a';

const SUN_IN_SKY = new THREE.Vector3(-30, 23.3, -380).normalize();   // where the sun sits in the six sky pictures
const SKY_TURN = .055;                                                // the sky is turned so the low sun stands ahead and to the left of the lane
const FOG = '#6499cc';
const FONTS = [['DM Serif Display', 'dmserif', {}], ['Bebas Neue', 'bebas', {}], ['Pacifico', 'pacifico', {}], ['Manrope', 'manrope', { weight: '200 800' }]];

export async function createTown(o) {
  const canvas = o.canvas, lite = !!o.lite, reduced = !!o.reduced, base = o.base || './', V = o.version ? '?v=' + o.version : '';
  const progress = o.onProgress || (() => {}), onNear = o.onNear || (() => {}), onHover = o.onHover || (() => {}), onArrive = o.onArrive || (() => {});
  let disposed = false;
  const listeners = []; const on = (t, ev, fn, opt) => { t.addEventListener(ev, fn, opt); listeners.push(() => t.removeEventListener(ev, fn, opt)); };

  /* ---------- renderer ---------- */
  const soft = o.soft, renderer = soft ? null : new THREE.WebGLRenderer({ canvas, antialias: !!o.antialias, powerPreference: 'high-performance', stencil: false });      // phones smooth edges in the canvas itself; desktops use the FXAA pass in post.js
  let dpr = Math.min(window.devicePixelRatio || 1, (lite || o.phone) ? 1.5 : 1.75);
  if(!soft){renderer.setPixelRatio(dpr); renderer.outputColorSpace = THREE.SRGBColorSpace; renderer.toneMapping = THREE.AgXToneMapping; renderer.toneMappingExposure = 1.12;
  renderer.shadowMap.enabled = !lite;renderer.shadowMap.autoUpdate=false;renderer.shadowMap.needsUpdate=true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;}
  const scene = new THREE.Scene(); scene.background = new THREE.Color(FOG); scene.fog = new THREE.FogExp2(FOG, .0062);
  const camera = new THREE.PerspectiveCamera(66, 1, .08, 900); camera.rotation.order = 'YXZ';
  let post = (!lite && o.post !== false) ? makePost(renderer) : null;

  if(!soft)on(canvas, 'webglcontextlost', e => { e.preventDefault(); if (!disposed && o.onLost) o.onLost(); });

  /* ---------- fonts for the signs, pictures for the ground and walls, the sky ---------- */
  progress(.02);
  const fontsReady = Promise.race([Promise.all(FONTS.map(([fam, file, d]) => { try { const f = new FontFace(fam, `url(${base}fonts/${file}.woff2${V})`, d); document.fonts.add(f); return f.load().catch(() => null); } catch (e) { return null; } })), new Promise(r => setTimeout(r, 4000))]);
  const manager = new THREE.LoadingManager(), loaded = new Promise(r => { manager.onLoad = r; }); manager.onProgress = (u, n, t) => progress(.05 + .75 * n / t);
  const tl = new THREE.TextureLoader(manager), aniso = soft ? 1 : Math.min(lite ? 8 : 8, renderer.capabilities.getMaxAnisotropy());
  const tex = (name, srgb = true) => { const t = tl.load(`${base}tex/${name}.webp${V}`); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = aniso; if (srgb) t.colorSpace = THREE.SRGBColorSpace; return t; };
  const T = { brick: tex('brick'), stonewall: tex('stonewall'), rooftile: tex('rooftile'), planks: tex('planks'), cobble: tex('cobble'), brickN: lite ? null : tex('brick_nor', false), cobbleN: soft ? null : tex('cobble_nor', false) };
  const sky=polarSky(lite);
  scene.background=sky;scene.backgroundRotation.y=SKY_TURN;scene.environmentRotation.y=SKY_TURN;
  if(!soft){
    const pm=new THREE.PMREMGenerator(renderer);
    scene.environment=pm.fromCubemap(sky).texture;scene.environmentIntensity=.74;pm.dispose()
  }
  await Promise.all([fontsReady, loaded]);
  T.flag = flagTex(); T.grain = grainTex(); T.flag.anisotropy = T.grain.anisotropy = aniso;

  /* ---------- the street ---------- */
  const M = makeMats(T, lite), S = makeShared(M, lite); S.v = V;
  const st = buildStreet({ scene, M, S, T, projects: o.projects, street: o.street, lite }), sites = st.sites, hits = sites.map(s => s.hit);
  if (o.xmas) { try { const { addTree } = await import('./xmas.js'); addTree(scene, st.plaza, lite); } catch (e) { console.warn('xmas tree', e); } }
  progress(.92);

  /* ---------- light ---------- */
  const sunFlat = SUN_IN_SKY.clone().applyAxisAngle(new THREE.Vector3(0, 1, 0), SKY_TURN).setY(0).normalize(), elev = .40;
  const sunDir = new THREE.Vector3(sunFlat.x * Math.cos(elev), Math.sin(elev), sunFlat.z * Math.cos(elev));
  scene.add(new THREE.HemisphereLight('#a7d6ff', '#708cbf', .96));
  const mid = new THREE.Vector3(0, 0, (APRON - st.len - st.plaza.r * 2) / 2);
  const sun = new THREE.DirectionalLight('#e8edff', 1.45); sun.position.copy(mid).addScaledVector(sunDir, 140); sun.target.position.copy(mid); scene.add(sun, sun.target);
  const fill = new THREE.DirectionalLight('#c5e5ff', .7); fill.position.set(-sunFlat.x * 60 + 20, 55, -sunFlat.z * 60); scene.add(fill);
  if (!lite) {
    sun.castShadow = true; sun.shadow.mapSize.set(o.phone ? 1536 : 2048, o.phone ? 1536 : 2048); sun.shadow.bias = -.0004; sun.shadow.normalBias = .05; sun.updateMatrixWorld(); sun.target.updateMatrixWorld();
    const view = new THREE.Matrix4().lookAt(sun.position, mid, new THREE.Vector3(0, 1, 0)).setPosition(sun.position).invert(), b = new THREE.Box3(), v = new THREE.Vector3(), x = 46, z0 = APRON + 3, z1 = -st.len - st.plaza.r * 2 - 2;
    for (const cx of [-x, x]) for (const cy of [0, 15]) for (const cz of [z0, z1]) b.expandByPoint(v.set(cx, cy, cz).applyMatrix4(view));
    const c = sun.shadow.camera; c.left = b.min.x; c.right = b.max.x; c.bottom = b.min.y; c.top = b.max.y; c.near = Math.max(1, -b.max.z - 5); c.far = -b.min.z + 5; c.updateProjectionMatrix();
  }

  /* ---------- halos round every lamp and bulb: one draw call ---------- */
  const hp = new Float32Array(st.halos.length * 3), hs = new Float32Array(st.halos.length); st.halos.forEach((h, i) => { hp.set([h[0], h[1], h[2]], i * 3); hs[i] = h[3]; });
  const hg = new THREE.BufferGeometry(); hg.setAttribute('position', new THREE.BufferAttribute(hp, 3)); hg.setAttribute('size', new THREE.BufferAttribute(hs, 1));
  const haloM = new THREE.ShaderMaterial({ uniforms: { map: { value: glowTex() }, scale: { value: 500 }, tint: { value: new THREE.Color('#ffb060').multiplyScalar(post ? .55 : .5) } }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    vertexShader: 'attribute float size; uniform float scale; void main(){ vec4 mv = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * mv; gl_PointSize = min(size * scale / -mv.z, 420.0); }',
    fragmentShader: 'uniform sampler2D map; uniform vec3 tint; void main(){ gl_FragColor = vec4(tint, 1.0) * texture2D(map, gl_PointCoord).a; }' });
  const halos = new THREE.Points(hg, haloM); halos.frustumCulled = false; halos.renderOrder = 4; scene.add(halos);

  /* ---------- the visitor ---------- */
  const player = { pos: new THREE.Vector3(st.spawn.x, 0, st.spawn.z), yaw: st.spawn.yaw, pitch: 0 }, keys = {}, vel = new THREE.Vector2(), stick = { x: 0, y: 0 };
  let selected=null, sleeping=false, started = false, auto = null, face = null, near = null, hover = null, bob = 0, stuck = 0, idle = 0, look = null;
  const isTyping = e => /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName) || e.target.isContentEditable;
  on(window, 'keydown', e => { if (!started||sleeping||isTyping(e) || e.metaKey || e.ctrlKey || e.altKey) return; const k = e.key.toLowerCase(); keys[k] = true; if (started && ['w', 'a', 's', 'd', 'arrowup', 'arrowdown', 'arrowleft', 'arrowright'].includes(k)) { auto = null; face = null; force=2; if(k.startsWith("arrow")) e.preventDefault(); } });
  on(window, 'keyup', e => { keys[e.key.toLowerCase()] = false; });
  on(window, 'blur', () => { for (const k in keys) keys[k] = false; });
  const ray = new THREE.Raycaster(), ndc = new THREE.Vector2();
  const pick = (cx, cy) => { const r = canvas.getBoundingClientRect(); ndc.set((cx - r.left) / r.width * 2 - 1, -((cy - r.top) / r.height) * 2 + 1); ray.setFromCamera(ndc, camera); const h = ray.intersectObjects(hits, false)[0]; return h ? h.object.userData.site : null; };
  on(canvas, 'pointerdown', e => { if (!started) return; look = { id: e.pointerId, x: e.clientX, y: e.clientY, moved: 0 }; try { canvas.setPointerCapture(e.pointerId); } catch (err) {} canvas.classList.add('grabbing'); });
  on(canvas, 'pointermove', e => {
    if (!look || e.pointerId !== look.id) { if (started && e.pointerType === 'mouse') { const s = pick(e.clientX, e.clientY); if (s !== hover) { hover = s; canvas.style.cursor = s ? 'pointer' : ''; onHover(s); } } return; }
    const dx = e.clientX - look.x, dy = e.clientY - look.y; look.x = e.clientX; look.y = e.clientY; look.moved += Math.abs(dx) + Math.abs(dy);
    if (look.moved > 6){face=null; auto=null;hover=null;onHover(null)}
    const k = e.pointerType === 'touch' ? .0058 : .0042; player.yaw -= dx * k; player.pitch = Math.max(-1.1, Math.min(1.1, player.pitch - dy * k));     // drag right looks right, drag down looks down
  });
  const endLook = e => { if (!look || e.pointerId !== look.id) return; canvas.classList.remove('grabbing'); if (look.moved < 8 && e.type==='pointerup') { onHover(null);
      const s = pick(e.clientX,e.clientY);
      if (s) walkTo(s);
      else if(ray.ray.direction.y < -.06) {
        const v=ray.ray.at(-1.66/ray.ray.direction.y,new THREE.Vector3());
        if(v.distanceTo(player.pos)<29){
          constrain(v,st);walkTo({doorW:v,yaw:player.yaw,pitch:.055,ground:true})
        }
      }
    } look = null; };
  on(canvas,'pointerleave',()=>{hover=null;onHover(null)});on(canvas, 'pointerup', endLook); on(canvas, 'pointercancel', endLook);

  st.gate={doorW:new THREE.Vector3(0,0,st.spawn.z),yaw:0,pitch:.085,ground:true};
  st.center={doorW:new THREE.Vector3(0,0,st.plaza.z+6.6),yaw:0,pitch:.12,ground:true};
  // Face into either lane, leaving the visitor free to pick a door.
  for(const [name,side] of [['west',-1],['east',1]]){
   st[name]={doorW:new THREE.Vector3(side*13.4,0,st.plaza.z),yaw:-side*Math.PI/2,pitch:.115,ground:true};
  }
  st.sunset={doorW:new THREE.Vector3(0,0,st.plaza.z-6),yaw:.132,pitch:.075,ground:true};
  const siteOf = q => (typeof q === 'number' ? sites[q] : typeof q === 'string' ? sites.find(s => s.slug === q) : q) || null;
  function placeAt(s) { selected=s.project?s:null;player.pos.copy(s.approach||s.doorW); player.yaw = s.yaw; player.pitch = s.pitch??.265; vel.set(0, 0); auto = null; face = null; }
  function walkTo(q) {
    const s = siteOf(q); if (!s) return false;
    if (reduced) { placeAt(s); onArrive(s); resume(); return true; }                           // reduced motion: no camera ride, you are simply there
    force=2;selected=null;const path=route(player.pos,s.approach||s.doorW,st.plaza);
    auto = { site:s, path, k:0 }; face = null; stuck = 0; return true;
  }

  /* ---------- one step of the world ---------- */
  const lerpAngle = (a, b, t) => a + (((b - a) % 6.2832 + 9.4248) % 6.2832 - 3.1416) * t;
  function step(dt) {
    let f = 0, sd = 0, speed = 4.3;
    if (started) {
      f = (keys.w || keys.arrowup ? 1 : 0) - (keys.s || keys.arrowdown ? 1 : 0) + stick.y; sd = (keys.d ? 1 : 0) - (keys.a ? 1 : 0) + stick.x * .8;
      const turn = (keys.arrowleft ? 1 : 0) - (keys.arrowright ? 1 : 0); if (turn) player.yaw += turn * 2.0 * dt;
      if (keys.shift) speed = 7;
      if ((f || sd) && auto) auto = null;
    }
    let wx = 0, wz = 0;
    if (auto) {
      const t = auto.path[auto.k], dx = t.x - player.pos.x, dz = t.z - player.pos.z, dist = Math.hypot(dx, dz), last = auto.k === auto.path.length - 1;
      if (dist < (last ? .16 : .5)) { if (last) { const s = auto.site; auto = null; selected=s.project?s:null;player.pos.copy(s.approach||s.doorW);vel.set(0,0);face = { yaw: s.yaw, pitch:s.pitch??.265, t:0 }; onArrive(s); } else auto.k++; }
      else { const sp = Math.min(9.2,Math.max(2.35,dist*3.6),4.6+dist*.23); wx = dx / dist * sp; wz = dz / dist * sp; if (dist > .9 && (!last||dist>3)) player.yaw = lerpAngle(player.yaw, Math.atan2(-dx, -dz), 1 - Math.exp(-dt * 5)); player.pitch += (.08 - player.pitch) * (1 - Math.exp(-dt * 3)); }
    } else {
      const m = Math.hypot(f, sd); if (m > 1) { f /= m; sd /= m; }
      const sn = Math.sin(player.yaw), cs = Math.cos(player.yaw); wx = (-sn * f + cs * sd) * speed; wz = (-cs * f - sn * sd) * speed;
    }
    const k = 1 - Math.exp(-dt * (auto ? 14 : 9)); vel.x += (wx - vel.x) * k; vel.y += (wz - vel.y) * k;
    const before = player.pos.clone(); player.pos.x += vel.x * dt; player.pos.z += vel.y * dt; constrain(player.pos, st);
    const moved = before.distanceTo(player.pos), walking = moved > .004;
    if (auto) { stuck = moved < .01 ? stuck + dt : 0; if (stuck > 1.4) { const s = auto.site; placeAt(s); onArrive(s); } }
    if (face) { face.t += dt; const e = 1 - Math.exp(-dt * 5); player.yaw = lerpAngle(player.yaw, face.yaw, e); player.pitch += (face.pitch - player.pitch) * e; if (face.t > 1.4) face = null; }
    if (walking && !reduced) bob += moved * 1.75;
    // which door is the visitor standing at?
    let best = null, bd = 2.55; if (started&&!auto) for (const s of sites) { const d = Math.hypot(s.doorW.x - player.pos.x, s.doorW.z - player.pos.z) - (s === near ? .6 : 0); if (d < bd) { bd = d; best = s; } }      // the door you are at keeps the card until another is clearly nearer
    if(selected&&(player.pos.distanceTo(selected.approach)>1.12||(!face&&Math.cos(player.yaw-selected.yaw)<.22)))selected=null;
    if(selected)best=selected;
    if (best !== near) { near = best; onNear(best); }
    // camera
    if(!started){camera.position.set(0,1.73,camera.aspect<1.16?12.25:9.4);camera.rotation.set(.087,0,0)}
    else { camera.position.set(player.pos.x, 1.66 + (reduced ? 0 : Math.sin(bob * 3.6) * .028), player.pos.z); camera.rotation.set(player.pitch, player.yaw, 0); }
    camera.updateMatrixWorld();
  }

  /* ---------- size, loop, quality ---------- */
  let force=3,raf=0,last=0,seen='',sharpen=false,slow=0;
  let cpu=null,sim=0,lastLife=-1;
  const residents=createResidents(st,soft);
  let refreshView=true;
  function resize(){
    const w=canvas.clientWidth,h=canvas.clientHeight;if(!w||!h)return;
    camera.aspect=w/h;camera.fov=w<h?Math.min(91,75+(1-w/h)*27):Math.max(49,74-9*(w/h-1));camera.updateProjectionMatrix();
    if(renderer){renderer.setPixelRatio(dpr);renderer.setSize(w,h,false);if(post)post.setSize();haloM.uniforms.scale.value=h*dpr*.5/Math.tan(camera.fov*Math.PI/360)}
    refreshView=true;force=3;
  }
  const ro=new ResizeObserver(()=>{resize();resume()});resize();
  function frame(now){
    raf=0;if(disposed||sleeping||document.hidden||(!cpu&&!renderer))return;
    const dt=last?Math.min(soft ? .21 : .115,Math.max(.001,(now-last)/1000)):.016;last=now;const count=Math.ceil(dt/.033);for(let j=0;j<count;j++)step(dt/count);
    const view=[...camera.position,camera.rotation.x,camera.rotation.y].map(x=>x.toFixed(4)).join('/');
    const moved=view!==seen;
    // Repaint activity on a still street without redrawing the entire town.
    const changed=moved||force>0||sharpen||refreshView;
    if(started&&!reduced)sim+=dt;
    const interval=soft?.089:o.phone?.039:.032;
    const due=started&&(lastLife<0||sim-lastLife>=interval);
    let animated=false;
    if(changed||due){
      animated=residents.advance(sim,camera,lastLife<0?.05:Math.max(.001,sim-lastLife));lastLife=sim
    }
    if(changed||animated){
      const still=!started||(!moved&&force<=1);
      if(cpu){cpu.render(camera,still,residents.scene,changed);sharpen=!still}
      else if(post)post.render(scene,camera,residents.scene,changed);
      else {renderer.render(scene,camera);renderer.autoClear=false;renderer.render(residents.scene,camera);renderer.autoClear=true}
      refreshView=false;
      if(started&&moved&&dt>.046&&++slow>35&&dpr>1){slow=0;dpr=Math.max(1,dpr-.3);resize()}
      seen=view;if(force>0)force--;
      if(changed)o.onView?.(player,st,camera,auto?.site,near);
    }
    if(started||force>0||sharpen)raf=requestAnimationFrame(frame);
  }
  function resume(){force=2;last=0;if(!raf&&!sleeping&&!document.hidden)raf=requestAnimationFrame(frame)}
  function rest(){vel.set(0,0);stick.x=stick.y=0;look=null;for(const k in keys)keys[k]=false;last=0;}
  on(document,'visibilitychange',()=>{if(document.hidden)rest();else resume()});
  on(window,'blur',rest);
  await Promise.all(sites.map(s=>s.picture.userData.ready));
  if(soft){const {createCanvasRenderer}=await import('./canvas.js?v=winter27a');cpu=createCanvasRenderer(canvas,sky,st,scene,SKY_TURN)}
  else renderer.compile(scene,camera);
  ro.observe(canvas);progress(1);resume();
  return {
    sites,street:st,player,camera,lite,
    get near(){return near}, get walking(){return !!auto},
    enter(q){sim=0;lastLife=-1;started=true;rest();placeAt(siteOf(q)||st.gate);resize();resume()},
    preview(){started=false;auto=null;face=null;rest();resize();resume()},
    pause(b){sleeping=b;rest();if(!b){resize();resume()}},
    relocate(q){placeAt(siteOf(q));onArrive(siteOf(q));resume()},
    refresh(){resize();resume()},
    stop(){auto=null;face=null;vel.set(0,0);resume()},
    meet(id){
      const spot=residents.meet(id,camera,constrain);
      if(!spot)return;
      rest();placeAt(spot);resume()
    },
    walkTo,
    setStick(x,y){stick.x=x;stick.y=y;if(x||y){if(auto)force=2;auto=null;face=null}},
    dispose(){disposed=true;ro.disconnect();cancelAnimationFrame(raf);listeners.forEach(f=>f());residents.dispose();post?.dispose();renderer?.dispose()}
  };
}
