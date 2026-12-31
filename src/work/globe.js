import * as THREE from 'three'

export default function createGlobe(host, projects, { onHover, calm }) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2))
  const el = renderer.domElement
  host.appendChild(el)
  const scene = new THREE.Scene()
  const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 50)
  camera.position.z = 8.4
  const globe = new THREE.Group()
  scene.add(globe, new THREE.HemisphereLight(0xffffff, 0x6f675c, 1.6))
  const sun = new THREE.DirectionalLight(0xffffff, 1.4)
  sun.position.set(-4, 4, 4)
  const rim = new THREE.DirectionalLight(0xffd9a8, 2.4)
  rim.position.set(5, -1, -2)
  scene.add(sun, rim)

  // Soft radial texture shared by the floor shadow and the shadows under lifted tiles.
  const c = document.createElement('canvas')
  c.width = c.height = 128
  const x2 = c.getContext('2d'), grad = x2.createRadialGradient(64, 64, 8, 64, 64, 64)
  grad.addColorStop(0, 'rgba(30,22,12,.55)'); grad.addColorStop(1, 'rgba(30,22,12,0)')
  x2.fillStyle = grad; x2.fillRect(0, 0, 128, 128)
  const soft = new THREE.CanvasTexture(c)
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(4.4, 0.5), new THREE.MeshBasicMaterial({ map: soft, transparent: true, depthWrite: false }))
  floor.position.y = -2.34
  const orbit = new THREE.Mesh(new THREE.TorusGeometry(2.42, 0.006, 6, 160), new THREE.MeshBasicMaterial({ color: 0xa63d2a, transparent: true, opacity: 0.55 }))
  orbit.rotation.set(1.32, 0.22, 0)
  scene.add(floor, orbit)

  const core = new THREE.Mesh(new THREE.SphereGeometry(1.93, 48, 48), new THREE.MeshStandardMaterial({ color: 0xe8e2d6, roughness: 0.32, metalness: 0.08 }))
  const lines = new THREE.LineSegments(new THREE.WireframeGeometry(new THREE.SphereGeometry(1.945, 24, 16)), new THREE.LineBasicMaterial({ color: 0x111111, transparent: true, opacity: 0.08 }))
  globe.add(core, lines)

  // A plane bent to follow the sphere.
  const R = 2, W = 1.2, H = 0.6
  const geo = new THREE.PlaneGeometry(W, H, 16, 10)
  const pos = geo.attributes.position
  for (let i = 0; i < pos.count; i++) {
    const a = pos.getX(i) / R, b = pos.getY(i) / R
    pos.setXYZ(i, R * Math.sin(a) * Math.cos(b), R * Math.sin(b), R * Math.cos(a) * Math.cos(b) - R)
  }

  const loader = new THREE.TextureLoader()
  const textures = projects.map((p) => {
    const t = loader.load(p.thumb)
    t.colorSpace = THREE.SRGBColorSpace
    t.anisotropy = 4
    return t
  })

  // Rings of tiles keep them from overlapping.
  const tiles = []
  ;[[-66, 3], [-44, 6], [-22, 9], [0, 10], [22, 9], [44, 6], [66, 3]].forEach(([lat, n], row) => {
    for (let k = 0; k < n; k++) {
      const index = (k + row * 2) % projects.length
      const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: textures[index] }))
      const phi = THREE.MathUtils.degToRad(lat), theta = ((k + (row % 2) * 0.5) / n) * Math.PI * 2
      const dir = new THREE.Vector3(Math.cos(phi) * Math.sin(theta), Math.sin(phi), Math.cos(phi) * Math.cos(theta))
      m.position.copy(dir).multiplyScalar(R)
      m.rotation.set(-phi, theta, 0, 'YXZ')
      m.userData = { index, dir, theta, phi, lift: 0 }
      // Ivory frame and a shadow that deepens as the tile lifts.
      const frame = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color: 0xfbf9f4 }))
      frame.scale.set(1.035, 1.07, 1.15)
      frame.position.z = -0.022
      m.add(frame)
      const shade = new THREE.Mesh(new THREE.PlaneGeometry(W * 1.35, H * 1.5), new THREE.MeshBasicMaterial({ map: soft, transparent: true, opacity: 0, depthWrite: false }))
      shade.position.copy(dir).multiplyScalar(R + 0.05)
      shade.rotation.copy(m.rotation)
      m.userData.shade = shade
      m.userData.frame = frame
      globe.add(shade, m)
      tiles.push(m)
    }
  })

  const ray = new THREE.Raycaster(), mouse = new THREE.Vector2(), world = new THREE.Vector3()
  let spin = 0, px = 0, py = 0, age = 0, hover = null, drag = null, target = null, vx = 0, rx = 0.15, ry = 0, raf = 0, visible = true

  const pick = (e) => {
    const b = el.getBoundingClientRect()
    mouse.set(((e.clientX - b.left) / b.width) * 2 - 1, -((e.clientY - b.top) / b.height) * 2 + 1)
    ray.setFromCamera(mouse, camera)
    const hit = ray.intersectObjects([core, ...tiles], false)[0]
    return hit && hit.object !== core ? hit.object : null
  }
  const select = (m) => {
    if (m === hover) return
    hover = m
    el.style.cursor = m ? 'pointer' : 'grab'
    if (m) onHover(m.userData.index)
  }
  const down = (e) => { drag = { x: e.clientX, y: e.clientY, moved: 0 }; target = null; el.setPointerCapture(e.pointerId) }
  const move = (e) => {
    if (e.pointerType === 'mouse') {
      const b = el.getBoundingClientRect()
      px = (e.clientX - b.left) / b.width - 0.5; py = (e.clientY - b.top) / b.height - 0.5
    }
    if (!drag) { if (e.pointerType === 'mouse') select(pick(e)); return }
    const dx = e.clientX - drag.x, dy = e.clientY - drag.y
    drag.moved += Math.abs(dx) + Math.abs(dy)
    drag.x = e.clientX; drag.y = e.clientY
    ry += dx * 0.006; vx = dx * 0.006
    rx = THREE.MathUtils.clamp(rx + dy * 0.004, -0.7, 0.7)
  }
  const up = (e) => { if (drag && drag.moved < 8) select(pick(e)); drag = null }
  const leave = (e) => { if (e.pointerType === 'mouse') { select(null); px = py = 0 } }
  const cancel = () => { drag = null }
  const events = { pointerdown: down, pointermove: move, pointerup: up, pointerleave: leave, pointercancel: cancel }
  Object.entries(events).forEach(([n, f]) => el.addEventListener(n, f))

  const resize = () => {
    const w = host.clientWidth, h = host.clientHeight
    renderer.setSize(w, h)
    camera.aspect = w / h
    camera.position.z = w < h ? 8.4 * (h / w) : 8.4
    camera.updateProjectionMatrix()
  }
  const ro = new ResizeObserver(resize)
  ro.observe(host)

  let last = performance.now()
  const frame = (now) => {
    const dt = Math.min((now - last) / 1000, 0.05)
    last = now
    const ease = 1 - Math.exp(-dt * 6)
    const turnEase = 1 - Math.exp(-dt * 3.6)
    age += dt
    spin += ((calm || hover || drag ? 0 : 0.14) - spin) * (1 - Math.exp(-dt * 1.8))
    if (target) {
      ry += (target.ry - ry) * turnEase; rx += (target.rx - rx) * turnEase
    } else if (!drag) {
      ry += vx * dt * 60 + spin * dt
    }
    vx *= Math.exp(-dt * 3)
    const intro = calm ? 1 : 1 - Math.pow(1 - Math.min(age / 1.4, 1), 3)
    globe.rotation.set(rx, ry - (1 - intro) * 1.6, 0)
    globe.scale.setScalar(0.86 + 0.14 * intro)
    if (!calm) {
      camera.position.x += (px * 0.7 - camera.position.x) * turnEase
      camera.position.y += (-py * 0.5 - camera.position.y) * turnEase
      camera.lookAt(0, 0, 0)
      orbit.rotation.z += dt * 0.05
    }
    for (const m of tiles) {
      const u = m.userData
      u.lift += ((m === hover ? 1 : 0) - u.lift) * ease
      m.position.copy(u.dir).multiplyScalar(R + 0.02 + u.lift * 0.75)
      m.scale.setScalar(1 + u.lift * 0.95)
      world.copy(u.dir).applyEuler(globe.rotation)
      u.shade.material.opacity = u.lift * 0.9
      u.frame.material.color.setHex(0xfbf9f4).multiplyScalar(THREE.MathUtils.lerp(0.4 + 0.6 * Math.max(0, world.z), 1, u.lift))
      m.material.color.setScalar(THREE.MathUtils.lerp(0.45 + 0.55 * Math.max(0, world.z), 1, u.lift))
    }
    renderer.render(scene, camera)
    raf = visible ? requestAnimationFrame(frame) : 0
  }
  raf = requestAnimationFrame(frame)
  const io = new IntersectionObserver(([e]) => {
    visible = e.isIntersecting
    if (visible && !raf) { last = performance.now(); raf = requestAnimationFrame(frame) }
  })
  io.observe(host)

  return {
    // Turn the globe so this project faces the viewer.
    focus(index) {
      const front = tiles.filter((m) => m.userData.index === index && Math.abs(m.userData.phi) < 0.5)[0]
      const { theta, phi } = front.userData
      const turn = Math.PI * 2
      target = { rx: phi, ry: ry + ((((-theta - ry) % turn) + turn * 1.5) % turn) - Math.PI }
      hover = front
    },
    release() { hover = null; target = null },
    destroy() {
      cancelAnimationFrame(raf); visible = false; ro.disconnect(); io.disconnect()
      textures.forEach((t) => t.dispose()); geo.dispose(); tiles.forEach((m) => m.material.dispose())
      soft.dispose()
      scene.traverse((o) => { o.geometry?.dispose(); o.material?.dispose() })
      renderer.dispose(); el.remove()
    },
  }
}
