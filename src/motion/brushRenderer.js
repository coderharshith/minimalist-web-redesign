import {
  BufferGeometry,
  BufferAttribute,
  Camera,
  GLSL3,
  LinearFilter,
  Mesh,
  NoBlending,
  RawShaderMaterial,
  Scene,
  Texture,
  Vector2,
  WebGLRenderer,
} from 'three'
import fragmentShader from './paper.frag?raw'

// A single triangle covers the screen, but fragments are shaded only around the stroke.
export function createRenderer(canvas, image, skin, path, cream) {
  const options = {
    alpha: true,
    antialias: false,
    premultipliedAlpha: true,
    depth: false,
    stencil: false,
  }
  const context = canvas.getContext('webgl2', options)
  if (!context) return null
  const renderer = new WebGLRenderer({ canvas, context, ...options })
  renderer.autoClear = false
  renderer.setClearColor(0, 0)
  const scene = new Scene()
  const camera = new Camera()
  const texture = new Texture(image)
  texture.minFilter = LinearFilter
  texture.generateMipmaps = false
  texture.needsUpdate = true
  const uniforms = {
    photo: { value: texture },
    resolution: { value: new Vector2() },
    imageSize: { value: new Vector2() },
    brush: { value: 0 },
    skin: { value: skin },
    cream: { value: cream },
    dosing: { value: false },
    path: { value: path },
    count: { value: 0 },
  }
  const geometry = new BufferGeometry()
  geometry.setAttribute(
    'position',
    new BufferAttribute(new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0]), 3),
  )
  const material = new RawShaderMaterial({
    glslVersion: GLSL3,
    uniforms,
    blending: NoBlending,
    depthWrite: false,
    depthTest: false,
    vertexShader: 'in vec3 position; void main(){gl_Position=vec4(position,1.);}',
    fragmentShader,
  })
  const mesh = new Mesh(geometry, material)
  mesh.frustumCulled = false
  scene.add(mesh)

  return {
    resize({ width, height, iw, ih, radius }) {
      const scale = Math.min(1.5, window.devicePixelRatio)
      renderer.setSize(Math.round(width * scale), Math.round(height * scale), false)
      uniforms.resolution.value.set(canvas.width, canvas.height)
      uniforms.imageSize.value.set(iw, ih)
      uniforms.brush.value = radius
    },
    draw(count, dosing) {
      uniforms.dosing.value = dosing
      renderer.clear()
      if (!count) return
      const h = canvas.height,
        w = canvas.width
      let left = w,
        right = 0,
        bottom = h,
        top = 0
      for (let i = 0; i < count * 4; i += 4) {
        const x = w / 2 + h * path[i],
          y = h / 2 + h * path[i + 1],
          pad = h * (path[i + 2] + uniforms.brush.value * 0.85)
        left = Math.min(left, x - pad)
        right = Math.max(right, x + pad)
        bottom = Math.min(bottom, y - pad)
        top = Math.max(top, y + pad)
      }
      uniforms.count.value = count
      renderer.setScissor(
        Math.floor(left),
        Math.floor(bottom),
        Math.ceil(right - left) + 1,
        Math.ceil(top - bottom) + 1,
      )
      renderer.setScissorTest(true)
      renderer.render(scene, camera)
      renderer.setScissorTest(false)
    },
    dispose() {
      geometry.dispose()
      material.dispose()
      texture.dispose()
      renderer.dispose()
    },
  }
}
