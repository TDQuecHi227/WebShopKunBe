interface Props {
  value: number
  className?: string
}

export default function Money({ value, className }: Props) {
  const formatted = value.toLocaleString('vi-VN').replace(/\./g, '.') + ' ₫'
  return <span className={className} style={{ fontFamily: 'var(--font-mono)' }}>{formatted}</span>
}
