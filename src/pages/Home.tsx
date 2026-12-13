import { useCallback, useState, type CSSProperties, type ReactNode } from 'react'
import HeroLogo from '../components/HeroLogo'
import { logoReady } from '../components/logoClock'
import Demo from '../demo/Demo'
import { FEATURES, INSTALL, MCP_AGENTS, type InstallTab } from '../content'
import { useCopy } from '../lib/useCopy'
import { useMobile } from '../lib/useMobile'
import { homeHead } from '../lib/seo'
import { useHead } from '../lib/useHead'
import { useReveal } from '../lib/useReveal'
import { useSlider } from '../lib/useSlider'

const mono: CSSProperties = { fontFamily: "'Geist Mono', monospace" }
const prompt = <span style={{ color: '#64748b' }}>$ </span>

const box: CSSProperties = {
  ...mono,
  minWidth: 0,
  border: '1px solid #1e2836',
  borderRadius: 12,
  background: '#0e131d',
  color: '#e2e8f0',
  display: 'flex',
  flexDirection: 'column',
}

const h2: CSSProperties = { margin: 0, fontSize: 36, letterSpacing: '-0.025em', fontWeight: 600 }

function Code({ children }: { children: ReactNode }) {
  return <code style={{ ...mono, color: '#e2e8f0' }}>{children}</code>
}

function Hero() {
  const mobile = useMobile()
  const { copied, copy } = useCopy()
  const [tab, setTab] = useState<InstallTab>('brew')
  const { container: tabs, marker } = useSlider<HTMLDivElement>('[data-current="true"]', tab, true)
  const [ready, setReady] = useState(logoReady)
  const onLogoReady = useCallback(() => setReady(true), [])

  return (
    <section
      style={{
        maxWidth: 1160,
        margin: '0 auto',
        padding: mobile ? '20px 20px 24px' : '48px 24px 40px',
        display: 'flex',
        alignItems: 'center',
        gap: mobile ? 8 : 40,
        flexWrap: 'wrap-reverse',
      }}
    >
      <div
        style={{
          flex: '1 1 340px',
          minWidth: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
          gap: 28,
        }}
      >
        <div
          data-reveal
          style={{ ...mono, fontSize: 13, color: '#94a3b8', display: 'flex', gap: 10, alignItems: 'center' }}
        >
          <span style={{ color: ready ? '#4ade80' : '#e0af68', transition: 'color var(--fast) var(--ease)' }}>●</span>
          <span>single static binary · Go · MIT</span>
        </div>
        <h1
          data-reveal
          style={{
            margin: 0,
            fontSize: 'clamp(40px,6.4vw,76px)',
            lineHeight: 1.02,
            letterSpacing: '-0.035em',
            fontWeight: 600,
            maxWidth: 900,
            textWrap: 'balance',
          }}
        >
          Every local service, <span style={{ color: '#22d3ee' }}>in</span>{' '}
          <span style={{ color: '#a78bfa' }}>orbit</span>.
        </h1>
        <p
          data-reveal
          style={{
            margin: 0,
            fontSize: mobile ? 17 : 19,
            lineHeight: 1.55,
            color: '#94a3b8',
            maxWidth: 640,
            textWrap: 'pretty',
          }}
        >
          The local dev stack manager for your terminal. Dependency-aware startup, background supervision, live logs
          and graph, plugins, and an MCP server for your AI agents.
        </p>
        <div
          data-reveal
          style={{
            display: 'flex',
            flexDirection: 'column',
            width: '100%',
            maxWidth: 620,
            border: '1px solid #1e2836',
            borderRadius: 12,
            overflow: 'hidden',
            background: '#0e131d',
          }}
        >
          <div
            ref={tabs}
            style={{
              position: 'relative',
              display: 'flex',
              borderBottom: '1px solid #1e2836',
              overflowX: 'auto',
              scrollbarWidth: 'none',
              whiteSpace: 'nowrap',
            }}
          >
            <span ref={marker} className="slider" style={{ height: 2, background: '#a78bfa' }} />
            {(Object.keys(INSTALL) as InstallTab[]).map((k) => (
              <button
                key={k}
                data-current={tab === k}
                onClick={() => setTab(k)}
                style={{
                  all: 'unset',
                  flexShrink: 0,
                  cursor: 'pointer',
                  padding: `12px ${mobile ? 14 : 16}px`,
                  ...mono,
                  fontSize: 12,
                  color: tab === k ? '#e2e8f0' : '#64748b',
                  transition: 'color var(--fast) var(--ease)',
                }}
              >
                {INSTALL[k].label}
              </button>
            ))}
          </div>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12, padding: 16 }}>
            <div
              style={{
                flex: 1,
                minWidth: 0,
                ...mono,
                fontSize: mobile ? 13 : 14,
                lineHeight: 1.7,
                color: '#e2e8f0',
                wordBreak: 'break-all',
                display: 'flex',
                flexDirection: 'column',
              }}
            >
              {INSTALL[tab].cmd.split('\n').map((line) => (
                <div key={line}>
                  {prompt}
                  {line}
                </div>
              ))}
            </div>
            <button className="copy-btn" onClick={() => copy(INSTALL[tab].cmd, 'install')}>
              {copied === 'install' ? 'copied ✔' : 'copy'}
            </button>
          </div>
        </div>
      </div>
      <div
        data-reveal
        style={{
          flex: '1 1 340px',
          maxWidth: mobile ? 230 : 540,
          margin: mobile ? '0 auto' : '0 -16px 0 auto',
          aspectRatio: '1',
        }}
      >
        <HeroLogo onReady={onLogoReady} />
      </div>
    </section>
  )
}

function Features() {
  const mobile = useMobile()

  return (
    <section
      style={{
        maxWidth: 1160,
        margin: '0 auto',
        padding: mobile ? '64px 20px 24px' : '96px 24px 32px',
        display: 'flex',
        flexDirection: 'column',
        gap: 32,
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 16, flexWrap: 'wrap' }}>
        <h2 data-reveal style={h2}>
          Features
        </h2>
        <a href="/docs/features/" style={{ fontSize: 14 }}>
          All the features →
        </a>
      </div>
      <div
        data-reveal-group
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,300px),1fr))',
          gap: 1,
          background: '#1a2230',
          border: '1px solid #1a2230',
          borderRadius: 14,
          overflow: 'hidden',
        }}
      >
        {FEATURES.map((f) => (
          <div
            key={f.n}
            className="feature-card"
            style={{ padding: mobile ? '24px 22px' : 32 }}
          >
            {/* only the content enters: the card has to stay, its background hides the grid behind it */}
            <div data-reveal style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div style={{ ...mono, fontSize: 12, color: f.c }}>{f.n}</div>
              <div style={{ fontSize: 19, fontWeight: 600, letterSpacing: '-0.01em' }}>{f.t}</div>
              <div style={{ fontSize: 15, lineHeight: 1.6, color: '#94a3b8', textWrap: 'pretty' }}>{f.d}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

const key = (t: string) => <span style={{ color: '#a78bfa' }}>{t}</span>

function QuickStart() {
  const mobile = useMobile()
  const steps = [
    ['cd my-project', ''],
    ['orbit init', '# writes orbit.yaml'],
    ['orbit', '# press ? for help'],
  ]
  const yaml: { indent: number; line: ReactNode }[] = [
    { indent: 0, line: <span style={{ color: '#64748b' }}># orbit.yaml</span> },
    { indent: 0, line: <>{key('name')}: my-stack</> },
    { indent: 0, line: <>{key('services')}:</> },
    { indent: 2, line: <span style={{ color: '#22d3ee' }}>postgres:</span> },
    { indent: 4, line: <>{key('image')}: postgres:16</> },
    { indent: 4, line: <>{key('ports')}: [<span style={{ color: '#4ade80' }}>"5432:5432"</span>]</> },
    { indent: 2, line: <span style={{ color: '#22d3ee' }}>api:</span> },
    { indent: 4, line: <>{key('cmd')}: npm run dev</> },
    { indent: 4, line: <>{key('cwd')}: ./api</> },
    { indent: 4, line: <>{key('port')}: auto</> },
    { indent: 4, line: <>{key('env')}:</> },
    { indent: 6, line: <>{key('PORT')}: <span style={{ color: '#4ade80' }}>{'${self.port}'}</span></> },
    { indent: 4, line: <>{key('depends_on')}: [postgres]</> },
  ]

  return (
    <section
      style={{
        maxWidth: 1160,
        margin: '0 auto',
        padding: mobile ? '56px 20px' : '80px 24px',
        display: 'flex',
        gap: mobile ? 28 : 56,
        flexWrap: 'wrap',
      }}
    >
      <div data-reveal style={{ flex: '1 1 320px', display: 'flex', flexDirection: 'column', gap: 16 }}>
        <h2 style={h2}>Quick start</h2>
        <p style={{ margin: 0, color: '#94a3b8', fontSize: 16, lineHeight: 1.6, maxWidth: 420 }}>
          <Code>orbit init</Code> scans the project and writes an <Code>orbit.yaml</Code>. Your{' '}
          <Code>docker-compose.yml</Code> is imported automatically.
        </p>
        <div style={{ ...mono, fontSize: 14, lineHeight: 1.8, color: '#e2e8f0', display: 'flex', flexDirection: 'column' }}>
          {steps.map(([cmd, note]) => (
            <div key={cmd} style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
              <span>
                {prompt}
                {cmd}
              </span>
              <span style={{ color: '#64748b' }}>{note}</span>
            </div>
          ))}
        </div>
        <div style={{ marginTop: 8, fontSize: 14 }}>
          <a href="/docs/configuration/">Configuration reference →</a>
        </div>
      </div>
      <div
        data-reveal
        style={{ ...box, flex: '1 1 420px', padding: mobile ? 18 : 24, fontSize: mobile ? 13 : 14, lineHeight: 1.75 }}
      >
        {yaml.map(({ indent, line }, i) => (
          <div key={i} style={{ paddingLeft: `${indent}ch` }}>
            {line}
          </div>
        ))}
      </div>
    </section>
  )
}

type SessionStep =
  | { kind: 'user'; text: string }
  | { kind: 'tool'; tool: string; args?: string; dot: string; result: ReactNode }
  | { kind: 'agent'; text: string }

const dim = (t: string) => <span style={{ color: '#64748b' }}>{t}</span>

// an agent debugging a 500 with orbit's tools: what the section is about, in one glance
const SESSION: SessionStep[] = [
  { kind: 'user', text: 'the api returns 500 on /orders, fix it' },
  {
    kind: 'tool',
    tool: 'status',
    dot: '#f7768e',
    result: (
      <>
        api <span style={{ color: '#f7768e' }}>unhealthy</span> {dim('· health check failing')}
      </>
    ),
  },
  {
    kind: 'tool',
    tool: 'logs',
    args: 'api · grep "error"',
    dot: '#e0af68',
    result: <>api | Error: connect ECONNREFUSED 127.0.0.1:5432</>,
  },
  {
    kind: 'tool',
    tool: 'start',
    args: 'postgres',
    dot: '#4ade80',
    result: (
      <>
        postgres <span style={{ color: '#4ade80' }}>healthy</span> {dim('· ready in 2.1s')}
      </>
    ),
  },
  {
    kind: 'tool',
    tool: 'restart',
    args: 'api',
    dot: '#4ade80',
    result: (
      <>
        api <span style={{ color: '#4ade80' }}>healthy</span>
      </>
    ),
  },
  {
    kind: 'agent',
    text: 'postgres was stopped, so the api could not reach it. I started it and restarted the api: /orders answers 200 again.',
  },
]

function Session() {
  const mobile = useMobile()

  return (
    <div
      style={{
        ...box,
        overflow: 'hidden',
        borderRadius: 14,
        boxShadow: '0 30px 80px -40px #a78bfa55',
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 8,
          padding: '11px 14px',
          borderBottom: '1px solid #1e2836',
          fontSize: 12,
          color: '#64748b',
        }}
      >
        {[0, 1, 2].map((i) => (
          <span key={i} style={{ width: 12, height: 12, borderRadius: '50%', background: '#253043' }} />
        ))}
        <span style={{ marginLeft: 8 }}>your agent · my-stack</span>
      </div>
      <div
        data-reveal-group
        style={{
          padding: mobile ? 18 : 24,
          display: 'flex',
          flexDirection: 'column',
          gap: 14,
          fontSize: mobile ? 12.5 : 13.5,
          lineHeight: 1.6,
        }}
      >
        {SESSION.map((step, i) => {
          if (step.kind === 'user')
            return (
              <div key={i} data-reveal style={{ display: 'flex', gap: 10, color: '#e2e8f0' }}>
                <span style={{ color: '#a78bfa' }}>›</span>
                <span>{step.text}</span>
              </div>
            )
          if (step.kind === 'agent')
            return (
              <div
                key={i}
                data-reveal
                style={{ fontFamily: "'Geist', system-ui, sans-serif", fontSize: 15, color: '#cbd5e1', textWrap: 'pretty' }}
              >
                {step.text}
              </div>
            )
          return (
            <div key={i} data-reveal style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                <span style={{ color: step.dot }}>●</span>
                <span>
                  {dim('orbit · ')}
                  <span style={{ color: '#22d3ee' }}>{step.tool}</span>
                  {step.args && dim(`  ${step.args}`)}
                </span>
              </div>
              <div style={{ display: 'flex', gap: 10, color: '#cbd5e1', minWidth: 0 }}>
                <span style={{ color: '#3b4261' }}>└</span>
                <span style={{ wordBreak: 'break-word', minWidth: 0 }}>{step.result}</span>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

function AgentInstall() {
  const mobile = useMobile()
  const { copied, copy } = useCopy()
  const [agent, setAgent] = useState<string>(MCP_AGENTS[0].name)
  const { container: tabs, marker } = useSlider<HTMLDivElement>('[data-current="true"]', agent, true)
  const cmd = `orbit mcp install ${agent}`

  return (
    <div style={{ ...box, overflow: 'hidden', width: '100%' }}>
      <div
        ref={tabs}
        style={{
          position: 'relative',
          display: 'flex',
          borderBottom: '1px solid #1e2836',
          overflowX: 'auto',
          scrollbarWidth: 'none',
          whiteSpace: 'nowrap',
        }}
      >
        <span ref={marker} className="slider" style={{ height: 2, background: '#22d3ee' }} />
        {MCP_AGENTS.map((a) => (
          <button
            key={a.name}
            data-current={agent === a.name}
            onClick={() => setAgent(a.name)}
            style={{
              all: 'unset',
              flexShrink: 0,
              cursor: 'pointer',
              padding: `12px ${mobile ? 12 : 14}px`,
              ...mono,
              fontSize: 12,
              color: agent === a.name ? '#e2e8f0' : '#64748b',
              transition: 'color var(--fast) var(--ease)',
            }}
          >
            {a.label}
          </button>
        ))}
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: 16 }}>
        <div style={{ flex: 1, minWidth: 0, fontSize: mobile ? 13 : 14, wordBreak: 'break-all' }}>
          {prompt}
          {cmd}
        </div>
        <button className="copy-btn" onClick={() => copy(cmd, 'mcp')}>
          {copied === 'mcp' ? 'copied ✔' : 'copy'}
        </button>
      </div>
    </div>
  )
}

function Agents() {
  const mobile = useMobile()

  return (
    <section
      style={{
        maxWidth: 1160,
        margin: '0 auto',
        padding: mobile ? '48px 20px 64px' : '72px 24px 104px',
        display: 'flex',
        gap: mobile ? 32 : 56,
        flexWrap: 'wrap',
        alignItems: 'center',
        borderTop: '1px solid #1a2230',
      }}
    >
      <div
        data-reveal
        style={{ flex: '1 1 340px', minWidth: 0, display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 20 }}
      >
        <div style={{ ...mono, fontSize: 13, color: '#94a3b8', display: 'flex', gap: 10, alignItems: 'center' }}>
          <span style={{ color: '#a78bfa' }}>●</span>
          <span>MCP server · built in</span>
        </div>
        <h2 style={h2}>Built for agents too</h2>
        <p style={{ margin: 0, color: '#94a3b8', fontSize: 16, lineHeight: 1.6, maxWidth: 480, textWrap: 'pretty' }}>
          Your agent starts what it needs, reads the logs and checks its fix. You watch it all from your TUI.
        </p>
        <AgentInstall />
        <a href="/docs/agents/" style={{ fontSize: 14 }}>
          AI agents →
        </a>
      </div>
      <div data-reveal style={{ flex: '1 1 440px', minWidth: 0 }}>
        <Session />
      </div>
    </section>
  )
}

export default function Home() {
  useReveal()
  useHead(homeHead)

  return (
    <main data-page style={{ flex: 1 }}>
      <Hero />
      <Demo />
      <Features />
      <QuickStart />
      <Agents />
    </main>
  )
}
