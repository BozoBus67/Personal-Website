import { createSignal } from 'solid-js'
import { useTheme } from '../../shared/constants'
import {
  Screen_Layout,
  Page_Title,
  para_style,
} from '../../shared/utility_components'

const DASHBOARD_URL = 'https://bozobus67-taskqueue-obs.fly.dev/d/task-queue/task-queue'
const DEMO_URL = 'https://bozobus67-taskqueue.fly.dev/demo'

export function Task_Queue_Screen() {
  return (
    <Screen_Layout>
      <Page_Title>Distributed Task Queue</Page_Title>
      <Dashboard_Section />
    </Screen_Layout>
  )
}

function Dashboard_Section() {
  const t = useTheme
  const [status, setStatus] = createSignal('')

  const send_demo_tasks = async () => {
    setStatus('sending...')
    try {
      const res = await fetch(DEMO_URL, { method: 'POST' })
      const data = await res.json()
      setStatus(`enqueued ${data.enqueued} tasks`)
    } catch {
      setStatus('failed to reach server')
    }
    setTimeout(() => setStatus(''), 3000)
  }

  const link_style = () => ({
    color: t().name === 'light' ? '#1e40af' : '#60a5fa',
    'text-decoration': 'underline',
  })

  const button_style = () => ({
    background: t().name === 'light' ? '#1e40af' : '#60a5fa',
    color: t().name === 'light' ? '#ffffff' : '#000000',
    border: 'none',
    padding: '8px 16px',
    'border-radius': '4px',
    cursor: 'pointer',
    'font-size': '14px',
    'margin-right': '12px',
  })

  return (
    <>
      <p style={para_style()}>
        Go + Redis task queue with priority scheduling, rate limiting, concurrency gates,
        exponential backoff, and a dead-letter queue. Monitored by Prometheus and Grafana
        on Fly.io.{' '}
        <a href={DASHBOARD_URL} target="_blank" rel="noopener noreferrer" style={link_style()}>
          Open dashboard
        </a>
      </p>
      <div style={{ 'margin-top': '12px', display: 'flex', 'align-items': 'center' }}>
        <button style={button_style()} onClick={send_demo_tasks}>
          Send demo tasks
        </button>
        <span style={{ 'font-size': '14px', color: t().name === 'light' ? '#666' : '#aaa' }}>
          {status()}
        </span>
      </div>
    </>
  )
}
