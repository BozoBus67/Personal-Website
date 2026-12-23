import { For } from 'solid-js'
import { useTheme } from '../shared/constants'
import { Screen_Layout } from '../shared/utility_components'

const LIGHT_ALT = '#fdf6e3'
const DARK_BG = '#1a2830'
const DARK_BLUE = '#1c4f7a'

function TreeIcon(s, bg) {
  return (
    <svg viewBox="0 0 100 100" width="140" height="140" fill="none" stroke={s} stroke-width="2.5" stroke-linecap="round">
      <line x1="50" y1="26" x2="28" y2="44" />
      <line x1="50" y1="26" x2="72" y2="44" />
      <line x1="28" y1="60" x2="15" y2="76" />
      <line x1="28" y1="60" x2="41" y2="76" />
      <line x1="72" y1="60" x2="59" y2="76" />
      <line x1="72" y1="60" x2="85" y2="76" />
      <circle cx="50" cy="18" r="8" fill={bg} />
      <circle cx="28" cy="52" r="8" fill={bg} />
      <circle cx="72" cy="52" r="8" fill={bg} />
      <circle cx="15" cy="82" r="6" fill={bg} />
      <circle cx="41" cy="82" r="6" fill={bg} />
      <circle cx="59" cy="82" r="6" fill={bg} />
      <circle cx="85" cy="82" r="6" fill={bg} />
    </svg>
  )
}

function ClassIcon(s) {
  return (
    <svg viewBox="0 0 100 100" width="140" height="140" fill="none" stroke={s} stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
      <rect x="30" y="10" width="40" height="25" rx="3" />
      <line x1="50" y1="35" x2="50" y2="52" />
      <line x1="25" y1="52" x2="75" y2="52" />
      <line x1="25" y1="52" x2="25" y2="62" />
      <line x1="75" y1="52" x2="75" y2="62" />
      <rect x="5" y="62" width="40" height="25" rx="3" />
      <rect x="55" y="62" width="40" height="25" rx="3" />
    </svg>
  )
}

function MaxFlowIcon(s, bg) {
  return (
    <svg viewBox="0 0 100 100" width="140" height="140" fill="none" stroke={s} stroke-linecap="round" stroke-linejoin="round">
      <line x1="15" y1="50" x2="50" y2="18" stroke-width="3.5" />
      <line x1="50" y1="18" x2="85" y2="50" stroke-width="3.5" />
      <line x1="15" y1="50" x2="50" y2="82" stroke-width="1.5" />
      <line x1="50" y1="82" x2="85" y2="50" stroke-width="1.5" />
      <line x1="50" y1="18" x2="50" y2="82" stroke-width="1.5" stroke-dasharray="4 3" />
      <text x="26" y="29" fill={s} font-size="10" font-weight="600" font-family="sans-serif" stroke="none">3</text>
      <text x="68" y="29" fill={s} font-size="10" font-weight="600" font-family="sans-serif" stroke="none">3</text>
      <text x="24" y="74" fill={s} font-size="10" font-weight="600" font-family="sans-serif" stroke="none">2</text>
      <text x="66" y="74" fill={s} font-size="10" font-weight="600" font-family="sans-serif" stroke="none">2</text>
      <text x="53" y="52" fill={s} font-size="9" font-weight="600" font-family="sans-serif" stroke="none">1</text>
      <circle cx="15" cy="50" r="9" fill={bg} stroke-width="2.5" />
      <circle cx="50" cy="18" r="7" fill={bg} stroke-width="2.5" />
      <circle cx="50" cy="82" r="7" fill={bg} stroke-width="2.5" />
      <circle cx="85" cy="50" r="9" fill={bg} stroke-width="2.5" />
      <text x="15" y="54" text-anchor="middle" fill={s} font-size="12" font-weight="700" font-family="sans-serif" stroke="none">s</text>
      <text x="85" y="54" text-anchor="middle" fill={s} font-size="12" font-weight="700" font-family="sans-serif" stroke="none">t</text>
    </svg>
  )
}

function PhoneIcon(s) {
  return (
    <svg viewBox="0 0 100 100" width="140" height="140" fill="none" stroke={s} stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
      <rect x="25" y="8" width="50" height="84" rx="8" />
      <line x1="40" y1="16" x2="60" y2="16" />
      <circle cx="50" cy="80" r="4" />
    </svg>
  )
}

function DatabaseIcon(s) {
  return (
    <svg viewBox="0 0 100 100" width="140" height="140" fill="none" stroke={s} stroke-width="2.5">
      <ellipse cx="50" cy="22" rx="32" ry="12" />
      <path d="M18 22 L18 78" />
      <path d="M82 22 L82 78" />
      <ellipse cx="50" cy="78" rx="32" ry="12" />
      <path d="M18 50 Q50 62 82 50" />
    </svg>
  )
}

function WindowIcon(s) {
  return (
    <svg viewBox="0 0 100 100" width="140" height="140" fill="none" stroke={s} stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
      <rect x="10" y="15" width="80" height="70" rx="4" />
      <line x1="10" y1="30" x2="90" y2="30" />
      <circle cx="20" cy="22" r="3" fill={s} stroke="none" />
      <circle cx="30" cy="22" r="3" fill={s} stroke="none" />
      <circle cx="40" cy="22" r="3" fill={s} stroke="none" />
      <rect x="18" y="38" width="25" height="38" rx="2" />
      <line x1="52" y1="42" x2="82" y2="42" />
      <line x1="52" y1="52" x2="82" y2="52" />
      <line x1="52" y1="62" x2="72" y2="62" />
    </svg>
  )
}

function ScatterIcon(s) {
  return (
    <svg viewBox="0 0 100 100" width="140" height="140" fill="none" stroke={s} stroke-width="2" stroke-linecap="round">
      <ellipse cx="50" cy="50" rx="38" ry="34" stroke-dasharray="5 4" />
      <circle cx="32" cy="38" r="3.5" fill={s} stroke="none" />
      <circle cx="55" cy="28" r="3.5" fill={s} stroke="none" />
      <circle cx="68" cy="48" r="3.5" fill={s} stroke="none" />
      <circle cx="38" cy="58" r="3.5" fill={s} stroke="none" />
      <circle cx="62" cy="66" r="3.5" fill={s} stroke="none" />
      <circle cx="28" cy="55" r="3" fill={s} stroke="none" />
      <circle cx="50" cy="46" r="3" fill={s} stroke="none" />
      <circle cx="72" cy="35" r="3" fill={s} stroke="none" />
      <circle cx="45" cy="70" r="3" fill={s} stroke="none" />
    </svg>
  )
}

function NeuralNetIcon(s, bg) {
  return (
    <svg viewBox="0 0 100 100" width="140" height="140" fill="none" stroke={s} stroke-width="1.5">
      <line x1="20" y1="25" x2="50" y2="15" />
      <line x1="20" y1="25" x2="50" y2="38" />
      <line x1="20" y1="25" x2="50" y2="62" />
      <line x1="20" y1="25" x2="50" y2="85" />
      <line x1="20" y1="50" x2="50" y2="15" />
      <line x1="20" y1="50" x2="50" y2="38" />
      <line x1="20" y1="50" x2="50" y2="62" />
      <line x1="20" y1="50" x2="50" y2="85" />
      <line x1="20" y1="75" x2="50" y2="15" />
      <line x1="20" y1="75" x2="50" y2="38" />
      <line x1="20" y1="75" x2="50" y2="62" />
      <line x1="20" y1="75" x2="50" y2="85" />
      <line x1="50" y1="15" x2="80" y2="35" />
      <line x1="50" y1="15" x2="80" y2="65" />
      <line x1="50" y1="38" x2="80" y2="35" />
      <line x1="50" y1="38" x2="80" y2="65" />
      <line x1="50" y1="62" x2="80" y2="35" />
      <line x1="50" y1="62" x2="80" y2="65" />
      <line x1="50" y1="85" x2="80" y2="35" />
      <line x1="50" y1="85" x2="80" y2="65" />
      <circle cx="20" cy="25" r="6" fill={bg} stroke-width="2.5" />
      <circle cx="20" cy="50" r="6" fill={bg} stroke-width="2.5" />
      <circle cx="20" cy="75" r="6" fill={bg} stroke-width="2.5" />
      <circle cx="50" cy="15" r="6" fill={bg} stroke-width="2.5" />
      <circle cx="50" cy="38" r="6" fill={bg} stroke-width="2.5" />
      <circle cx="50" cy="62" r="6" fill={bg} stroke-width="2.5" />
      <circle cx="50" cy="85" r="6" fill={bg} stroke-width="2.5" />
      <circle cx="80" cy="35" r="6" fill={bg} stroke-width="2.5" />
      <circle cx="80" cy="65" r="6" fill={bg} stroke-width="2.5" />
    </svg>
  )
}

function GeometryIcon(s) {
  return (
    <svg viewBox="0 0 100 100" width="140" height="140" fill="none" stroke={s} stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
      <polygon points="50,10 88,35 82,80 30,88 10,50 22,18" />
      <circle cx="50" cy="10" r="4" fill={s} stroke="none" />
      <circle cx="88" cy="35" r="4" fill={s} stroke="none" />
      <circle cx="82" cy="80" r="4" fill={s} stroke="none" />
      <circle cx="30" cy="88" r="4" fill={s} stroke="none" />
      <circle cx="10" cy="50" r="4" fill={s} stroke="none" />
      <circle cx="22" cy="18" r="4" fill={s} stroke="none" />
      <circle cx="45" cy="42" r="3" fill={s} stroke="none" />
      <circle cx="62" cy="55" r="3" fill={s} stroke="none" />
      <circle cx="38" cy="65" r="3" fill={s} stroke="none" />
    </svg>
  )
}

const courses = [
  {
    title: 'CS240E: Data Structures',
    href: 'https://student.cs.uwaterloo.ca/~cs240e/w25/lectures.phtml',
    blurb: 'In addition to basic data structures, we learned some algorithms for string matching (KMP, Boyer-Moore) and some algorithms for text compression (RLE, LZW, bzip2). We also covered the basics of external memory model.',
    icon: TreeIcon,
  },
  {
    title: 'CS246: Object Oriented Programming',
    blurb: 'I owe much of what I can do now as a programmer to this course.',
    icon: ClassIcon,
  },
  {
    title: 'CS341: Algorithms 1',
    href: 'https://cs.uwaterloo.ca/~lapchi/cs341-2025/notes.html',
    blurb: 'A standard course on leetcode-style algorithms, including max-flow and NP-complete reductions, with a few unusually hard dynamic programming problems.',
    icon: MaxFlowIcon,
  },
  {
    title: 'CS346: Mobile App Development',
    blurb: 'You make an Android app in groups of 4.',
    link: { text: 'Newest offering here.', href: 'https://student.cs.uwaterloo.ca/~cs346/site/project/' },
    icon: PhoneIcon,
  },
  {
    title: 'CS348: Introduction to Databases',
    blurb: 'Covers SQL and basic transactional properties like ACID, plus some minor optimizations.',
    link: { text: 'Newest offering here.', href: 'https://cs.uwaterloo.ca/~smaiyya/cs348/' },
    icon: DatabaseIcon,
  },
  {
    title: 'CS349: Introduction to UI',
    blurb: 'Very well designed assignments.',
    link: { text: 'Newest offering here.', href: 'https://student.cs.uwaterloo.ca/~cs349/1269/assignments/' },
    icon: WindowIcon,
  },
  {
    title: 'CS466: Algorithms 2',
    href: 'https://cs.uwaterloo.ca/~lapchi/cs466-2026/',
    blurb: 'We studied various randomized algorithms and probabilistic methods, basic spectral graph theory, and approximation algorithms via linear program relaxations. Sublinear algorithms, streaming algorithms, and the multiplicative weights update method were also explored.',
    icon: ScatterIcon,
  },
  {
    title: 'CS480: Introduction to Machine Learning',
    href: 'https://cs.uwaterloo.ca/~y328yu/teaching/480/',
    blurb: 'We studied classical methods such as gradient boosting, as well as modern architectures such as LLMs, Diffusion, and Flows (but not flow matching itself). At the end, we briefly covered trustworthy ML (robustness, fairness, privacy, valuation, and causality).',
    icon: NeuralNetIcon,
  },
  {
    title: 'CS763: Computational Geometry',
    blurb: 'We follow the textbook "Computational Geometry: Algorithms and Applications" by de Berg, Cheong, van Kreveld, and Overmars, and covered some additional topics such as the straight skeleton of a polygon and basic robot motion planning.',
    icon: GeometryIcon,
  },
]

function block_bg(index, is_dark) {
  if (is_dark) return index % 2 === 1 ? DARK_BLUE : DARK_BG
  return index % 2 === 1 ? LIGHT_ALT : '#FFFFFF'
}

export function Coursework_Screen() {
  const t = useTheme
  const dark = () => t().name === 'dark'
  return (
    <Screen_Layout>
      <div style={{ margin: '-4.5rem -4.5rem -5rem' }}>
        <div
          style={{
            background: block_bg(0, dark()),
            padding: '4.5rem 4.5rem 3rem',
            'text-align': 'center',
          }}
        >
          <h2
            style={{
              'font-weight': 700,
              'font-size': '48px',
              'line-height': 1,
              margin: 0,
              color: t().text_h,
            }}
          >
            Coursework
          </h2>
        </div>

        <For each={courses}>
          {(course, i) => <Course_Block course={course} index={i() + 1} />}
        </For>

        <div
          style={{
            background: block_bg(courses.length + 1, dark()),
            padding: '2.5rem 4.5rem 5rem',
            'text-align': 'center',
          }}
        >
          <a
            href="https://docs.google.com/spreadsheets/d/1IwaYNhCEy5anOaNXzIjaTLys7r3DP2efDOYdtB7jQ3M/edit?gid=0#gid=0"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              color: t().text_h,
              'font-weight': 700,
              'font-size': '1.3rem',
              'font-family': "'Oxygen', sans-serif",
              'text-decoration': 'underline',
            }}
          >
            full list of courses
          </a>
        </div>
      </div>
    </Screen_Layout>
  )
}

function Course_Block(props) {
  const t = useTheme
  const dark = () => t().name === 'dark'
  const alt = () => props.index % 2 === 1

  const bg = () => block_bg(props.index, dark())
  const title_color = () => dark() ? '#FFFFFF' : '#1B1B1B'
  const text_color = () => dark() ? 'rgba(255,255,255,0.85)' : '#555555'

  const stroke = () => {
    if (dark()) return alt() ? 'rgba(255,255,255,0.3)' : 'rgba(255,255,255,0.2)'
    return '#bbb'
  }

  return (
    <div
      style={{
        background: bg(),
        padding: '2.5rem 4.5rem',
        display: 'flex',
        'align-items': 'center',
        gap: '3rem',
      }}
    >
      <div style={{ flex: 1 }}>
        <h3
          style={{
            'font-size': '1.6rem',
            'font-weight': 700,
            margin: '0 0 0.75rem',
            color: title_color(),
            'font-family': "'Oxygen', sans-serif",
          }}
        >
          {props.course.href ? (
            <a
              href={props.course.href}
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: 'inherit', 'text-decoration': 'underline' }}
            >
              {props.course.title}
            </a>
          ) : (
            props.course.title
          )}
        </h3>
        <p
          style={{
            margin: 0,
            color: text_color(),
            'font-size': '1.05rem',
            'line-height': 1.7,
          }}
        >
          {props.course.blurb}
          {props.course.link && (
            <>
              {' '}
              <a
                href={props.course.link.href}
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: 'inherit', 'text-decoration': 'underline' }}
              >
                {props.course.link.text}
              </a>
            </>
          )}
        </p>
      </div>
      <div
        style={{
          'flex-shrink': 0,
          width: '140px',
          height: '140px',
          display: 'flex',
          'align-items': 'center',
          'justify-content': 'center',
        }}
      >
        {props.course.icon(stroke(), bg())}
      </div>
    </div>
  )
}
