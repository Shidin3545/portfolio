import { useState, useEffect, useRef, type FormEvent } from 'react'
import { experience, profile, projects } from '@/lib/portfolio'
import { Icon } from './Ink'
import { welcome, questions } from '@/lib/chat-copy'
type Message = { answer: string; me?: boolean; href?: string; label?: string }
// Carry only an approved public topic, never previous free-form messages.
function contextualQuestion(question: string, previous?: Message) {
  const words = question
    .toLowerCase()
    .replace(/[^a-z ]/g, '')
    .trim()
  if (
    !previous?.href ||
    !words
      .split(/\s+/)
      .every((w) =>
        /^(?:first|second|third|last|one|and|what|how|which|tell|me|about|more|details|elaborate|explain|it|its|this|that|there|did|he|his|was|were|are|the|use|used|in|for|built|with|tech|stack|technologies|tools|technology|features|workflow|problem|solve|approach|when|year|dates|then|before|where|duration|please|project|company|role|start|joined|skills)$/.test(
          w,
        ),
      )
  )
    return question
  if (previous.href === '/projects') {
    const position = words.match(/\b(first|second|third|last)\b/)?.[0]
    if (!position) return question
    const list = previous.answer.split('\n')
    const index =
      position === 'last'
        ? list.length - 1
        : ['first', 'second', 'third'].indexOf(position)
    const selected = projects.find((p) => p.short === list[index])
    if (selected && question.length + selected.short.length < 400)
      return selected.short + ' ' + question
    return question
  }
  const project = projects.find((p) => previous.href === '/projects/' + p.slug)
  if (project && /^(his |what are his )?(skills|role|company)$/.test(words))
    return question
  const job = experience.find((e) =>
    previous.answer.startsWith(e.title + ' at '),
  )
  const topic =
    project?.short ||
    (previous.href === '/education'
      ? previous.answer.includes(profile.academy)
        ? 'certification'
        : 'degree'
      : previous.href === '/experience'
        ? job?.title
        : undefined)
  const contextual = topic + ' ' + question
  return topic && contextual.length <= 400 ? contextual : question
}
export default function Chat({
  open,
  close,
}: {
  open: boolean
  close: () => void
}) {
  const [messages, setMessages] = useState<Message[]>([]),
    [text, setText] = useState(''),
    [busy, setBusy] = useState(false)
  const input = useRef<HTMLInputElement>(null),
    body = useRef<HTMLDivElement>(null),
    pending = useRef<AbortController | null>(null)
  useEffect(() => () => pending.current?.abort(), [])
  useEffect(() => {
    if (open) input.current?.focus()
  }, [open])
  useEffect(() => {
    if (body.current) body.current.scrollTop = body.current.scrollHeight
  }, [messages, busy])
  function clear() {
    pending.current?.abort()
    pending.current = null
    setMessages([])
    setBusy(false)
    setText('')
    input.current?.focus()
  }
  async function send(question: string) {
    if (!question.trim() || pending.current) return
    const ctrl = new AbortController()
    pending.current = ctrl
    setBusy(true)
    setMessages((m) => [...m, { answer: question, me: true }])
    setText('')
    try {
      const r = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question: contextualQuestion(question, messages[messages.length - 1]),
        }),
        signal: ctrl.signal,
      })
      const d = await r.json()
      if (!ctrl.signal.aborted)
        setMessages((m) => [
          ...m,
          {
            answer: d.answer || d.message || 'Please try again.',
            href: d.href,
            label: d.label,
          },
        ])
    } catch {
      if (!ctrl.signal.aborted)
        setMessages((m) => [
          ...m,
          { answer: 'The assistant is unavailable. Please try again.' },
        ])
    } finally {
      if (pending.current === ctrl) {
        pending.current = null
        setBusy(false)
        input.current?.focus()
      }
    }
  }
  function submit(e: FormEvent) {
    e.preventDefault()
    void send(text)
  }
  return (
    <section
      className="chat-panel"
      hidden={!open}
      role="dialog"
      aria-labelledby="chat-title"
      onKeyDown={(e) => {
        if (e.key === 'Escape') close()
      }}
    >
      <div className="chat-head">
        <Icon name="bot" size={25} />
        <h2 id="chat-title">Portfolio assistant</h2>
        <div className="chat-actions">
          <button
            aria-label="Clear conversation"
            title="Clear conversation"
            onClick={clear}
          >
            <Icon name="reset" size={16} />
          </button>
          <button aria-label="Close chat" onClick={close}>
            <Icon name="close" size={17} />
          </button>
        </div>
      </div>
      <div className="chat-body" ref={body}>
        <p className="bubble">{welcome}</p>
        {!messages.length && (
          <div className="suggestions">
            {questions.map((q) => (
              <button key={q} onClick={() => send(q)}>
                {q}
              </button>
            ))}
          </div>
        )}
        <div role="log" aria-live="polite">
          {messages.map((m, i) => (
            <div className={'bubble ' + (m.me ? 'me' : '')} key={i}>
              {m.answer}
              {m.href && (
                <a
                  className="ink-link"
                  href={m.href}
                  download={m.href.endsWith('.pdf') || undefined}
                >
                  {m.label} <Icon name="arrow" size={15} />
                </a>
              )}
            </div>
          ))}
          {busy && <p className="bubble typing">Writing…</p>}
        </div>
      </div>
      <form className="chat-form" onSubmit={submit}>
        <input
          ref={input}
          aria-label="Portfolio question"
          placeholder="Ask about Shidin…"
          maxLength={400}
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <button
          type="submit"
          disabled={busy || !text.trim()}
          aria-label="Send question"
        >
          <Icon name="plane" size={20} />
        </button>
      </form>
    </section>
  )
}
