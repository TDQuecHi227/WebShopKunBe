import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'

export default function ConfirmationPage() {
  const { orderCode } = useParams<{ orderCode: string }>()

  return (
    <div className="page" style={{ textAlign: 'center', paddingTop: '4rem' }}>
      <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>✓</div>
      <h1>Order placed successfully!</h1>
      <p style={{ fontSize: '1.25rem', margin: '2rem 0' }}>
        Your order code: <strong style={{ fontFamily: 'var(--font-mono)' }}>{orderCode}</strong>
      </p>
      <p style={{ color: '#666' }}>
        We'll contact you soon to confirm delivery details.
      </p>
      <Link to="/" className="btn btn-primary" style={{ marginTop: '2rem' }}>
        Continue shopping
      </Link>
    </div>
  )
}
