// V47 · 크리스마스 트리 (12월 24~25일, 또는 ?xmas 미리보기). 분수 자리에 불 켜진 트리를 세운다.
import * as THREE from '../vendor/three.module.min.js';
export function addTree(scene, plaza, lite) {
  const g = new THREE.Group(), x = plaza.x, z = plaza.z;
  const leaf = new THREE.MeshStandardMaterial({ color: '#1f4a35', roughness: .78, flatShading: true });
  const leaf2 = new THREE.MeshStandardMaterial({ color: '#2a5c42', roughness: .8, flatShading: true });
  const tiers = [[2.15, 2.0, .55], [1.75, 1.8, 1.75], [1.35, 1.6, 2.85], [.95, 1.4, 3.85], [.55, 1.1, 4.7]];
  tiers.forEach(([r, h, y], i) => { const m = new THREE.Mesh(new THREE.ConeGeometry(r, h, lite ? 10 : 14, 1), i % 2 ? leaf2 : leaf); m.position.set(x, y + h / 2, z); m.rotation.y = i * .4; g.add(m); });
  // 전구: 나선을 따라 따뜻한 빛 알갱이
  const n = lite ? 90 : 140, bulb = new THREE.SphereGeometry(.055, 6, 4);
  const bm = new THREE.MeshBasicMaterial({ color: '#ffffff', toneMapped: false });
  const inst = new THREE.InstancedMesh(bulb, bm, n), m4 = new THREE.Matrix4(), c = new THREE.Color();
  const pal = ['#ffd27a', '#ffb347', '#fff1c4', '#ff8a5c', '#9fdcff'];
  for (let i = 0; i < n; i++) {
    const t = i / n, y = .75 + t * 5.0, rr = (1 - t) * 2.05 + .12, a = t * 6.283 * 7.5;
    m4.makeTranslation(x + Math.sin(a) * rr, y, z + Math.cos(a) * rr); inst.setMatrixAt(i, m4);
    c.set(pal[i % pal.length]).multiplyScalar(2.2); inst.setColorAt(i, c);
  }
  g.add(inst);
  // 장식 공
  const ball = new THREE.SphereGeometry(.13, 10, 8), cols = ['#b3262e', '#d8b25a', '#c9d6e3'];
  for (let i = 0; i < 26; i++) {
    const t = (i * 0.618) % 1, y = .9 + t * 4.2, rr = (1 - (y - .55) / 5.3) * 2.05 + .05, a = i * 2.4;
    const b = new THREE.Mesh(ball, new THREE.MeshStandardMaterial({ color: cols[i % 3], metalness: .55, roughness: .3 }));
    b.position.set(x + Math.sin(a) * rr, y, z + Math.cos(a) * rr); g.add(b);
  }
  // 별
  const s = new THREE.Shape(); for (let i = 0; i < 10; i++) { const r = i % 2 ? .17 : .42, a = i / 10 * 6.283; s[i ? 'lineTo' : 'moveTo'](Math.sin(a) * r, Math.cos(a) * r); }
  const star = new THREE.Mesh(new THREE.ExtrudeGeometry(s, { depth: .08, bevelEnabled: false }), new THREE.MeshBasicMaterial({ color: new THREE.Color('#ffd76a').multiplyScalar(2.4), toneMapped: false }));
  star.position.set(x, 6.25, z - .04); g.add(star);
  const star2 = star.clone(); star2.rotation.y = Math.PI / 2; star2.position.set(x - .04, 6.25, z); g.add(star2);
  // 선물 상자
  const gift = (gx, gz, w, h, col, rib) => { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, w), new THREE.MeshStandardMaterial({ color: col, roughness: .6 })); b.position.set(gx, .6 + h / 2, gz); b.rotation.y = gx * 1.3; g.add(b);
    const rb = new THREE.Mesh(new THREE.BoxGeometry(w + .02, h + .02, .07), new THREE.MeshStandardMaterial({ color: rib, roughness: .4, metalness: .3 })); rb.position.copy(b.position); rb.rotation.y = b.rotation.y; g.add(rb); };
  gift(x + 1.35, z + 1.25, .55, .42, '#a8232b', '#e9cf86'); gift(x - 1.45, z + 1.05, .45, .5, '#26455e', '#e9cf86'); gift(x + .25, z + 1.85, .38, .3, '#e7e1d6', '#b3262e'); gift(x - .6, z + 1.75, .32, .34, '#3f6b4c', '#f1e6c8');
  // 트리 아래 따뜻한 빛
  const glow = new THREE.PointLight('#ffb35c', lite ? 6 : 9, 9, 1.6); glow.position.set(x, 2.2, z + 1.2); g.add(glow);
  scene.add(g); return g;
}
