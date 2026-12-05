interface Props {
  value: number
}

function batteryColor(v: number) {
  if (v >= 80) return '#06D6A0'
  if (v >= 50) return '#FFC145'
  return '#EF476F'
}

export default function BatteryBar({ value }: Props) {
  const color = batteryColor(value)
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
      <div style={{
        width: 80,
        height: 10,
        background: '#e0e0e0',
        borderRadius: 999,
        overflow: 'hidden',
      }}>
        <div style={{
          width: `${value}%`,
          height: '100%',
          background: color,
          borderRadius: 999,
          transition: 'width 0.3s',
        }} />
      </div>
      <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.85rem', color }}>
        {value}%
      </span>
    </div>
  )
}
