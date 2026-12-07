import * as React from 'react'
import type { CompiledNode, CompiledView } from '../view/spec.js'
import { ViewRenderer } from './renderer/index.js'
import { Button, Spinner, Tag, Text } from './ui.js'
import { useLang, useT } from './i18n.js'
import { compileDemo, DEMOS, type DemoScenario } from './demo.js'

const { memo, useEffect, useLayoutEffect, useMemo, useRef, useState } = React
const useBrowserLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect

const TICK = 50
const COUNT_UP = 900

interface Timeline {
  typeStart: number
  typeEnd: number
  steps: { start: number; end: number; press?: number }[]
  viewAt: number
  replyAt: number
  replyEnd: number
  end: number
}

export function timeline(s: DemoScenario): Timeline {
  const typeStart = 400
  const typeEnd = typeStart + 1500
  let t = typeEnd + 600
  const steps = s.steps.map((step) => {
    const start = t
    if (step.kind === 'approval') {
      const press = start + 1900
      t = press + 700
      return { start, end: press + 400, press }
    }
    t = start + 950
    return { start, end: start + 800 }
  })
  const viewAt = t
  if (s.view) t += 1400
  const replyAt = t
  const replyEnd = replyAt + 1400
  return { typeStart, typeEnd, steps, viewAt, replyAt, replyEnd, end: replyEnd + 4500 }
}

/** Server rendering and reduced-motion users get the finished frame without timers. */
function useStill(): boolean {
  const query = typeof window !== 'undefined' && typeof window.matchMedia === 'function' ? window.matchMedia('(prefers-reduced-motion: reduce)') : null
  const [still, setStill] = useState(() => !query || query.matches)
  useEffect(() => {
    if (!query) return
    const update = () => setStill(query.matches)
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [query?.media])
  return still
}

const progress = (now: number, from: number, to: number) => Math.min(1, Math.max(0, (now - from) / (to - from)))
const typed = (text: string, p: number) => {
  const chars = Array.from(text)
  return chars.slice(0, Math.round(chars.length * p)).join('')
}
const easeOut = (p: number) => 1 - (1 - p) ** 3

function countUp(view: CompiledView, p: number): CompiledView {
  if (p >= 1 || view.body.kind !== 'group') return view
  const scale = (node: CompiledNode): CompiledNode => node.kind !== 'stats' ? node : {
    ...node,
    items: node.items.map((it) => {
      if (typeof it.value !== 'number') return it
      const digits = Number.isInteger(it.value) ? 0 : 1
      return { ...it, value: Number((it.value * easeOut(p)).toFixed(digits)) }
    }),
  }
  return { ...view, body: { ...view.body, children: view.body.children.map(scale) } }
}

const DemoView = memo(function DemoView({ view }: { view: CompiledView }) {
  return <ViewRenderer view={view} />
})

function Check() {
  return (
    <svg className="ci-demo-check" viewBox="0 0 16 16" aria-hidden="true">
      <path d="M3.5 8.5l3 3 6-7" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

const ICONS: Record<string, React.ReactNode> = {
  inventory: <><rect x="3" y="4" width="14" height="5" rx="1.5" /><rect x="3" y="11" width="14" height="5" rx="1.5" /><path d="M6 6.5h.01M6 13.5h.01" /></>,
  cost: <><path d="M3 16.5h14" /><path d="M5.5 13.5v-3M10 13.5V6M14.5 13.5V9" /></>,
  security: <><path d="M10 3l6 2.2v4.3c0 3.6-2.5 6.3-6 7.5-3.5-1.2-6-3.9-6-7.5V5.2z" /><path d="M7.5 10l1.8 1.8L12.8 8" /></>,
  change: <><path d="M4 16l1-3.6L13 4.4a1.4 1.4 0 012 0l.6.6a1.4 1.4 0 010 2L7.6 15z" /><path d="M11.5 6l2.5 2.5" /></>,
}

function ScenarioIcon({ id }: { id: string }) {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      {ICONS[id]}
    </svg>
  )
}

/** Document-relative, like the settings API, so it follows the app's mount under any proxy prefix. */
const MEDIA_ROUTE = 'cloud-infra/media'

export function DemoCard({ needAccount, onAddAccount }: { needAccount?: boolean; onAddAccount?: () => void }) {
  const t = useT()
  const lang = useLang()
  const still = useStill()
  /** The intro is an animated image that cannot pause, so reduced motion starts on the demo's still frame. */
  const [tab, setTab] = useState<'video' | 'demo'>(() => (still ? 'demo' : 'video'))
  const scenarios = DEMOS[lang]
  const [index, setIndex] = useState(0)
  const [elapsed, setElapsed] = useState(0)
  const [hovered, setHovered] = useState(false)
  const [visible, setVisible] = useState(true)
  const [copied, setCopied] = useState(false)
  const root = useRef<HTMLDivElement>(null)
  const stage = useRef<HTMLDivElement>(null)
  const stageHeight = useRef(0)
  const draftRef = useRef<HTMLSpanElement>(null)

  const scenario = scenarios[Math.min(index, scenarios.length - 1)]!
  const plan = useMemo(() => timeline(scenario), [scenario])
  const view = useMemo(() => compileDemo(scenario), [scenario])
  const now = still ? Infinity : elapsed
  const playing = tab === 'demo' && !still && !hovered && visible

  useEffect(() => {
    const el = root.current
    if (!el || typeof IntersectionObserver === 'undefined') return
    const observer = new IntersectionObserver(([entry]) => setVisible(!!entry?.isIntersecting))
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!playing) return
    const id = setInterval(() => setElapsed((e) => e + TICK), TICK)
    return () => clearInterval(id)
  }, [playing])

  useEffect(() => {
    if (still || elapsed < plan.end) return
    setIndex((i) => (i + 1) % scenarios.length)
    setElapsed(0)
  }, [still, elapsed, plan.end, scenarios.length])

  useEffect(() => {
    if (!copied) return
    const id = setTimeout(() => setCopied(false), 2000)
    return () => clearTimeout(id)
  }, [copied])

  useBrowserLayoutEffect(() => {
    if (draftRef.current) draftRef.current.scrollLeft = draftRef.current.scrollWidth
    const el = stage.current
    if (!el || still) return
    if (el.scrollHeight !== stageHeight.current) {
      stageHeight.current = el.scrollHeight
      el.scrollTo({ top: el.scrollHeight, behavior: elapsed < TICK ? 'auto' : 'smooth' })
    }
  })

  const showTab = (next: 'video' | 'demo') => {
    setTab(next)
    setElapsed(0)
    setHovered(false)
  }

  const select = (i: number) => {
    setIndex(i)
    setElapsed(0)
    setCopied(false)
  }

  const copy = () => {
    navigator.clipboard?.writeText(scenario.prompt).then(() => setCopied(true), () => undefined)
  }

  const composing = now >= plan.typeStart && now < plan.typeEnd
  const draft = composing ? typed(scenario.prompt, progress(now, plan.typeStart, plan.typeEnd)) : ''
  const sent = now >= plan.typeEnd
  const thinking = sent && now < (plan.steps[0]?.start ?? plan.viewAt)
  const shownView = view && now >= plan.viewAt ? countUp(view, progress(now, plan.viewAt, plan.viewAt + COUNT_UP)) : undefined
  const reply = now >= plan.replyAt ? typed(scenario.reply, progress(now, plan.replyAt, plan.replyEnd)) : ''
  const canCopy = typeof navigator !== 'undefined' && !!navigator.clipboard

  return (
    <section className="ci-card ci-demo-card">
      <div className="ci-demo-header">
        <div>
          <div className="ci-card-title">{t('demo.title')}</div>
          <div className="ci-card-sub">{t(tab === 'video' ? 'demo.videoSubtitle' : 'demo.subtitle')}</div>
        </div>
        <div className="ci-segmented" role="tablist">
          {(['video', 'demo'] as const).map((k) => (
            <button key={k} type="button" role="tab" aria-selected={tab === k} className={tab === k ? 'is-active' : undefined} onClick={() => showTab(k)}>
              {t(k === 'video' ? 'demo.tabVideo' : 'demo.tabDemo')}
            </button>
          ))}
        </div>
      </div>

      {tab === 'video' ? (
        <div className="ci-showcase-video">
          <img src={`${MEDIA_ROUTE}/intro.${lang}.webp`} alt={t('demo.tabVideo')} width={1280} height={720} />
        </div>
      ) : (
        <div ref={root} className="ci-demo" onPointerEnter={() => setHovered(true)} onPointerLeave={() => setHovered(false)}>
          <div className="ci-demo-list" role="tablist" aria-orientation="vertical">
            {scenarios.map((s, i) => (
              <button key={s.id} type="button" role="tab" aria-selected={i === index} className={i === index ? 'ci-demo-item is-active' : 'ci-demo-item'} onClick={() => select(i)}>
                <span className="ci-demo-item-icon"><ScenarioIcon id={s.id} /></span>
                <span className="ci-demo-item-text">
                  <span className="ci-demo-item-label">{s.label}</span>
                  <span className="ci-demo-item-desc">{s.desc}</span>
                </span>
                {i === index && !still ? <span className="ci-demo-progress" style={{ transform: `scaleX(${progress(elapsed, 0, plan.end)})` }} /> : null}
              </button>
            ))}
          </div>

          <div className="ci-demo-window">
            <div className="ci-demo-chrome">
              <i /><i /><i />
              <span className="ci-demo-chrome-title">DeepSeek Harness · <b>Cloud Infra</b></span>
              <span className="ci-demo-sample">{t('demo.sample')}</span>
              {!still ? <Button kind="link" className="ci-demo-replay" onClick={() => setElapsed(0)}>{t('demo.replay')}</Button> : null}
            </div>

            <div ref={stage} className="ci-demo-stage" key={`${lang}/${scenario.id}`}>
              {sent ? (
                <div className="ci-demo-user">
                  <div className="ci-demo-bubble">{scenario.prompt}</div>
                </div>
              ) : null}

              {thinking ? <div className="ci-demo-thinking" aria-hidden="true"><i /><i /><i /></div> : null}

              {scenario.steps.map((step, i) => {
                const at = plan.steps[i]!
                if (now < at.start) return null
                const done = now >= at.end
                if (step.kind === 'approval') {
                  return (
                    <div key={i} className={done ? 'ci-demo-approval is-done' : 'ci-demo-approval'}>
                      <div className="ci-demo-approval-head">
                        <Tag tone="warning">{t('risk.write')}</Tag>
                        <Text theme="strong">{done ? t('demo.approved') : t('demo.approval')}</Text>
                        <code className="ci-demo-code">{step.action}</code>
                        {done ? <span className="ci-demo-ok"><Check /></span> : null}
                      </div>
                      {!done ? (
                        <>
                          <pre className="ci-pre ci-demo-params">{step.params}</pre>
                          <div className="ci-btns">
                            <span className="ci-btn ci-btn-weak" aria-hidden="true">{t('demo.reject')}</span>
                            <span className={at.press !== undefined && now >= at.press ? 'ci-btn ci-btn-primary is-pressed' : 'ci-btn ci-btn-primary'} aria-hidden="true">{t('demo.approve')}</span>
                          </div>
                        </>
                      ) : null}
                    </div>
                  )
                }
                return (
                  <div key={i} className={done ? 'ci-demo-step is-done' : 'ci-demo-step'}>
                    <span className="ci-demo-icon">{done ? <Check /> : <Spinner />}</span>
                    <span className="ci-demo-step-title">{t(`tool.${step.tool}`)}</span>
                    <span className="ci-demo-step-sub">{step.sub}</span>
                    {step.risk ? <Tag tone={step.risk === 'read' ? 'success' : 'warning'}>{t(`risk.${step.risk}`)}</Tag> : null}
                  </div>
                )
              })}

              {shownView ? <div className="ci-demo-view"><DemoView view={shownView} /></div> : null}

              {reply ? (
                <p className="ci-demo-reply">
                  {reply}
                  {now < plan.replyEnd ? <span className="ci-demo-caret" /> : null}
                </p>
              ) : null}
            </div>

            <div className="ci-demo-composer" aria-hidden="true">
              {composing ? <span ref={draftRef} className="ci-demo-draft">{draft}<span className="ci-demo-caret" /></span> : <span className="ci-demo-placeholder">{t('demo.placeholder')}</span>}
              <span className={composing ? 'ci-demo-send is-ready' : 'ci-demo-send'}>
                <svg viewBox="0 0 16 16"><path d="M8 13V3M3.5 7.5L8 3l4.5 4.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </span>
            </div>
          </div>
        </div>
      )}

      <div className="ci-demo-cta">
        {tab === 'video' ? (
          <div className="ci-demo-cta-text">
            <span className="ci-demo-cta-prompt">{t('demo.videoCta')}</span>
          </div>
        ) : (
          <div className="ci-demo-cta-text">
            <Text theme="label">{t('demo.tryIt')}</Text>
            <span className="ci-demo-cta-prompt">{scenario.prompt}</span>
          </div>
        )}
        {tab === 'video' ? <Button onClick={() => showTab('demo')}>{t('demo.tabDemo')}</Button> : canCopy ? <Button onClick={copy}>{copied ? t('demo.copied') : t('demo.copy')}</Button> : null}
        {needAccount && onAddAccount ? <Button kind="primary" onClick={onAddAccount}>{t('demo.addAccount')}</Button> : null}
      </div>
    </section>
  )
}
