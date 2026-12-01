import * as THREE from 'three'
import { useEffect, useRef, useState } from 'react'

function signalSceneReady() {
  window.__portfolioSceneReady = true
  window.dispatchEvent(new Event('portfolio:scene-ready'))
}

function box(parent, material, size, position, options = {}) {
  const geometry = new THREE.BoxGeometry(...size)
  const mesh = new THREE.Mesh(geometry, material)
  mesh.position.set(...position)
  if (options.rotation) mesh.rotation.set(...options.rotation)
  parent.add(mesh)
  return mesh
}

function cylinder(parent, material, radiusTop, radiusBottom, height, position, segments = 10) {
  const mesh = new THREE.Mesh(new THREE.CylinderGeometry(radiusTop, radiusBottom, height, segments), material)
  mesh.position.set(...position)
  parent.add(mesh)
  return mesh
}

function connectLimb(mesh, start, end) {
  const direction = new THREE.Vector3().subVectors(end, start)
  mesh.position.copy(start).add(end).multiplyScalar(.5)
  mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), direction.clone().normalize())
  mesh.scale.y = direction.length()
}

function codeTexture() {
  const canvas = document.createElement('canvas')
  canvas.width = 1024
  canvas.height = 620
  const context = canvas.getContext('2d')
  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace

  const lines = [
    '@SpringBootApplication',
    'public class PortfolioApplication {',
    '  public static void main(String[] args) {',
    '    SpringApplication.run(App.class, args);',
    '  }',
    '}',
    '',
    '@RestController',
    'class ProjectController {',
    '  @GetMapping("/api/projects")',
    '  List<Project> projects() {',
    '    return projectService.listAll();',
    '  }',
    '}',
  ]

  function draw(elapsed) {
    context.fillStyle = '#03100a'
    context.fillRect(0, 0, canvas.width, canvas.height)
    context.fillStyle = '#0b2014'
    context.fillRect(0, 0, canvas.width, 52)
    context.fillStyle = '#a7ffca'
    context.font = '600 19px monospace'
    context.fillText('KUSHIRAM.DEV  /  SPRING SERVICE', 28, 33)
    context.fillStyle = '#718a78'
    context.font = '15px monospace'
    context.fillText('application.java', canvas.width - 186, 33)
    const offset = Math.floor(elapsed / 3.3) % lines.length
    const visible = [...lines.slice(offset), ...lines.slice(0, offset)]
    visible.forEach((line, index) => {
      const y = 105 + index * 32
      context.fillStyle = '#577362'
      context.fillText(String(index + 1).padStart(2, '0'), 28, y)
      const trimmed = line.trimStart()
      context.fillStyle = trimmed.startsWith('@') ? '#68f3a1' : trimmed.startsWith('public') || trimmed.startsWith('class') ? '#9fe5ff' : '#c0d5c7'
      context.fillText(line, 78, y)
      if (index === 9 && Math.floor(elapsed * 2) % 2 === 0) {
        const cursorX = Math.min(canvas.width - 22, 78 + context.measureText(line).width + 12)
        context.fillStyle = '#53ff7a'
        context.fillRect(cursorX, y - 18, 11, 19)
      }
    })
    context.fillStyle = '#0b2014'
    context.fillRect(0, canvas.height - 40, canvas.width, 40)
    context.fillStyle = '#5bff82'
    context.font = '16px monospace'
    context.fillText('$ ./mvnw spring-boot:run  ·  API STATUS: ONLINE', 24, canvas.height - 14)
    texture.needsUpdate = true
  }

  draw(0)
  return { texture, draw }
}

function staticFallback() {
  return (
    <div className="workstation-3d-fallback" role="img" aria-label="Static workstation fallback. Three-dimensional rendering is unavailable in this browser.">
      <div className="fallback-screen"><small>KUSHIRAM.DEV / WORKSTATION</small><b>{'{ Java  ·  Spring Boot  ·  React }'}</b><i>$ ./mvnw spring-boot:run <span>_</span></i></div>
      <div className="fallback-desk" /><div className="fallback-avatar"><span /></div><p>3D VIEW UNAVAILABLE / STATIC MODE</p>
    </div>
  )
}

export default function Workstation3D({ action = 'auto' }) {
  const mountRef = useRef(null)
  const actionRef = useRef(action)
  const scrollProgressRef = useRef(0)
  const updateSceneRef = useRef(null)
  const [unsupported, setUnsupported] = useState(false)
  const [greetingVisible, setGreetingVisible] = useState(false)

  useEffect(() => {
    actionRef.current = action
    setGreetingVisible(action === 'wave' || (action === 'auto' && scrollProgressRef.current >= .08))
    updateSceneRef.current?.()
  }, [action])

  useEffect(() => {
    const mount = mountRef.current
    if (!mount) return undefined

    let renderer
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'low-power' })
    } catch {
      const fallbackFrame = window.requestAnimationFrame(() => setUnsupported(true))
      signalSceneReady()
      return () => window.cancelAnimationFrame(fallbackFrame)
    }

    const scene = new THREE.Scene()
    scene.background = new THREE.Color('#030a06')
    scene.fog = new THREE.Fog('#030a06', 12, 25)
    const camera = new THREE.PerspectiveCamera(38, 1, .1, 60)
    camera.position.set(0, 3.2, 10.4)
    camera.lookAt(0, 1.72, .1)

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, window.innerWidth < 640 ? 1.25 : 1.6))
    renderer.outputColorSpace = THREE.SRGBColorSpace
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.38
    renderer.domElement.className = 'workstation-canvas'
    renderer.domElement.setAttribute('aria-hidden', 'true')
    mount.appendChild(renderer.domElement)

    const materials = {
      dark: new THREE.MeshStandardMaterial({ color: '#07100b', roughness: .72, metalness: .22 }),
      desk: new THREE.MeshStandardMaterial({ color: '#101b14', roughness: .48, metalness: .32 }),
      edge: new THREE.MeshStandardMaterial({ color: '#173423', roughness: .45, metalness: .38, emissive: '#06160b' }),
      hoodie: new THREE.MeshStandardMaterial({ color: '#1b2b21', emissive: '#0a170d', emissiveIntensity: .72, roughness: .9 }),
      hoodEdge: new THREE.MeshStandardMaterial({ color: '#334a39', roughness: .66, metalness: .1 }),
      arm: new THREE.MeshStandardMaterial({ color: '#1f2d23', roughness: .88 }),
      face: new THREE.MeshStandardMaterial({ color: '#aa8168', roughness: .88 }),
      facialDetail: new THREE.MeshStandardMaterial({ color: '#2b1d19', roughness: .85 }),
      hair: new THREE.MeshStandardMaterial({ color: '#0b100d', roughness: .94 }),
      headset: new THREE.MeshStandardMaterial({ color: '#0a1210', roughness: .42, metalness: .28 }),
      chair: new THREE.MeshStandardMaterial({ color: '#101813', roughness: .66, metalness: .28 }),
      key: new THREE.MeshStandardMaterial({ color: '#27372c', roughness: .54, metalness: .18, emissive: '#07120b' }),
      green: new THREE.MeshStandardMaterial({ color: '#2aff79', emissive: '#08cf4c', emissiveIntensity: 1.9, roughness: .28 }),
      cyan: new THREE.MeshStandardMaterial({ color: '#40dfff', emissive: '#0683ac', emissiveIntensity: 1.1, roughness: .3 }),
    }
    const screen = codeTexture()
    const screenMaterial = new THREE.MeshBasicMaterial({ map: screen.texture, toneMapped: false })

    scene.add(new THREE.HemisphereLight('#c9ffdc', '#030805', 1.08))
    const keyLight = new THREE.DirectionalLight('#e3ffeb', 1.65)
    keyLight.position.set(-3, 7, 6)
    scene.add(keyLight)
    const rimLight = new THREE.PointLight('#8bffb4', 3.1, 9, 1.5)
    rimLight.position.set(2.2, 3.8, 3.8)
    scene.add(rimLight)
    const subjectFill = new THREE.PointLight('#c7ffda', 2.8, 8, 1.5)
    subjectFill.position.set(0, 3.3, 4.8)
    scene.add(subjectFill)
    const greenLight = new THREE.PointLight('#00ff6e', 3.2, 12, 1.6)
    greenLight.position.set(-3.7, 2.8, -.5)
    scene.add(greenLight)
    const cyanLight = new THREE.PointLight('#00cfff', 1.4, 10, 1.7)
    cyanLight.position.set(3.5, 2.2, .2)
    scene.add(cyanLight)

    const floor = new THREE.Mesh(new THREE.PlaneGeometry(30, 30), new THREE.MeshStandardMaterial({ color: '#020604', roughness: 1 }))
    floor.rotation.x = -Math.PI / 2
    floor.position.y = -.04
    scene.add(floor)
    const grid = new THREE.GridHelper(22, 36, '#0c6d3b', '#082016')
    grid.position.y = -.025
    grid.material.transparent = true
    grid.material.opacity = .4
    scene.add(grid)

    // Work surface, legs, and the narrow light strip at its front edge.
    box(scene, materials.desk, [8, .18, 2.6], [0, 1.55, 0])
    box(scene, materials.edge, [7.8, .035, .035], [0, 1.43, 1.29])
    for (const x of [-3.35, 3.35]) {
      box(scene, materials.chair, [.16, 1.43, .17], [x, .72, -.05])
      box(scene, materials.chair, [.78, .14, .17], [x, .17, -.05])
    }
    const deskGlow = new THREE.Mesh(new THREE.BoxGeometry(4.9, .015, .025), materials.green)
    deskGlow.position.set(0, 1.43, 1.3)
    scene.add(deskGlow)

    // Main monitor and its animated Java/Spring code texture.
    box(scene, materials.dark, [3.75, 2.32, .16], [0, 2.84, -.83])
    const screenMesh = new THREE.Mesh(new THREE.PlaneGeometry(3.5, 2.05), screenMaterial)
    screenMesh.position.set(0, 2.84, -.735)
    scene.add(screenMesh)
    box(scene, materials.green, [.36, .025, .035], [0, 1.65, -.8])
    cylinder(scene, materials.chair, .08, .08, .52, [0, 1.91, -.78], 12)
    box(scene, materials.chair, [.86, .06, .38], [0, 1.66, -.67])

    // Side panels and small diagnostic strips add depth without image assets.
    for (const side of [-1, 1]) {
      const sidePanel = box(scene, materials.dark, [1.05, 1.52, .12], [side * 2.4, 2.62, -.79])
      sidePanel.rotation.y = side * -.12
      for (let row = 0; row < 6; row += 1) {
        const codeBar = new THREE.Mesh(new THREE.BoxGeometry(.38 + (row % 3) * .08, .025, .015), row === 2 ? materials.cyan : materials.green)
        codeBar.position.set(side * 2.4 - .18, 3.12 - row * .17, -.71)
        scene.add(codeBar)
      }
    }

    // Keyboard and mouse.
    box(scene, materials.dark, [1.9, .11, .65], [0, 1.68, .66], { rotation: [-.05, 0, 0] })
    const keyMaterial = materials.key
    for (let row = 0; row < 4; row += 1) {
      const count = row === 3 ? 10 : 14
      for (let column = 0; column < count; column += 1) {
        const x = (column - (count - 1) / 2) * .125
        const z = .43 + row * .12
        box(scene, keyMaterial, [.09, .035, .07], [x, 1.755, z])
      }
    }
    const mouse = new THREE.Mesh(new THREE.SphereGeometry(.14, 12, 8), materials.chair)
    mouse.scale.set(.9, .52, 1.3)
    mouse.position.set(1.38, 1.71, .65)
    scene.add(mouse)
    const mouseLine = new THREE.Mesh(new THREE.BoxGeometry(.015, .008, .25), materials.edge)
    mouseLine.position.set(1.38, 1.79, .65)
    scene.add(mouseLine)

    // Chair and stylized hooded developer, seen from behind at the desk.
    box(scene, materials.chair, [1.15, 1.45, .2], [0, .95, 2.03], { rotation: [-.06, 0, 0] })
    box(scene, materials.chair, [1.45, .18, .94], [0, .42, 1.56])
    cylinder(scene, materials.chair, .11, .16, .47, [0, .12, 1.55], 12)
    for (let spoke = 0; spoke < 5; spoke += 1) {
      const angle = spoke * (Math.PI * 2 / 5)
      const wheel = box(scene, materials.chair, [.68, .09, .09], [Math.cos(angle) * .31, .03, 1.55 + Math.sin(angle) * .31])
      wheel.rotation.y = -angle
    }

    // Keep the avatar in a pivoted group so its scroll turn happens in place.
    const character = new THREE.Group()
    character.position.z = 1.4
    scene.add(character)

    const torso = new THREE.Mesh(new THREE.CylinderGeometry(.42, .64, 1.18, 14), materials.hoodie)
    torso.position.set(0, 1.12, -.01)
    torso.rotation.x = -.1
    character.add(torso)
    const hoodieSeam = new THREE.Mesh(new THREE.TorusGeometry(.43, .018, 6, 28), materials.hoodEdge)
    hoodieSeam.position.set(0, 1.7, -.06)
    hoodieSeam.rotation.x = Math.PI / 2
    character.add(hoodieSeam)
    const hood = new THREE.Mesh(new THREE.SphereGeometry(.43, 20, 14), materials.hoodie)
    hood.scale.set(1.02, 1.18, .78)
    hood.position.set(0, 2.1, .15)
    character.add(hood)
    const head = new THREE.Mesh(new THREE.SphereGeometry(.29, 18, 14), materials.hoodEdge)
    head.scale.set(1, 1.08, .9)
    head.position.set(0, 2.15, -.18)
    character.add(head)
    const hair = new THREE.Mesh(new THREE.SphereGeometry(.28, 16, 12), materials.hair)
    hair.scale.set(1.08, .54, .92)
    hair.position.set(0, 2.37, -.16)
    character.add(hair)
    const face = new THREE.Mesh(new THREE.SphereGeometry(.18, 16, 12), materials.face)
    face.scale.set(.88, 1.03, .3)
    face.position.set(0, 2.15, -.42)
    character.add(face)
    const eyes = []
    for (const x of [-.075, .075]) {
      const eye = new THREE.Mesh(new THREE.SphereGeometry(.019, 9, 7), materials.facialDetail)
      eye.scale.set(1, .8, .42)
      eye.position.set(x, 2.2, -.477)
      character.add(eye)
      eyes.push(eye)
    }
    const nose = new THREE.Mesh(new THREE.SphereGeometry(.035, 10, 8), materials.face)
    nose.scale.set(.7, 1.15, .76)
    nose.position.set(0, 2.13, -.49)
    character.add(nose)
    box(character, materials.facialDetail, [.075, .009, .008], [0, 2.045, -.482])
    const hoodTrim = new THREE.Mesh(new THREE.TorusGeometry(.30, .018, 6, 36), materials.green)
    hoodTrim.position.set(0, 2.15, -.41)
    character.add(hoodTrim)
    const headsetBand = new THREE.Mesh(new THREE.TorusGeometry(.29, .026, 7, 28, Math.PI), materials.headset)
    headsetBand.scale.set(1.08, 1.12, .85)
    headsetBand.position.set(0, 2.28, -.14)
    character.add(headsetBand)
    for (const side of [-1, 1]) {
      const earCup = new THREE.Mesh(new THREE.SphereGeometry(.095, 14, 10), materials.headset)
      earCup.scale.set(.52, 1.12, .9)
      earCup.position.set(side * .30, 2.14, -.16)
      character.add(earCup)
      const earRing = new THREE.Mesh(new THREE.TorusGeometry(.072, .012, 6, 20), materials.cyan)
      earRing.position.set(side * .315, 2.14, -.245)
      earRing.rotation.y = Math.PI
      character.add(earRing)
    }
    // Cloth and zipper details stay subtle until the operator turns toward the viewer.
    box(character, materials.edge, [.014, .42, .012], [0, 1.34, -.425])
    cylinder(character, materials.hoodEdge, .014, .014, .19, [-.095, 1.77, -.405], 7)
    cylinder(character, materials.hoodEdge, .014, .014, .19, [.095, 1.77, -.405], 7)
    const logoCanvas = document.createElement('canvas')
    logoCanvas.width = 256
    logoCanvas.height = 96
    const logoContext = logoCanvas.getContext('2d')
    logoContext.font = 'bold 54px monospace'
    logoContext.textAlign = 'center'
    logoContext.fillStyle = '#42ff85'
    logoContext.shadowColor = '#00ff6e'
    logoContext.shadowBlur = 18
    logoContext.fillText('</>', 128, 67)
    const logoTexture = new THREE.CanvasTexture(logoCanvas)
    logoTexture.colorSpace = THREE.SRGBColorSpace
    const backMark = new THREE.Mesh(new THREE.PlaneGeometry(.52, .21), new THREE.MeshBasicMaterial({ map: logoTexture, transparent: true, toneMapped: false }))
    backMark.position.set(0, 1.28, .585)
    character.add(backMark)

    const shoulderLeft = new THREE.Vector3(-.48, 1.69, .05)
    const shoulderRight = new THREE.Vector3(.48, 1.69, .05)
    const elbowLeft = new THREE.Vector3(-.56, 1.61, -.48)
    const elbowRight = new THREE.Vector3(.56, 1.61, -.48)
    const wristLeft = new THREE.Vector3(-.37, 1.75, -.89)
    const wristRight = new THREE.Vector3(.37, 1.75, -.89)
    const limbGeo = new THREE.CylinderGeometry(.12, .14, 1, 9)
    const makeLimb = () => new THREE.Mesh(limbGeo, materials.arm)
    const arms = [makeLimb(), makeLimb(), makeLimb(), makeLimb()]
    arms.forEach((arm) => character.add(arm))
    const hands = [wristLeft, wristRight].map(() => {
      const hand = new THREE.Group()
      const palm = new THREE.Mesh(new THREE.SphereGeometry(.105, 12, 9), materials.face)
      palm.scale.set(1.12, .58, 1.22)
      hand.add(palm)
      for (let finger = 0; finger < 4; finger += 1) {
        const digit = new THREE.Mesh(new THREE.CapsuleGeometry(.018, .055, 2, 6), materials.face)
        digit.position.set(-.065 + finger * .043, -.018, -.065)
        digit.rotation.x = -.5
        hand.add(digit)
      }
      const cuff = new THREE.Mesh(new THREE.TorusGeometry(.105, .012, 5, 16), materials.hoodEdge)
      cuff.rotation.y = Math.PI / 2
      cuff.position.z = .03
      hand.add(cuff)
      character.add(hand)
      return hand
    })

    const documentProp = new THREE.Group()
    const paper = new THREE.Mesh(new THREE.BoxGeometry(.38, .52, .025), new THREE.MeshStandardMaterial({ color: '#092014', emissive: '#0c542c', emissiveIntensity: .5, roughness: .65, transparent: true, opacity: .94 }))
    documentProp.add(paper)
    for (let line = 0; line < 5; line += 1) {
      const width = line === 0 ? .22 : .27
      const documentLine = new THREE.Mesh(new THREE.BoxGeometry(width, .012, .009), materials.green)
      documentLine.position.set(-.025, .14 - line * .055, .018)
      documentProp.add(documentLine)
    }
    documentProp.position.set(.18, 1.96, -.52)
    documentProp.rotation.set(-.12, -.16, -.1)
    documentProp.visible = false
    character.add(documentProp)

    // A small, fixed particle field stays behind the work surface.
    const particleCount = window.innerWidth < 640 ? 26 : 54
    const particles = new Float32Array(particleCount * 3)
    for (let index = 0; index < particleCount; index += 1) {
      particles[index * 3] = (Math.random() - .5) * 10
      particles[index * 3 + 1] = .5 + Math.random() * 4.2
      particles[index * 3 + 2] = -3.2 - Math.random() * 4
    }
    const particleGeometry = new THREE.BufferGeometry()
    particleGeometry.setAttribute('position', new THREE.BufferAttribute(particles, 3))
    const particleField = new THREE.Points(particleGeometry, new THREE.PointsMaterial({ color: '#22ff7a', size: .025, transparent: true, opacity: .45, depthWrite: false }))
    scene.add(particleField)

    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)')
    let reducedMotion = motionPreference.matches
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    const pointer = { x: 0, y: 0 }
    let inView = true
    let frame = 0
    let lastTextureUpdate = 0
    let elapsed = 0
    let scrollProgress = 0
    let greetingState = false
    let stretchBlend = 0
    let manualWaveBlend = 0
    let roamBlend = 0
    let thinkBlend = 0
    let celebrateBlend = 0
    let readBlend = 0
    let restBlend = 0
    let sceneAnnounced = false

    const resize = () => {
      const { width, height } = mount.getBoundingClientRect()
      if (!width || !height) return
      renderer.setSize(width, height, false)
      camera.aspect = width / height
      camera.position.z = camera.aspect < .82 ? 12 : 10.4
      camera.updateProjectionMatrix()
      renderer.render(scene, camera)
      if (!sceneAnnounced) {
        sceneAnnounced = true
        signalSceneReady()
      }
    }

    const onPointerMove = (event) => {
      if (!finePointer) return
      const bounds = mount.getBoundingClientRect()
      pointer.x = ((event.clientX - bounds.left) / bounds.width - .5) * 2
      pointer.y = ((event.clientY - bounds.top) / bounds.height - .5) * 2
    }
    const onPointerLeave = () => { pointer.x = 0; pointer.y = 0 }

    const clamp = (value) => Math.min(1, Math.max(0, value))
    const smoothstep = (value) => {
      const amount = clamp(value)
      return amount * amount * (3 - 2 * amount)
    }
    const poseVector = (base, poses) => {
      const total = poses.reduce((sum, [, weight]) => sum + weight, 0)
      const result = base.clone().multiplyScalar(Math.max(0, 1 - total))
      for (const [pose, weight] of poses) result.addScaledVector(pose, weight)
      return total > 1 ? result.multiplyScalar(1 / total) : result
    }

    const updateScene = (time, progress = scrollProgress) => {
      const mode = actionRef.current
      const typingGain = mode === 'rest' ? .12 : mode === 'read' || mode === 'think' ? .36 : mode === 'code' ? 1.55 : 1
      const leftTap = Math.max(0, Math.sin(time * (mode === 'code' ? 13 : 9))) * .055 * typingGain
      const rightTap = Math.max(0, Math.sin(time * (mode === 'code' ? 13 : 9) + Math.PI)) * .055 * typingGain
      wristLeft.set(-.37, 1.72 + leftTap, -.89)
      wristRight.set(.37, 1.72 + rightTap, -.89)
      elbowLeft.y = 1.61 + leftTap * .45
      elbowRight.y = 1.61 + rightTap * .45
      const autoWave = mode === 'auto' ? smoothstep((progress - .06) / .3) : 0
      const poseResponse = reducedMotion ? 1 : .08
      manualWaveBlend += ((mode === 'wave' ? 1 : 0) - manualWaveBlend) * poseResponse
      stretchBlend += ((mode === 'stretch' ? 1 : 0) - stretchBlend) * poseResponse
      roamBlend += ((mode === 'roam' ? 1 : 0) - roamBlend) * poseResponse
      thinkBlend += ((mode === 'think' ? 1 : 0) - thinkBlend) * poseResponse
      celebrateBlend += ((mode === 'celebrate' ? 1 : 0) - celebrateBlend) * poseResponse
      readBlend += ((mode === 'read' ? 1 : 0) - readBlend) * poseResponse
      restBlend += ((mode === 'rest' ? 1 : 0) - restBlend) * poseResponse
      const waveProgress = Math.max(autoWave, manualWaveBlend)
      const waveSwing = reducedMotion ? 0 : Math.sin(time * 5.8) * .13
      const waveElbowLeft = new THREE.Vector3(-.72, 1.99, .02)
      const waveWristLeft = new THREE.Vector3(-.95 + waveSwing, 2.29 + Math.cos(time * 5.8) * (reducedMotion ? 0 : .035), -.06)
      const waveElbowRight = new THREE.Vector3(.72, 1.99, .02)
      const waveWristRight = new THREE.Vector3(.95 - waveSwing, 2.29 + Math.cos(time * 5.8) * (reducedMotion ? 0 : .035), -.06)
      const stretchElbowLeft = new THREE.Vector3(-.66, 2.27, .02)
      const stretchWristLeft = new THREE.Vector3(-.76, 2.58, -.02)
      const stretchElbowRight = new THREE.Vector3(.66, 2.27, .02)
      const stretchWristRight = new THREE.Vector3(.76, 2.58, -.02)
      const thinkElbowRight = new THREE.Vector3(.49, 1.79, -.32)
      const thinkWristRight = new THREE.Vector3(.25, 2.04, -.43)
      const celebrateElbowLeft = new THREE.Vector3(-.75, 2.18, .02)
      const celebrateWristLeft = new THREE.Vector3(-.94, 2.5, -.02)
      const celebrateElbowRight = new THREE.Vector3(.75, 2.18, .02)
      const celebrateWristRight = new THREE.Vector3(.94, 2.5, -.02)
      const readElbowLeft = new THREE.Vector3(-.52, 1.7, -.32)
      const readWristLeft = new THREE.Vector3(-.24, 1.86, -.55)
      const readElbowRight = new THREE.Vector3(.48, 1.76, -.32)
      const readWristRight = new THREE.Vector3(.2, 1.96, -.48)
      const restElbowLeft = new THREE.Vector3(-.49, 1.36, -.24)
      const restWristLeft = new THREE.Vector3(-.26, 1.18, -.5)
      const restElbowRight = new THREE.Vector3(.49, 1.36, -.24)
      const restWristRight = new THREE.Vector3(.26, 1.18, -.5)
      const baseElbowLeft = new THREE.Vector3(-.56, 1.61 + leftTap * .45, -.48)
      const baseWristLeft = new THREE.Vector3(-.37, 1.72 + leftTap, -.89)
      const baseElbowRight = new THREE.Vector3(.56, 1.61 + rightTap * .45, -.48)
      const baseWristRight = new THREE.Vector3(.37, 1.72 + rightTap, -.89)
      const posesLeft = [[waveElbowLeft, waveProgress], [stretchElbowLeft, stretchBlend], [celebrateElbowLeft, celebrateBlend], [readElbowLeft, readBlend], [restElbowLeft, restBlend]]
      const wristsLeft = [[waveWristLeft, waveProgress], [stretchWristLeft, stretchBlend], [celebrateWristLeft, celebrateBlend], [readWristLeft, readBlend], [restWristLeft, restBlend]]
      const posesRight = [[waveElbowRight, waveProgress], [stretchElbowRight, stretchBlend], [thinkElbowRight, thinkBlend], [celebrateElbowRight, celebrateBlend], [readElbowRight, readBlend], [restElbowRight, restBlend]]
      const wristsRight = [[waveWristRight, waveProgress], [stretchWristRight, stretchBlend], [thinkWristRight, thinkBlend], [celebrateWristRight, celebrateBlend], [readWristRight, readBlend], [restWristRight, restBlend]]
      elbowLeft.copy(poseVector(baseElbowLeft, posesLeft))
      wristLeft.copy(poseVector(baseWristLeft, wristsLeft))
      elbowRight.copy(poseVector(baseElbowRight, posesRight))
      wristRight.copy(poseVector(baseWristRight, wristsRight))
      connectLimb(arms[0], shoulderLeft, elbowLeft)
      connectLimb(arms[1], elbowLeft, wristLeft)
      connectLimb(arms[2], shoulderRight, elbowRight)
      connectLimb(arms[3], elbowRight, wristRight)
      hands[0].position.copy(wristLeft)
      hands[1].position.copy(wristRight)
      hands[0].rotation.x = Math.sin(time * 9) * .045
      hands[1].rotation.x = Math.sin(time * 9 + Math.PI) * .045
      hands[0].rotation.z = waveProgress * (Math.sin(time * 5.8) * .2)
      hands[1].rotation.z = -waveProgress * (Math.sin(time * 5.8) * .2)
      hands[0].rotation.z -= stretchBlend * .18
      hands[1].rotation.z += stretchBlend * .18
      hands[1].rotation.x += thinkBlend * -.48 + readBlend * .12
      hands[0].rotation.x += readBlend * .12
      documentProp.visible = readBlend > .08
      const breath = Math.sin(time * .9) * .012
      torso.position.y = 1.12 + breath - restBlend * .045 + celebrateBlend * Math.abs(Math.sin(time * 5)) * .025
      torso.rotation.x = -.1 + breath * .5 - stretchBlend * .12 + restBlend * .12
      torso.rotation.z = Math.sin(time * .8) * .035 * roamBlend
      hood.position.y = 2.1 + breath
      head.position.y = 2.15 + breath
      head.rotation.y = Math.sin(time * .42) * .035 + Math.sin(time * .9) * .36 * roamBlend + pointer.x * .19
      head.rotation.x = Math.sin(time * .68) * .012 + pointer.y * .06 + thinkBlend * .12 + restBlend * .08 + readBlend * .06
      eyes.forEach((eye, index) => {
        eye.position.x = (index === 0 ? -.075 : .075) + pointer.x * .014
        eye.position.y = 2.2 - pointer.y * .012
      })
      hood.rotation.y = head.rotation.y * .45
      const autoTurn = mode === 'auto' ? smoothstep(progress / .2) : 0
      const turnAmount = mode === 'wave' ? 1 : autoTurn
      character.rotation.y = Math.PI * turnAmount + Math.sin(time * .72) * .3 * roamBlend + celebrateBlend * .16
      character.position.x = Math.sin(time * .72) * .045 * roamBlend
      particleField.position.y = Math.sin(time * .28) * .025
      greenLight.intensity = 3 + Math.sin(time * 1.2) * .22
      cyanLight.intensity = 1.25 + Math.sin(time * .75 + 1) * .1
      camera.position.x += (pointer.x * .34 + Math.sin(time * .18) * .035 - camera.position.x) * .018
      camera.position.y += (3.2 + pointer.y * -.16 + Math.sin(time * .22) * .025 - camera.position.y) * .018
      camera.lookAt(0, 1.72, .1)
      if (time - lastTextureUpdate > .16) {
        screen.draw(time)
        lastTextureUpdate = time
      }
    }
    updateSceneRef.current = () => { updateScene(elapsed, scrollProgress); renderer.render(scene, camera) }

    const updateScrollProgress = () => {
      const sceneTop = mount.getBoundingClientRect().top + window.scrollY
      const turnStart = Math.max(0, sceneTop - window.innerHeight * .28)
      scrollProgress = clamp((window.scrollY - turnStart) / (window.innerHeight * .64))
      scrollProgressRef.current = scrollProgress
      const nextGreetingState = actionRef.current === 'wave' || (actionRef.current === 'auto' && scrollProgress >= .025)
      if (nextGreetingState !== greetingState) {
        greetingState = nextGreetingState
        setGreetingVisible(nextGreetingState)
      }
      if (reducedMotion) {
        updateScene(elapsed, scrollProgress)
        renderer.render(scene, camera)
      }
    }

    const renderLoop = (timestamp) => {
      frame = 0
      if (!inView || document.hidden || reducedMotion) return
      elapsed = timestamp * .001
      updateScene(elapsed, scrollProgress)
      renderer.render(scene, camera)
      frame = window.requestAnimationFrame(renderLoop)
    }
    const resume = () => {
      if (frame || !inView || document.hidden) return
      if (reducedMotion) { renderer.render(scene, camera); return }
      frame = window.requestAnimationFrame(renderLoop)
    }
    const pause = () => {
      if (!frame) return
      window.cancelAnimationFrame(frame)
      frame = 0
    }
    const onMotionPreferenceChange = (event) => {
      reducedMotion = event.matches
      if (reducedMotion) { pause(); renderer.render(scene, camera) }
      else resume()
    }
    const observer = typeof IntersectionObserver !== 'undefined'
      ? new IntersectionObserver(([entry]) => { inView = entry.isIntersecting; if (inView) resume(); else pause() }, { threshold: .05 })
      : null

    resize()
    observer?.observe(mount)
    mount.addEventListener('pointermove', onPointerMove, { passive: true })
    mount.addEventListener('pointerleave', onPointerLeave, { passive: true })
    window.addEventListener('resize', resize, { passive: true })
    window.addEventListener('scroll', updateScrollProgress, { passive: true })
    document.addEventListener('visibilitychange', resume)
    motionPreference.addEventListener?.('change', onMotionPreferenceChange)
    updateScrollProgress()
    if (!reducedMotion) resume()

    return () => {
      pause()
      observer?.disconnect()
      mount.removeEventListener('pointermove', onPointerMove)
      mount.removeEventListener('pointerleave', onPointerLeave)
      window.removeEventListener('resize', resize)
      window.removeEventListener('scroll', updateScrollProgress)
      document.removeEventListener('visibilitychange', resume)
      motionPreference.removeEventListener?.('change', onMotionPreferenceChange)
      updateSceneRef.current = null
      const disposedGeometries = new Set()
      const disposedMaterials = new Set()
      scene.traverse((object) => {
        if (object.geometry && !disposedGeometries.has(object.geometry)) {
          object.geometry.dispose()
          disposedGeometries.add(object.geometry)
        }
        if (object.material) {
          const list = Array.isArray(object.material) ? object.material : [object.material]
          list.forEach((material) => {
            if (disposedMaterials.has(material)) return
            if (material.map) material.map.dispose()
            material.dispose()
            disposedMaterials.add(material)
          })
        }
      })
      renderer.dispose()
      renderer.forceContextLoss()
      renderer.domElement.remove()
    }
  }, [])

  return (
    <div className="workstation-scene-slot" ref={mountRef}>
      {unsupported && staticFallback()}
      <div className={`workstation-greeting${greetingVisible ? ' is-visible' : ''}`} aria-hidden={!greetingVisible} aria-live="polite" aria-atomic="true">
        <span><i /> OPERATOR / SOCIAL MODE</span>
        <p>Hi! Glad you’re here.</p>
      </div>
    </div>
  )
}
