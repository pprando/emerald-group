<script setup lang="ts">
import * as THREE from 'three'

const props = defineProps<{
  reducedMotion: boolean
}>()

const container = ref<HTMLDivElement | null>(null)

let renderer: THREE.WebGLRenderer | null = null
let scene: THREE.Scene | null = null
let camera: THREE.PerspectiveCamera | null = null
let core: THREE.Mesh | null = null
let shell: THREE.Mesh | null = null
let particles: THREE.Points | null = null
let frame = 0
let disposed = false
const cleanup: Array<() => void> = []

function buildCrystalGeometry(): THREE.BufferGeometry {
  const geometry = new THREE.IcosahedronGeometry(1, 0)
  const positions = geometry.attributes.position as THREE.BufferAttribute
  for (let i = 0; i < positions.count; i++) {
    const scale = 0.82 + Math.random() * 0.36
    positions.setXYZ(
      i,
      positions.getX(i) * scale,
      positions.getY(i) * scale,
      positions.getZ(i) * scale
    )
  }
  geometry.computeVertexNormals()
  return geometry
}

onMounted(() => {
  if (!container.value) return

  scene = new THREE.Scene()
  camera = new THREE.PerspectiveCamera(45, 1, 0.1, 50)
  camera.position.set(0, 0, 4.2)

  renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'low-power' })
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
  container.value.appendChild(renderer.domElement)

  const materialCore = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#0D2418'),
    emissive: new THREE.Color('#00A86B'),
    emissiveIntensity: 0.35,
    metalness: 0.7,
    roughness: 0.25
  })
  core = new THREE.Mesh(buildCrystalGeometry(), materialCore)
  scene.add(core)

  const materialShell = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#20D98B'),
    transparent: true,
    opacity: 0.12,
    roughness: 0.1,
    metalness: 0.2,
    transmission: 0.6,
    side: THREE.DoubleSide
  })
  shell = new THREE.Mesh(new THREE.IcosahedronGeometry(1.45, 1), materialShell)
  scene.add(shell)

  const wireframe = new THREE.LineSegments(
    new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(1.45, 1)),
    new THREE.LineBasicMaterial({ color: '#20D98B', transparent: true, opacity: 0.35 })
  )
  shell.add(wireframe)

  const particleCount = props.reducedMotion ? 0 : 220
  if (particleCount > 0) {
    const positions = new Float32Array(particleCount * 3)
    for (let i = 0; i < particleCount; i++) {
      const radius = 2.2 + Math.random() * 1.6
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta)
      positions[i * 3 + 1] = radius * Math.cos(phi) * 0.5
      positions[i * 3 + 2] = radius * Math.sin(phi) * Math.sin(theta)
    }
    const particleGeometry = new THREE.BufferGeometry()
    particleGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    particles = new THREE.Points(
      particleGeometry,
      new THREE.PointsMaterial({
        color: '#8BDDB2',
        size: 0.025,
        transparent: true,
        opacity: 0.6,
        sizeAttenuation: true
      })
    )
    scene.add(particles)
  }

  const keyLight = new THREE.DirectionalLight('#20D98B', 2.2)
  keyLight.position.set(3, 4, 5)
  scene.add(keyLight)
  const rimLight = new THREE.DirectionalLight('#8BDDB2', 0.8)
  rimLight.position.set(-4, -2, -3)
  scene.add(rimLight)
  scene.add(new THREE.AmbientLight('#09140E', 0.6))

  const resize = () => {
    if (!container.value || !renderer || !camera) return
    const { clientWidth, clientHeight } = container.value
    renderer.setSize(clientWidth, clientHeight)
    camera.aspect = clientWidth / clientHeight
    camera.updateProjectionMatrix()
  }
  resize()
  const resizeObserver = new ResizeObserver(resize)
  resizeObserver.observe(container.value)
  cleanup.push(() => resizeObserver.disconnect())

  let pointerX = 0
  let pointerY = 0
  const onPointerMove = (event: PointerEvent) => {
    pointerX = (event.clientX / window.innerWidth) * 2 - 1
    pointerY = (event.clientY / window.innerHeight) * 2 - 1
  }
  if (!props.reducedMotion) {
    window.addEventListener('pointermove', onPointerMove, { passive: true })
    cleanup.push(() => window.removeEventListener('pointermove', onPointerMove))
  }

  const animate = () => {
    if (disposed) return
    frame = requestAnimationFrame(animate)
    const t = performance.now() / 1000
    if (core) {
      core.rotation.y += 0.0022
      core.rotation.x = Math.sin(t * 0.25) * 0.08
      core.position.y = Math.sin(t * 0.6) * 0.06
    }
    if (shell) {
      shell.rotation.y -= 0.0014
      shell.rotation.z = Math.sin(t * 0.2) * 0.05
    }
    if (particles) {
      particles.rotation.y += 0.0006
    }
    if (camera) {
      camera.position.x += (pointerX * 0.35 - camera.position.x) * 0.04
      camera.position.y += (-pointerY * 0.25 - camera.position.y) * 0.04
      camera.lookAt(0, 0, 0)
    }
    renderer?.render(scene!, camera!)
  }
  animate()

  const onVisibility = () => {
    if (document.hidden) {
      cancelAnimationFrame(frame)
    } else {
      disposed = false
      animate()
    }
  }
  document.addEventListener('visibilitychange', onVisibility)
  cleanup.push(() => document.removeEventListener('visibilitychange', onVisibility))
})

onBeforeUnmount(() => {
  disposed = true
  cancelAnimationFrame(frame)
  cleanup.forEach(fn => fn())
  core?.geometry.dispose()
  ;(core?.material as THREE.Material | undefined)?.dispose()
  shell?.geometry.dispose()
  ;(shell?.material as THREE.Material | undefined)?.dispose()
  particles?.geometry.dispose()
  ;(particles?.material as THREE.Material | undefined)?.dispose()
  renderer?.dispose()
  renderer?.domElement.remove()
})
</script>

<template>
  <div
    ref="container"
    class="h-full w-full"
    aria-hidden="true"
  />
</template>
