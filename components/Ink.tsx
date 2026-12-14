import { useId } from 'react'

const icons: Record<string, string> = {
  arrow: 'M3 12q8 .4 16-.2m-6-6 6.5 6-6.5 6',
  diagonal: 'M5 19 18 6M8 6l10-.3.3 11',
  download: 'M12 2.8l-.3 12m-4.3-4.5 4.4 4.8 4.8-4.6M4 16v4l16-.3v-4',
  pin: 'M19.4 9c0 5.3-7.5 12.5-7.5 12.5S4.6 14.2 4.6 9a7.4 7.4 0 1 1 14.8 0ZM14.5 9a2.6 2.6 0 1 1-5.2 0 2.6 2.6 0 0 1 5.2 0Z',
  mail: 'M2.5 5.4 21.2 5l.3 14-19 .4zM3 6l9.2 7L21 6.2M3 18l6-6m12 6-6-6',
  linkedin:
    'M3 3.5l17.7-.5.3 18-18 .2ZM7.2 10v7m0-10v.2M11 17v-7m0 3c.5-4 6-4.5 6 .5V17',
  github:
    'M8 20c-4 1.2-4.6-2.4-6-2.6m14.5 5v-3c0-1.4-.3-2.1-1-2.5 3.1-.4 6.1-1.6 6.1-6.5 0-1.5-.5-2.7-1.4-3.8.3-1.2.2-2.5-.3-3.6-1.2-.2-2.6.6-3.8 1.4a14 14 0 0 0-7.2 0C7.6 3.5 6.1 2.8 5 3.1c-.5 1.2-.6 2.4-.2 3.5-1 1.1-1.5 2.4-1.5 3.8 0 4.8 3 6.1 6.1 6.5-.7.6-1 1.4-1 2.5v3',
  menu: 'M3 6l18-.3M3 12l17.5.2M3 18l18-.4',
  close: 'm5 5 14 14M19 5 5 19',
  bot: 'M4 9q0-2 2-2l12-.2q2 0 2 2l.4 9q0 1.8-2 2L6 20q-2 0-2-2ZM12 7V3m-1 0a1.1 1.1 0 1 0 2 0 1.1 1.1 0 1 0-2 0ZM1.5 11v5M22.5 11v5M8 11v2m8-2v2m-7 3q3 2 6-.3',
  plane: 'M2 10.5 22 3l-5.4 18-5.3-6-4 .8.1-4.5L22 3 10.9 14.7',
  code: 'm7.7 5-6 7 6 6m8.7-13 6 7-6 6m-3-16-3.4 20',
  database:
    'M3.5 6c0-5 17-5 17 0s-17 5-17 0Zm0 0v12c0 5 17 5 17 0V6M3.5 12c0 5 17 5 17 0',
  gear: 'm10 2 4-.2.7 3 2 .8 2.5-1.2 2 3-2 2.2.4 2.5 2.4 1.2-1 3.6-2.8-.1-1.8 1.6-.2 2.6-3.7 1-1.4-2.6-2.5-.4-2 1.6-2.6-2.6 1.2-2.7-.9-2.1L2 12l.2-3.5 2.8-.8 1.2-2.2-.7-2.2 3.1-1.5L10 4ZM16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z',
  chart: 'M3 2v19l19-.3M7 17v-4m5 4V9m5 8V6M5 10l5-5 4 1L21 2',
  scan: 'M3 8V3h5m8 0h5v5m0 8v5h-5m-8 0H3v-5M5 12q7-9 14 0-7 9-14 0Zm9 0a2 2 0 1 1-4 0 2 2 0 0 1 4 0Z',
  tools: 'm6 20 8-8c5 1.5 8-2 7-7l-4 4-3-3 3-4c-5-.4-8.6 3-6.5 8l-8 8z',
  book: 'M3 4q4-1 9 2 5-3 9-2v15q-4-1-9 2-5-3-9-2Zm9 2v15',
  briefcase:
    'M2.5 7 21 6.7l.5 14-19 .3zM8 7V4h8v3M3 11q8 5 18-.3m-10.6 2.8v2h3v-2',
  folder: 'M2 6h7l2 2 10-.2.4 11.5-19 .4z',
  reset: 'M3 10a9 9 0 1 1 1.2 8M3 4v6h6',
  back: 'M21 12H4m6-6-6 6 6 6',
  star: 'm11 2 2 7 7 2-7 2-2 8-2-8-7-2 7-2z',
}
export function Icon({
  name,
  size = 22,
  className = '',
}: {
  name: string
  size?: number
  className?: string
}) {
  return (
    <svg
      className={'icon ' + className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={icons[name] || icons.code} />
    </svg>
  )
}
export function Underline() {
  return (
    <svg
      className="ink-underline"
      viewBox="0 0 300 14"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path
        d="M2 7Q122 -1 295 5M20 11Q174 4 276 8"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
    </svg>
  )
}
export function Art({ kind, project }: { kind: string; project?: string }) {
  const id = 'h' + useId().replace(/[^a-z0-9]/gi, '')
  const shade = 'url(#' + id + ')'
  const paper = '#fafaf4'
  const chart = (
    <>
      <path d="M69 19 242 17l2 94-175 3z" fill={paper} />
      <path
        d="m74 24 163-2 1 83-164 3zM69 113l175-3-5 6-168 4zM143 117l-3 10-23 5 76-2-23-4-3-10"
        fill={shade}
      />
      <path d="M87 86V38m0 48 71-.7" />
      <path
        className={project === 'uber-fare-prediction' ? 'forecast' : undefined}
        pathLength="1"
        d="M92 71l13-8 10 2 13-19 9 5 17-17"
      />
      {[18, 28, 21, 33, 38, 46].map((v, i) => (
        <path
          className={project === 'ibm-hr-analytics' ? 'attrition' : undefined}
          style={{ animationDelay: -i * 0.24 + 's' }}
          key={i}
          d={`M${92 + i * 11} 84v-${v * 0.68}h6v${v * 0.68}z`}
          fill={shade}
        />
      ))}
      <circle cx="194" cy="53" r="18" fill={shade} />
      <path d="M194 53V34a19 19 0 0 1 19 20z" fill={paper} />
      <path d="M171 83h48m-48 6h36m-36 6h42" />
    </>
  )
  const parking = (
    <>
      <path
        d="M49 122l163-23M33 129l90-11M225 96l-1-48 8-2 3 47z"
        fill={shade}
      />
      <g>
        <path
          d="m62 83 15-8 16-26q3-5 11-6l42-5q11 0 17 6l20 18 22 6q7 2 8 11l2 17-14 11-102 13-38-13z"
          fill={paper}
        />
        <path d="m78 75 37 7 67-12-16-7-28 2-29 6-16-1 9-21 39-6 12 21M115 82l-5 12-46-8m46 8 98-15M61 101l42 12 99-16M125 85l-2 18m40-25 1 16" />
        <path d="m103 49-7 19 17 1 23-5-9-18z" fill={shade} />
        <path d="m134 46 8 17 31-3-16-15z" fill={shade} />
        {[
          [124, 106, 8, 13],
          [193, 95, 7, 12],
        ].map(([x, y, rx, ry]) => (
          <g key={x} transform={`translate(${x} ${y})`}>
            <ellipse rx={rx} ry={ry} fill={shade} />
            {/* Rotate in the wheel plane before applying perspective. */}
            <g transform={`scale(${rx / ry} 1)`}>
              <circle r="9" fill={paper} strokeWidth="1.2" />
              <path
                className="tire-spokes"
                d="M0 -9V9M-7.8 -4.5L7.8 4.5M-7.8 4.5L7.8 -4.5"
              />
              <circle r="2" fill={paper} />
            </g>
          </g>
        ))}
        <path d="m69 90 14 3 2 5-17-4zM93 97l12 2-2 5-12-2z" fill={shade} />
      </g>
      <path d="m218 31 39-11 13 8-11 18-33 8-10-9z" fill={paper} />
      <path
        d="m218 31 13 9 39-12m-40 13-4 13m30-8 10 7 7-13-9-4"
        fill={shade}
      />
      <path d="m218 52-30 22m28-28-41 9" strokeDasharray="3 5" />
      <path d="m83 78 32 6 59-12" strokeWidth="2.4" />
    </>
  )
  const factory = (
    <>
      <path
        d="m59 76 35-26 1 18 34-27 1 18 32-23 1 20 29-10 1 50-133 27z"
        fill={paper}
      />
      <path
        d="m59 77 1 46-21-13-2-38 22 5m3-5-21-7 33-25 20 9m4 15-20-6 31-25 19 8m7 13-19-5 27-22 18 7M48 66l3-44 11-2 6 32m-16-26 10-2m-1 96 132-28M49 84l5 3v19l-5-3z"
        fill={shade}
      />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <path
          key={i}
          d={`m${68 + i * 19} ${83 - i * 3.8} 11-2v13l-11 2z`}
          fill={shade}
        />
      ))}
      <g transform="translate(210 82)">
        <g className="turn">
          <path
            d="m-7-26 11-1 2 7 6 3 7-3 6 9-5 6 1 7 6 4-4 10-8-1-6 4-1 7-11 1-3-7-6-3-6 3-7-9 5-6-1-7-6-4 4-10 8 1 6-4z"
            fill={shade}
          />
          <circle r="13" fill={paper} />
          <circle r="8" />
        </g>
      </g>
      <path d="M41 129l143-29m-91 25 70-14M55 14q-8-8 5-10" />
    </>
  )
  const document = (
    <>
      <path d="m101 18 75-3 21 20 3 87-97 5z" fill={paper} />
      <path d="m176 15 1 23 20-3" />
      <path
        className={project === 'qweb-report-suite' ? 'report-lines' : undefined}
        pathLength="1"
        d="M115 48 65-3m-65 13 61-3m-60 14 42-2m-41 16 39-2m-38 12 29-2m-38 12 25-1"
      />
      <circle cx="178" cy="92" r="18" fill={shade} />
      <path d="m166 108-4 23 12-7 7 8 2-23" fill={paper} />
      <circle cx="178" cy="92" r="12" fill={paper} />
      <path
        className={project === 'zatca-e-invoicing' ? 'verified' : undefined}
        pathLength="1"
        d="m171 92 5 5 9-11"
      />
    </>
  )
  const laptop = (
    <>
      <path d="m84 28 125-10 5 77-125 13z" fill={shade} />
      <path d="m90 33 113-9 5 65-114 13z" fill={paper} />
      <path d="m89 108 125-13 24 14-144 19-30-15z" fill={shade} />
      <path
        className={
          project === 'laptop-price-prediction' ? 'prediction' : 'screen-code'
        }
        d={
          project === 'laptop-price-prediction'
            ? 'M111 85L131 61L149 69L182 40M168 41L182 40L181 54'
            : 'm119 52-11 12 13 6m45-22 12 8-11 12m-18-27-11 35'
        }
      />
    </>
  )
  const database = (
    <>
      {[0, 1, 2].map((i) => (
        <g key={i} transform={`translate(0 ${i * 23})`}>
          <path d="M101 38v23c0 22 101 21 101-1V38" fill={shade} />
          <ellipse cx="151.5" cy="38" rx="50.5" ry="15" fill={paper} />
          <path
            className="migrate"
            style={{ animationDelay: -i * 0.65 + 's' }}
            d="M109 57q22 13 70 6"
          />
        </g>
      ))}
    </>
  )
  const network = (
    <>
      {[
        [85, 43],
        [216, 37],
        [206, 105],
      ].map(([x, y], i) => (
        <g key={i}>
          <path d={`M150 75 ${x} ${y}`} strokeDasharray="3 4" />
          <circle
            r="2.8"
            fill="currentColor"
            className="api-packet"
            style={
              {
                '--dx': x - 150 + 'px',
                '--dy': y - 75 + 'px',
                animationDelay: -i * 1.2 + 's',
              } as React.CSSProperties
            }
            cx="150"
            cy="75"
          />
          <rect
            x={x - 24}
            y={y - 15}
            width="48"
            height="30"
            rx="3"
            fill={shade}
          />
        </g>
      ))}
      <circle cx="150" cy="75" r="23" fill={paper} />
      <path d="m140 69-6 7 7 4m17-14 6 5-6 7m-6-15-5 20" />
    </>
  )
  const cart = (
    <g className="checkout">
      <path d="m79 32 17 5 15 57 83-6 13-48-107 8" fill={shade} />
      <path d="m110 95-4 10 88-5m-70-50 8 37m11-39 5 37m17-39 1 36m15-37-3 35m-69-16 91-7m-87 20 83-8" />
      <circle cx="123" cy="116" r="8" />
      <circle cx="183" cy="111" r="8" />
    </g>
  )
  const qr = (
    <>
      <path d="m107 13 83 3-3 113-85-3z" fill={paper} />
      <path d="m114 27 68 2-2 79-69-2zM133 119l22 .3" />
      {[
        [123, 37],
        [151, 38],
        [121, 67],
      ].map(([x, y]) => (
        <g key={x}>
          <rect x={x} y={y} width="20" height="20" />
          <rect x={x + 5} y={y + 5} width="10" height="10" fill={shade} />
        </g>
      ))}
      <path className="qr-reader" d="M115 33h63" strokeWidth="2.4" />
      <path d="m150 69h10v10h10m-19 7h13v9m5-31v8" />
    </>
  )
  const shapes: Record<string, React.ReactNode> = {
    parking,
    factory,
    chart,
    invoice: document,
    screen: laptop,
    database,
    network,
    cart,
    qr,
  }
  return (
    <svg
      className="sketch"
      data-project={project}
      viewBox="0 0 300 145"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <defs>
        <pattern id={id} width="4" height="4" patternUnits="userSpaceOnUse">
          <rect width="4" height="4" fill={paper} stroke="none" />
          <path d="m-1 4 6-5m-2 6 3-3" strokeWidth=".65" />
        </pattern>
      </defs>
      <g opacity=".45" strokeWidth=".8">
        <path d="m37 128 108-9m-78 11 162-16m-42 9 38-5" />
      </g>
      {shapes[kind] || network}
    </svg>
  )
}
