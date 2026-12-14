import { useEffect, useRef } from 'react'

// Coordinates refer to the original 960 × 640 drawing. Only the gear turns.
export default function CoffeeMotion() {
  const ref = useRef<SVGSVGElement>(null)
  useEffect(() => {
    const svg = ref.current!
    const photo = svg.previousElementSibling as HTMLImageElement
    const source = svg.querySelector('image')!
    function show() {
      svg.style.visibility = 'visible'
    }
    function load() {
      source.setAttribute('href', photo.currentSrc || photo.src)
    }
    source.onload = show
    if (photo.complete) load()
    photo.addEventListener('load', load)
    return () => {
      photo.removeEventListener('load', load)
      source.onload = null
    }
  }, [])
  return (
    <svg
      ref={ref}
      className="sip-motion"
      aria-hidden="true"
      viewBox="0 0 960 640"
      fill="white"
      stroke="none"
    >
      <defs>
        <image id="sip-photo" width="960" height="640" />
      </defs>
      <circle cx="818" cy="114" r="57" />
      <svg x="768" y="64" width="100" height="100" viewBox="768 64 100 100">
        <use
          href="#sip-photo"
          className="sip-wheel"
          style={{ transformOrigin: '818px 114px' }}
        />
      </svg>
    </svg>
  )
}
