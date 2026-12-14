import Head from 'next/head'
import Link from 'next/link'
import { useRouter } from 'next/router'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Icon, Art, Underline } from './Ink'
import { contact, type Project } from '@/lib/portfolio'
import dynamic from 'next/dynamic'
const Chat = dynamic(() => import('./Chat'), { ssr: false })
export const navigation = [
  ['/', 'Home'],
  ['/about', 'About'],
  ['/skills', 'Skills'],
  ['/experience', 'Experience'],
  ['/projects', 'Projects'],
  ['/education', 'Education'],
  ['/contact', 'Contact'],
]
export const cv = '/shidin-shyju-cv.pdf'
export function CVButton({ small = false }: { small?: boolean }) {
  return (
    <a className={'button cv ' + (small ? 'small' : '')} href={cv} download>
      <Icon name="download" size={17} />
      Download CV
    </a>
  )
}
export function Meta({
  title,
  description = 'Shidin Shyju’s engineering notebook. Explore Odoo development, Python backends, applied AI and data analytics projects.',
}: {
  title: string
  description?: string
}) {
  const router = useRouter()
  const base = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, '')
  const url = base ? base + router.asPath.split('?')[0] : undefined
  return (
    <Head>
      <title>{title + ' · Shidin Shyju'}</title>
      <meta name="description" content={description} />
      <meta property="og:title" content={title + ' · Shidin Shyju'} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content="website" />
      <meta name="theme-color" content="#faf9f5" />
      <meta
        property="og:image"
        content={(base || '') + '/art/shidin-workspace-1200.webp'}
      />
      {url && <link rel="canonical" href={url} />}
      {url && <meta property="og:url" content={url} />}
      <link rel="icon" href="/favicon.svg" />
    </Head>
  )
}
export function Social({ labels = false }: { labels?: boolean }) {
  const links = [
    { icon: 'linkedin', name: 'LinkedIn', href: contact.linkedin },
    { icon: 'github', name: 'GitHub', href: contact.github },
    {
      icon: 'mail',
      name: 'Email',
      href: contact.email ? 'mailto:' + contact.email : '/contact',
    },
  ]
  return (
    <div className={'social ' + (labels ? 'labels' : '')}>
      {links
        .filter((x) => x.href)
        .map((x) => (
          <a
            key={x.name}
            href={x.href}
            aria-label={x.name}
            title={x.name}
            {...(x.href.startsWith('https')
              ? { target: '_blank', rel: 'noopener noreferrer' }
              : {})}
          >
            <Icon name={x.icon} size={22} />
            {labels && (
              <span>{x.name === 'Email' ? contact.email : x.name}</span>
            )}
          </a>
        ))}
    </div>
  )
}
const sketchKey = 'shidin.sketches.enabled'
const reducedQuery = '(prefers-reduced-motion: reduce)'

function setSketches(enabled: boolean) {
  document.documentElement.toggleAttribute('data-play-sketches', enabled)
  try {
    if (enabled) sessionStorage.setItem(sketchKey, '1')
    else sessionStorage.removeItem(sketchKey)
  } catch {
    // Private browsing may limit the opt-in to the current document.
  }
}

// A restored tab can have a live DOM but suspended SVG animations.
function resumeSketches(restart = false) {
  if (
    document.hidden ||
    (matchMedia(reducedQuery).matches &&
      !document.documentElement.hasAttribute('data-play-sketches'))
  )
    return
  document
    .querySelectorAll('.sip-wheel, .sketch[data-project], .notebook-opening')
    .forEach((el) => {
      el.getAnimations?.({ subtree: true }).forEach((animation) => {
        if (animation.playbackRate === 0) animation.playbackRate = 1
        if (restart) animation.currentTime = 0
        if (animation.playState === 'paused' || restart) animation.play()
      })
    })
}

function SketchMotion() {
  const { pathname } = useRouter()
  const [playing, setPlaying] = useState(false)
  useEffect(() => {
    const preference = matchMedia(reducedQuery)
    const reset = () => {
      setSketches(false)
      setPlaying(false)
    }
    const restore = () => {
      if (preference.matches) {
        try {
          const enabled = sessionStorage.getItem(sketchKey) === '1'
          document.documentElement.toggleAttribute(
            'data-play-sketches',
            enabled,
          )
          setPlaying(enabled)
        } catch {
          // Keep the current in-page choice when storage is blocked.
        }
      } else reset()
      resumeSketches()
    }
    const resume = () => resumeSketches()
    restore()
    preference.addEventListener('change', reset)
    window.addEventListener('pageshow', restore)
    document.addEventListener('visibilitychange', resume)
    return () => {
      preference.removeEventListener('change', reset)
      window.removeEventListener('pageshow', restore)
      document.removeEventListener('visibilitychange', resume)
    }
  }, [])

  function toggle() {
    if (matchMedia(reducedQuery).matches) {
      setSketches(!playing)
      setPlaying(!playing)
      if (playing) return
    }
    resumeSketches(true)
    window.dispatchEvent(new Event('notebook:play'))
  }

  const hasSketches = pathname === '/' || pathname.startsWith('/projects')
  return (
    <button
      type="button"
      className="button small sketch-motion"
      data-replay={hasSketches || undefined}
      onClick={toggle}
    >
      <span>{playing ? 'Stop animations' : 'Play animations'}</span>
      <span>Replay animations</span>
    </button>
  )
}

export function Layout({ children }: { children: ReactNode }) {
  const router = useRouter(),
    [menu, setMenu] = useState(false),
    [chat, setChat] = useState(false),
    [chatLoaded, setChatLoaded] = useState(false)
  const toggle = useRef<HTMLButtonElement>(null),
    chatToggle = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    const close = () => setMenu(false)
    router.events.on('routeChangeStart', close)
    return () => router.events.off('routeChangeStart', close)
  }, [router.events])
  useEffect(() => {
    if (!menu) return
    const esc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenu(false)
        toggle.current?.focus()
      }
    }
    window.addEventListener('keydown', esc)
    return () => window.removeEventListener('keydown', esc)
  }, [menu])
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <header className="site-header">
        <div className="header-inner">
          <Link href="/" className="brand" aria-label="Shidin Shyju home">
            <span>SS</span>
            <i />
          </Link>
          <nav
            id="navigation"
            className={menu ? 'open' : ''}
            aria-label="Main navigation"
          >
            {navigation.map(([href, name]) => {
              const active =
                href === '/'
                  ? router.pathname === '/'
                  : router.asPath.split('?')[0].startsWith(href)
              return (
                <Link
                  prefetch={false}
                  key={href}
                  href={href}
                  className={active ? 'active' : ''}
                  aria-current={active ? 'page' : undefined}
                  aria-label={
                    name === 'Education' ? 'Education & Certifications' : name
                  }
                  onClick={() => setMenu(false)}
                >
                  {name}
                </Link>
              )
            })}
          </nav>
          <div className="head-actions">
            <CVButton small />
            <button
              ref={toggle}
              className="hamburger"
              aria-expanded={menu}
              aria-controls="navigation"
              aria-label={menu ? 'Close navigation' : 'Open navigation'}
              onClick={() => setMenu(!menu)}
            >
              <Icon name={menu ? 'close' : 'menu'} />
            </button>
          </div>
        </div>
      </header>
      <SketchMotion />
      <div className="margin-line" aria-hidden="true" />
      <main
        id="main"
        className={router.pathname === '/' ? 'wrap' : 'wrap page-enter'}
        key={router.asPath.split('?')[0]}
        tabIndex={-1}
      >
        {children}
      </main>
      <footer className="wrap">
        <span className="foot-name">Shidin Shyju</span>
        <span>Engineering notebook</span>
        <Link href="/contact">
          Contact <Icon name="diagonal" size={15} />
        </Link>
      </footer>
      {chatLoaded && (
        <Chat
          open={chat}
          close={() => {
            setChat(false)
            chatToggle.current?.focus()
          }}
        />
      )}
      <button
        ref={chatToggle}
        className="chat-launch"
        aria-expanded={chat}
        aria-label={
          chat ? 'Close portfolio assistant' : 'Open portfolio assistant'
        }
        onClick={() => {
          setChatLoaded(true)
          setChat(!chat)
        }}
      >
        <Icon name={chat ? 'close' : 'bot'} size={31} />
      </button>
    </>
  )
}
export function PageTitle({ title, desc }: { title: string; desc?: string }) {
  return (
    <div className="page-title">
      <Link className="backlink" href="/">
        <Icon name="back" size={16} /> Notebook home
      </Link>
      <h1>
        {title}
        <Underline />
      </h1>
      {desc && <p>{desc}</p>}
    </div>
  )
}
export function ProjectCard({ p }: { p: Project }) {
  return (
    <article className="project-card">
      <Link
        prefetch={false}
        className="project-art"
        href={'/projects/' + p.slug}
        aria-label={'Open ' + p.title}
        tabIndex={-1}
      >
        <Art kind={p.art} project={p.slug} />
      </Link>
      <div className="card-content">
        <div className="category">{p.categories[0]}</div>
        <h3>
          <Link href={'/projects/' + p.slug}>{p.short}</Link>
        </h3>
        <p>{p.overview}</p>
        <div className="tags">
          {p.technologies.slice(0, 3).map((t) => (
            <span key={t}>{t}</span>
          ))}
        </div>
        <Link
          className="ink-link"
          aria-label={'View details for ' + p.short}
          href={'/projects/' + p.slug}
        >
          View details <Icon size={17} name="arrow" />
        </Link>
      </div>
    </article>
  )
}
