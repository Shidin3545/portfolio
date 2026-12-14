// Loaded only for the first eligible homepage visit in this browser session.
;(async function openSketchbook() {
  const dialog = document.querySelector('dialog.notebook-opening[open]')
  if (!dialog) return
  const request = new AbortController()
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  const shouldReduce = () =>
    reduced.matches && !document.documentElement.hasAttribute('data-play-sketches')
  const narrow = matchMedia('(max-width: 620px) and (orientation: portrait)')
  const started = Number(dialog.dataset.started) || performance.now()
  const elapsed = () => performance.now() - started
  const events = { signal: request.signal }
  const timers = []
  let frame = 0
  let closing = false

  function finish() {
    if (!dialog.isConnected) return
    dialog.dispatchEvent(new Event('opening:close'))
  }

  function smoothExit() {
    if (closing || shouldReduce()) return finish()
    closing = true
    dialog.classList.add('opening-handoff-fast')
    scheduleAt(elapsed() + 220, finish)
  }

  function scheduleAt(targetMs, fn) {
    const wait = Math.max(0, targetMs - elapsed())
    const id = setTimeout(fn, wait)
    timers.push(id)
    return id
  }

  dialog.addEventListener(
    'opening:end',
    () => {
      request.abort()
      cancelAnimationFrame(frame)
      timers.forEach(clearTimeout)
    },
    { once: true },
  )

  dialog.querySelectorAll('button').forEach((button) => {
    button.onclick = smoothExit
  })

  async function loadSvg(url) {
    const response = await fetch(url, events)
    if (!response.ok) throw Error('Sketch unavailable')
    const svg = new DOMParser().parseFromString(
      await response.text(),
      'image/svg+xml',
    ).documentElement
    if (svg.localName !== 'svg') throw Error('Invalid sketch')
    return svg
  }

  try {
    reduced.addEventListener('change', finish, events)
    if (shouldReduce()) return finish()
    const [art, signature] = await Promise.all([
      loadSvg('/art/opening.svg'),
      loadSvg('/art/opening-signature.svg'),
    ])
    if (!dialog.isConnected) return
    dialog.querySelector('.opening-drawing').append(art)
    dialog.querySelector('.opening-signature').append(signature)

    const mobilePositions = {
      factory: 'translate(9 2)',
      analytics: 'translate(281 5)',
      laptop: 'translate(65 153) scale(1)',
      intelligence: 'translate(9 418)',
      backend: 'translate(279 413)',
      coffee: 'translate(3 320) scale(.55)',
      education: 'translate(436 322) scale(.61)',
    }
    const groups = [...art.querySelectorAll('[data-section]')]
    const desktopPositions = groups.map((group) =>
      group.getAttribute('transform'),
    )
    function layout() {
      art.setAttribute(
        'viewBox',
        narrow.matches ? '0 0 510 572' : '0 0 960 390',
      )
      groups.forEach((group, i) =>
        group.setAttribute(
          'transform',
          (narrow.matches && mobilePositions[group.id]) || desktopPositions[i],
        ),
      )
    }
    layout()
    narrow.addEventListener('change', layout, events)

    // Draw a single path with opacity-gated stroke-dashoffset so round caps never leave dots before a stroke begins.
    function drawPath(path, startMs, durationMs, easing = 'ease-out') {
      const delay = startMs - elapsed()
      if (path.classList.contains('sig-dot')) {
        return path.animate([{ opacity: 0 }, { opacity: 1 }], {
          duration: Math.max(24, durationMs),
          delay,
          fill: 'both',
          easing: 'ease-out',
        })
      }
      const len = Math.max(1, path.getTotalLength())
      path.style.strokeDasharray = len + ' ' + (len + 8)
      const anim = path.animate(
        [
          { strokeDashoffset: len + 4, opacity: 0 },
          { strokeDashoffset: len, opacity: 1, offset: 0.01 },
          { strokeDashoffset: 0, opacity: 1 },
        ],
        {
          duration: Math.max(20, durationMs),
          delay,
          fill: 'both',
          easing,
        },
      )
      if (path.classList.contains('belt')) {
        anim.onfinish = () => {
          path.style.strokeDasharray = ''
          anim.cancel()
        }
      }
      return anim
    }

    function fadeElements(elements, startMs, durationMs, staggerMs = 0) {
      elements.forEach((el, index) => {
        el.animate([{ opacity: 0 }, { opacity: 1 }], {
          duration: durationMs,
          delay: startMs + index * staggerMs - elapsed(),
          fill: 'both',
          easing: 'ease-out',
        })
      })
    }

    function drawLaptop(group, startMs, durationMs) {
      const outlines = [...group.querySelectorAll(':scope > path:not(.key)')]
      const spread = 0.62
      const strokeDur = durationMs * (1 - spread)
      outlines.forEach((path, i) => {
        const t = startMs + (durationMs * spread * i) / outlines.length
        drawPath(path, t, strokeDur, 'cubic-bezier(0.22, 1, 0.36, 1)')
      })
      const keys = [...group.querySelectorAll('.key')]
      for (let row = 0; row < 4; row++) {
        fadeElements(
          keys.slice(row * 16, (row + 1) * 16),
          startMs + 640 + row * 120,
          280,
          8,
        )
      }
      fadeElements(
        [...group.querySelectorAll('.fine path, [clip-path] path')],
        startMs + 780,
        460,
      )
      fadeElements(
        [...group.querySelectorAll('text:not(.code-line)')],
        startMs + 840,
        320,
      )
    }

    function drawGroup(group, startMs, durationMs, spread = 0.72) {
      const shaded = new Set(
        group.querySelectorAll('.fine path, [clip-path] path'),
      )
      const paths = [
        ...group.querySelectorAll('path:not(.terminal-cursor)'),
      ].filter((path) => !shaded.has(path))
      const strokeDur = durationMs * (1 - spread)
      paths.forEach((path, index) => {
        const t = startMs + (durationMs * spread * index) / paths.length
        drawPath(path, t, strokeDur, 'cubic-bezier(0.22, 1, 0.36, 1)')
      })
      if (shaded.size) {
        fadeElements([...shaded], startMs + durationMs * 0.56, durationMs * 0.42)
      }
      fadeElements(
        [...group.querySelectorAll('text:not(.code-line)')],
        startMs + durationMs * 0.65,
        300,
      )
      fadeElements(
        [...group.querySelectorAll('.signal')],
        startMs + durationMs * 0.86,
        260,
      )
    }

    function drawSignature(group, startMs, totalDuration) {
      const charGroups = [...group.children]
      const wordBreaks = new Set([6, 9, 15])
      const steps = []
      let cursor = 0
      charGroups.forEach((charGroup, charIndex) => {
        if (wordBreaks.has(charIndex)) cursor += 18
        const paths = [...charGroup.querySelectorAll('path')]
        paths.forEach((path) => {
          const isDot = path.classList.contains('sig-dot')
          const len = Math.max(1, path.getTotalLength())
          const weight = isDot ? 11 : Math.max(18, Math.min(86, len))
          const stepStart = isDot ? cursor + 4 : cursor
          steps.push({ path, start: stepStart, dur: weight })
          cursor += isDot ? weight * 0.5 : weight * 0.86
        })
      })
      const maxEnd = steps.reduce((m, s) => Math.max(m, s.start + s.dur), 1)
      const scale = totalDuration / maxEnd
      steps.forEach(({ path, start, dur }) => {
        drawPath(
          path,
          startMs + start * scale,
          dur * scale,
          'cubic-bezier(0.32, 0.04, 0.24, 1)',
        )
      })
    }

    drawLaptop(art.querySelector('#laptop'), 160, 1200)
    const sequence = [
      ['factory', 1380, 1140],
      ['analytics', 1600, 1140],
      ['intelligence', 1820, 1140],
      ['backend', 2040, 1140],
      ['coffee', 2260, 1020],
      ['education', 2440, 1000],
    ]
    for (const [id, startMs, durationMs] of sequence) {
      drawGroup(art.querySelector('#' + id), startMs, durationMs)
    }
    const wires = art.querySelector('#wires')
    drawGroup(wires.querySelector('.wide-arrows'), 2820, 820, 0.6)
    drawGroup(wires.querySelector('.mobile-arrows'), 2820, 820, 0.6)

    drawSignature(signature.querySelector('#greeting'), 3680, 1770)
    const underlinePaths = [
      ...signature.querySelectorAll('#signature-line path'),
    ]
    underlinePaths.forEach((path, index) => {
      drawPath(
        path,
        5510 + index * 180,
        340,
        'cubic-bezier(0.22, 1, 0.36, 1)',
      )
    })

    const accessible = {
      laptop: 'Type Python code',
      factory: 'Animate manufacturing',
      analytics: 'Animate Excel and Power BI',
      intelligence: 'Animate computer vision and neural signals',
      backend: 'Animate database transfers',
    }
    const lines = [
      'orders = env["sale.order"]',
      'sales = orders.search([])',
      'total = sum(sales.mapped(',
      '    "amount_total"))',
    ]
    const codeWithComment = [...lines.slice(0, 3), lines[3] + '  # ERP']
    const nodes = [...art.querySelectorAll('.code-line')]
    const cursor = art.querySelector('.terminal-cursor')
    const baseCount = lines.join('').length
    const typingStart = 1240
    const charInterval = 32
    let extraCodeStart = Infinity
    let previousCount = -1
    let typingActive = false

    function startTyping() {
      if (typingActive || closing) return
      typingActive = true
      frame = requestAnimationFrame(tickTyping)
    }

    function tickTyping() {
      try {
        if (closing || !dialog.isConnected) return
        const time = elapsed()
        const extraDone = extraCodeStart < Infinity
        const maxCount = extraDone ? baseCount + 7 : baseCount
        const extraCount = extraDone
          ? Math.min(
              7,
              Math.max(
                0,
                Math.floor(
                  (time -
                    Math.max(
                      typingStart + baseCount * charInterval,
                      extraCodeStart,
                    )) /
                    50,
                ),
              ),
            )
          : 0
        let count =
          Math.min(
            baseCount,
            Math.max(0, Math.floor((time - typingStart) / charInterval)),
          ) + extraCount
        if (count !== previousCount) {
          previousCount = count
          let row = 0
          let column = 0
          let remaining = count
          nodes.forEach((node, i) => {
            const visible = codeWithComment[i].slice(0, Math.max(0, remaining))
            if (node.textContent !== visible) node.textContent = visible
            if (visible) {
              row = i
              column = visible.length
            }
            remaining -= codeWithComment[i].length
          })
          cursor.setAttribute(
            'transform',
            'translate(' + (53 + column * 5.1) + ' ' + (65 + 19 * row) + ')',
          )
        }
        if (count >= maxCount) {
          typingActive = false
          frame = 0
          return
        }
        frame = requestAnimationFrame(tickTyping)
      } catch (_) {
        finish()
      }
    }

    Object.entries(accessible).forEach(([id, label]) => {
      const group = art.querySelector('#' + id)
      group.setAttribute('role', 'button')
      group.setAttribute('aria-label', label)
      group.setAttribute('tabindex', '0')
      function activate() {
        group.classList.add('sketch-active')
        if (id === 'laptop') {
          extraCodeStart = Math.min(extraCodeStart, elapsed())
          if (elapsed() >= typingStart) startTyping()
        }
        group.getAnimations({ subtree: true }).forEach((animation) => {
          if ('CSSAnimation' in window && animation instanceof CSSAnimation)
            animation.playbackRate = 1.8
        })
        group
          .querySelectorAll('animateMotion')
          .forEach((signal) => signal.beginElement())
      }
      function reset() {
        group.classList.remove('sketch-active')
        group.getAnimations({ subtree: true }).forEach((animation) => {
          if ('CSSAnimation' in window && animation instanceof CSSAnimation)
            animation.playbackRate = 1
        })
      }
      group.addEventListener('pointerenter', activate, events)
      group.addEventListener('pointerdown', activate, events)
      group.addEventListener('pointerleave', reset, events)
      group.addEventListener('pointercancel', reset, events)
      group.addEventListener('blur', reset, events)
      group.addEventListener(
        'keydown',
        (event) => {
          if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault()
            activate()
          }
        },
        events,
      )
    })

    scheduleAt(1200, () => {
      dialog.classList.add('screen-on')
      startTyping()
    })
    scheduleAt(3450, () => dialog.classList.add('sketch-alive'))
    scheduleAt(5960, () => dialog.classList.add('opening-signed'))
    scheduleAt(7040, () => {
      closing = true
      dialog.classList.add('opening-handoff')
    })
    scheduleAt(7600, finish)
    dialog.dispatchEvent(new Event('opening:ready'))
  } catch (_) {
    finish()
  }
})()
