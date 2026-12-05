import type { Grade } from '../api'

const COLOR: Record<Grade, { bg: string; text: string; label: string }> = {
  A:     { bg: '#06D6A0', text: '#073B4C', label: 'Like new' },
  B:     { bg: '#FFC145', text: '#073B4C', label: 'Light wear' },
  C:     { bg: '#F78C6B', text: '#073B4C', label: 'Visible wear' },
  Parts: { bg: '#EF476F', text: '#fff',    label: 'For parts' },
}

interface Props {
  grade: Grade
  showLabel?: boolean
}

export default function GradeBadge({ grade, showLabel }: Props) {
  const { bg, text, label } = COLOR[grade]
  return (
    <span style={{
      background: bg,
      color: text,
      fontWeight: 700,
      fontSize: '0.78rem',
      padding: '2px 8px',
      borderRadius: 999,
      fontFamily: 'var(--font-mono)',
      whiteSpace: 'nowrap',
    }}>
      {grade}{showLabel ? ` — ${label}` : ''}
    </span>
  )
}

export const GRADE_LABELS: Record<Grade, string> = {
  A: 'Like new',
  B: 'Light wear',
  C: 'Visible wear',
  Parts: 'For parts',
}
