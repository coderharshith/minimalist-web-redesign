import Application from './Application'

export default function SkinStudy({ product, active }) {
  return (
    <figure>
      <Application product={product} active={active} routine />
      <figcaption>AI illustration</figcaption>
    </figure>
  )
}
