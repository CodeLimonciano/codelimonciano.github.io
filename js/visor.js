/* Visor 3D de los peluches. three-lib.js es la librería three.js (MIT). */
import { WebGLRenderer, Scene, PerspectiveCamera, DirectionalLight, PMREMGenerator, Box3, Vector3, Group, NeutralToneMapping, Mesh, CircleGeometry, MeshBasicMaterial, CanvasTexture, GLTFLoader, OrbitControls, RoomEnvironment } from "./three-lib.js";

export function start(box, calm) {
  const r = new WebGLRenderer({ antialias: true, alpha: true });
  r.setPixelRatio(Math.min(devicePixelRatio, 2)); r.toneMapping = NeutralToneMapping; r.toneMappingExposure = 1.05;
  box.prepend(r.domElement);
  const s = new Scene(), cam = new PerspectiveCamera(30, 1, .1, 50); cam.position.set(1.1, 1.05, 3.6);
  const pm = new PMREMGenerator(r); s.environment = pm.fromScene(new RoomEnvironment(), .04).texture; s.environmentIntensity = .75;
  const sun = new DirectionalLight("#fff1df", 1.6); sun.position.set(2, 4, 3); s.add(sun);
  /* sombra suave en el piso */
  const c = document.createElement("canvas"); c.width = c.height = 128; const g = c.getContext("2d"), q = g.createRadialGradient(64, 64, 6, 64, 64, 64);
  q.addColorStop(0, "#3b0d1c80"); q.addColorStop(1, "#3b0d1c00"); g.fillStyle = q; g.fillRect(0, 0, 128, 128);
  const sh = new Mesh(new CircleGeometry(1, 48), new MeshBasicMaterial({ map: new CanvasTexture(c), transparent: true, depthWrite: false })); sh.rotation.x = -Math.PI / 2; s.add(sh);
  const pivot = new Group(); s.add(pivot);
  const o = new OrbitControls(cam, r.domElement);
  o.enablePan = false; o.enableZoom = false; o.enableDamping = true; o.target.set(0, .5, 0); o.minPolarAngle = .7; o.maxPolarAngle = 1.62; o.autoRotate = !calm; o.autoRotateSpeed = 1.6;
  const size = () => { const w = box.clientWidth, h = box.clientHeight; if (!w || !h) return; r.setSize(w, h, false); cam.aspect = w / h; cam.fov = w / h < 1 ? 38 : 27; cam.updateProjectionMatrix(); };
  new ResizeObserver(size).observe(box); size();
  let run = false; const loop = () => { if (!run) return; o.update(); r.render(s, cam); requestAnimationFrame(loop); };
  new IntersectionObserver(([e]) => { const was = run; run = e.isIntersecting; if (run && !was) loop(); }).observe(box);
  const L = new GLTFLoader(), cache = {}; let want = "";
  return {
    async load(url) {
      want = url; const m = cache[url] ??= (await L.loadAsync(url)).scene;
      if (want !== url) return false;
      const b = new Box3().setFromObject(m), z = b.getSize(new Vector3()), k = b.getCenter(new Vector3());
      if (!m.userData.ok) { m.position.sub(new Vector3(k.x, b.min.y, k.z)); m.userData.ok = 1; }
      sh.scale.setScalar(Math.max(z.x, z.z) * .72); pivot.clear(); pivot.add(m); return true;
    }
  };
}
