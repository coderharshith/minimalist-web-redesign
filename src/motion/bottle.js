import {
  BufferGeometry,
  Float32BufferAttribute,
  Camera,
  Scene,
  Mesh,
  RawShaderMaterial,
  Texture,
  Vector2,
  WebGLRenderer,
} from 'three'

// Continue the side colour just beyond the silhouette to allow a small turn
// without mirroring the label. Artwork is projected onto the curved front.
function surface(rows) {
  const xyz = [],
    uv = [],
    normal = [],
    indices = []
  const segments = 80
  rows.forEach(([y, l, r, curve = 0, depth = 1], i) => {
    const radius = (r - l) / 2
    for (let j = 0; j <= segments; j++) {
      const angle = (j / segments - 0.5) * Math.PI * 1.32
      const sin = Math.sin(angle),
        cos = Math.cos(angle)
      const x = (l + r) / 2 + sin * radius
      const v = y + curve * cos
      xyz.push(x - 150, 320 - v, cos * radius * depth)
      const u = cos > 0 ? x : sin < 0 ? l : r
      uv.push((70 + u) / 440, 1 - Math.max(y, v) / 640)
      normal.push(sin * depth, cos)
      if (i && j) {
        const a = i * (segments + 1) + j,
          b = a - segments - 1
        indices.push(b - 1, a - 1, a, b - 1, a, b)
      }
    }
  })
  const geometry = new BufferGeometry()
  geometry.setAttribute('position', new Float32BufferAttribute(xyz, 3))
  geometry.setAttribute('uv', new Float32BufferAttribute(uv, 2))
  geometry.setAttribute('side', new Float32BufferAttribute(normal, 2))
  geometry.setIndex(indices)
  return geometry
}

export function mountBottle(canvas, image, profile) {
  const options = { alpha: true, antialias: true }
  const context = canvas.getContext('webgl2', options)
  if (!context) return
  const renderer = new WebGLRenderer({ canvas, context, ...options })
  const scene = new Scene(),
    camera = new Camera()
  const texture = new Texture(image)
  texture.needsUpdate = true
  const tilt = new Vector2()
  const material = new RawShaderMaterial({
    uniforms: { tilt: { value: tilt }, pack: { value: texture } },
    vertexShader: `
      precision highp float;
      uniform vec2 tilt;
      attribute vec3 position;
      attribute vec2 uv, side;
      varying vec2 printed, facing;
      void main() {
        vec2 c=cos(tilt), s=sin(tilt);
        mat2 turn=mat2(c.x,-s.x,s.x,c.x);
        vec3 p=position;
        p.xz=turn*p.xz;
        p.yz=mat2(c.y,-s.y,s.y,c.y)*p.yz;
        gl_Position=vec4(p.xy/vec2(150.,320.),-p.z/300.,1.);
        printed=uv;
        facing=turn*side;
      }`,
    fragmentShader: `
      precision highp float;
      uniform sampler2D pack;
      uniform vec2 tilt;
      varying vec2 printed, facing;
      void main() {
        vec2 n=normalize(facing);
        vec3 label=texture2D(pack, printed).rgb;
        float softbox=exp(-42.*pow(abs(n.x+.46-tilt.x),2.));
        float edge=pow(1.-clamp(n.y,0.,1.),3.);
        float light=softbox*.095+edge*.07;
        gl_FragColor=vec4(label*(1.-n.x*tilt.x*.32)+light*min(1.,abs(tilt.x)*5.),1.);
      }`,
  })
  const model = new Mesh(surface(profile), material)
  model.frustumCulled = false
  scene.add(model)
  const scale = Math.min(2.5, Math.max(1, (canvas.clientHeight * window.devicePixelRatio) / 640))
  renderer.setSize(300 * scale, 640 * scale, false)
  return {
    draw(x, y) {
      tilt.set(x * 0.245, y * 0.065)
      renderer.render(scene, camera)
    },
    dispose() {
      texture.dispose()
      model.geometry.dispose()
      material.dispose()
      renderer.dispose()
    },
  }
}
