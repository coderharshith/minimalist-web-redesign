import { photo } from '../data/images'

// Paths follow the original pack shots at 330 × 480. The common studio
// background and baseline stay fixed when products have different proportions.
const pump =
  'M88 59V49Q88 43 97 43Q132 40 181 56L179 62Q142 55 129 55V84L143 86L146 94V128H143V138Q183 149 183 194V433Q183 450 155 450Q120 453 71 449Q45 447 45 432L44 196Q44 150 86 138V128H82V94L85 86L99 84V55Z'
const cutouts = {
  growth: [
    47,
    441,
    'M95 68Q96 48 117 48Q137 48 138 68Q137 110 145 123L159 130L162 177L151 183Q150 201 157 205Q180 216 180 240V414Q180 436 164 438Q118 443 73 438Q58 435 58 414L57 241Q57 214 81 205Q88 201 87 183L77 177L78 130L94 123Q98 103 95 68Z',
  ],
  shampoo: [
    76,
    409,
    'M88 79Q124 75 160 78L155 90V131Q185 148 185 184V384Q185 404 168 406Q126 412 78 405Q63 403 63 389L62 178Q62 149 95 130L93 90Z',
  ],
  wash: [
    98,
    375,
    'M93 101Q123 97 153 100L149 109V143Q174 154 174 183V357Q174 372 156 373Q122 376 86 372Q73 371 73 355V182Q73 156 98 143V110Z',
  ],
  lotion: [
    39,
    450,
    'M35 40H207L206 49Q190 99 174 381L170 393V433Q170 447 157 448Q120 452 79 448Q68 447 68 434V391L65 385Q49 75 35 49Z',
  ],
  delicate: [43, 451, pump],
  nourish: [44, 452, pump],
}
export default function CarePack({ id }) {
  const [top, bottom, outline] = cutouts[id]
  const height = bottom - top
  return (
    <svg className="care-cutout" aria-hidden="true" viewBox={`0 ${top} 240 ${height}`}>
      <clipPath id={'pack-' + id}>
        <path d={outline} />
      </clipPath>
      <image clipPath={'url(#pack-' + id + ')'} href={photo(id)} width="330" height="480" x="-45" />
    </svg>
  )
}
