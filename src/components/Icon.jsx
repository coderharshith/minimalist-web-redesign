const shapes = {
  drop: <path d="M12 2C10 6 5 11 5 15a7 7 0 0 0 14 0c0-4-5-9-7-13ZM9 15q0 2 2 3" />,
  right: <path d="M3 12h18M13 4l8 8-8 8" />,
  external: <path d="M5 19 19 5M5 5h14v14" />,
  down: <path d="m5 9 7 7 7-7" />,
  search: (
    <>
      <circle cx="10.5" cy="10.5" r="7.8" />
      <path d="m16.5 16.5 5 5" />
    </>
  ),
  account: (
    <>
      <circle cx="12" cy="7" r="4.2" />
      <path d="M3 21a9 7.5 0 0 1 18 0" />
    </>
  ),
  bag: <path d="M4 7.5h16l1.1 14H2.9zM8 9V6a4 4 0 0 1 8 0v3" />,
  close: <path d="m5 5 14 14M19 5 5 19" />,
  spark: <path d="M10 4Q9 13 2 14q7 1 8 9 1-8 9-9-8-1-9-10ZM18 1v7M14.5 4.5h7" />,
  menu: <path d="M2 8h20M2 16h20" />,
}

export default function Icon({ name }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      {shapes[name]}
    </svg>
  )
}
