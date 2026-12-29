import { useId } from 'react'

function CreamTip({ id }) {
  return (
    <>
      <svg className="pipette nozzle" viewBox="0 0 96 306" preserveAspectRatio="none">
        <defs>
          <linearGradient id={id + '-tube'}>
            <stop stopColor="#bdbbb7" />
            <stop offset=".14" stopColor="#f0eee9" />
            <stop offset=".31" stopColor="#fff" />
            <stop offset=".64" stopColor="#e8e7e2" />
            <stop offset=".94" stopColor="#9d9c98" />
            <stop offset="1" stopColor="#d3d1ca" />
          </linearGradient>
          <linearGradient id={id + '-black'}>
            <stop stopColor="#101010" />
            <stop offset=".26" stopColor="#3d3e3f" />
            <stop offset=".8" stopColor="#101111" />
            <stop offset="1" stopColor="#212121" />
          </linearGradient>
        </defs>
        <path
          fill={'url(#' + id + '-tube)'}
          d="M-40 0H136L93 214Q88 237 66 241L55 298Q48 304 41 298L30 241Q8 237 3 214Z"
        />
        <path fill={'url(#' + id + '-black)'} d="M27 238Q48 242 69 238V259Q48 266 27 259Z" />
        <path stroke="white" opacity=".34" d="M27 243Q48 248 69 243M27 256Q48 261 69 256" />
        <ellipse cx="48" cy="298" rx="7.6" ry="4" fill="#bcb9b0" stroke="#efece9" />
        <ellipse cx="48" cy="299" rx="5" ry="2.4" fill="#fffcf4" />
      </svg>
      <span className="falling" />
      <svg className="swirl" viewBox="0 0 96 80">
        <defs>
          <radialGradient id={id + '-pearl'} cx=".36" cy=".2" r=".81">
            <stop stopColor="#fff" />
            <stop offset=".53" stopColor="#fafaf6" />
            <stop offset=".83" stopColor="#dedfdd" />
            <stop offset="1" stopColor="#b1b2b2" />
          </radialGradient>
        </defs>
        <g fill={'url(#' + id + '-pearl)'}>
          <path d="M6 52C1 31 23 20 52 20S90 33 90 48C90 69 65 78 39 76S10 65 6 52" />
          <path d="M11 44C9 23 31 18 58 18Q75 18 80 34C84 54 67 59 50 60C28 65 14 57 11 44" />
          <path d="M22 34C22 17 56 21 58 2Q70 20 66 29C61 45 30 54 22 34" />
        </g>
        <path
          stroke="#fff"
          strokeWidth="3.1"
          d="M14 39Q14 29 25 26M28 31Q30 27 39 24M19 61Q25 66 38 66"
        />
      </svg>
    </>
  )
}

export default function Dropper({ formula }) {
  const id = useId()
  if (formula === 'cream')
    return (
      <span className="dose cream" aria-hidden="true">
        <CreamTip id={id} />
      </span>
    )
  const gold = formula === 'gold'
  return (
    <span className={'dose ' + formula} aria-hidden="true">
      <svg className="pipette" viewBox="0 0 48 440" preserveAspectRatio="none">
        <defs>
          <linearGradient id={id + '-glass'}>
            <stop stopColor="#361d13" stopOpacity=".7" />
            <stop offset=".035" stopColor="white" stopOpacity=".95" />
            <stop offset=".09" stopColor="white" stopOpacity=".36" />
            <stop offset=".14" stopColor="#412619" stopOpacity=".62" />
            <stop offset=".19" stopColor="#e4a577" stopOpacity=".42" />
            <stop offset=".24" stopColor="#fffef8" stopOpacity=".87" />
            <stop offset=".31" stopColor="#fff" stopOpacity=".12" />
            <stop offset=".56" stopColor="#ffebdc" stopOpacity=".2" />
            <stop offset=".72" stopColor="#38190d" stopOpacity=".43" />
            <stop offset=".8" stopColor="#291103" stopOpacity=".78" />
            <stop offset=".9" stopColor="#f6caa1" stopOpacity=".53" />
            <stop offset=".96" stopColor="white" stopOpacity=".9" />
            <stop offset="1" stopColor="#462e1c" stopOpacity=".84" />
          </linearGradient>
          <linearGradient id={id + '-fluid'} x2="0" y2="1">
            <stop stopColor="#5d310e" stopOpacity=".7" />
            <stop offset=".022" stopColor="#fff" stopOpacity=".6" />
            <stop
              offset=".06"
              stopColor={gold ? '#e8900d' : '#ffeccb'}
              stopOpacity={gold ? '.82' : '.22'}
            />
            <stop
              offset=".7"
              stopColor={gold ? '#ffb005' : '#fff5df'}
              stopOpacity={gold ? '.9' : '.42'}
            />
            <stop offset=".94" stopColor="#995420" stopOpacity=".55" />
            <stop offset=".98" stopColor="#ffe8bd" stopOpacity=".85" />
            <stop offset="1" stopColor="#482308" />
          </linearGradient>
        </defs>
        <path
          fill={'url(#' + id + '-fluid)'}
          d="M5 240Q20 251 43 240V365C43 388 32 396 32 425V433Q24 440 16 433V425C16 396 5 388 5 365Z"
        />
        <path
          fill={'url(#' + id + '-glass)'}
          d="M1 0H47V364C47 388 35 400 35 422V433Q34 440 24 440T13 433V422C13 400 1 388 1 364Z"
        />
        <path
          d="M13 4V365Q13 382 19 397M4 237Q23 246 41 240M18 408L19 428"
          stroke="#fff"
          opacity=".84"
          strokeWidth="2.6"
        />
        <ellipse
          cx="24"
          cy="435"
          rx="10"
          ry="4"
          fill="#552f22"
          fillOpacity=".47"
          stroke="#fff"
          strokeWidth="1.4"
        />
      </svg>
      <span className="falling" />
      <span className="bead" />
    </span>
  )
}
