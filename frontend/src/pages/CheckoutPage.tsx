import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useCart } from '../CartContext'
import { createOrder, getProduct } from '../api'
import Money from '../components/Money'

const FREE_SHIPPING_THRESHOLD = 500_000
const SHIPPING_FEE = 30_000

export default function CheckoutPage() {
  const navigate = useNavigate()
  const { items, clearCart } = useCart()
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    address: '',
  })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [submitting, setSubmitting] = useState(false)

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const shipping = subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE
  const total = subtotal + shipping

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    
    // Validate
    const newErrors: Record<string, string> = {}
    if (!form.name.trim()) newErrors.name = 'Name is required'
    if (!form.phone.trim()) newErrors.phone = 'Phone is required'
    if (!form.email.trim()) newErrors.email = 'Email is required'
    if (!form.address.trim()) newErrors.address = 'Address is required'
    
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }

    setSubmitting(true)
    
    try {
      // Get current prices from backend
      const productPromises = items.map(item => getProduct(item.product_id))
      const products = await Promise.all(productPromises)
      
      const lines = items.map((item, i) => ({
        product_id: item.product_id,
        quantity: item.quantity,
        unit_price: products[i].price,
      }))

      const order = await createOrder({
        customer_name: form.name,
        customer_phone: form.phone,
        customer_email: form.email,
        customer_address: form.address,
        lines,
      })

      clearCart()
      navigate(`/confirmation/${order.order_code}`)
    } catch (err: any) {
      alert(`Error: ${err.message}`)
    } finally {
      setSubmitting(false)
    }
  }

  if (items.length === 0) {
    return (
      <div className="page">
        <h1>Checkout</h1>
        <p>Your cart is empty.</p>
        <button className="btn btn-primary" onClick={() => navigate('/')}>Shop now</button>
      </div>
    )
  }

  return (
    <div className="page">
      <h1>Checkout</h1>
      
      <div style={{ display: 'grid', gap: '2rem', gridTemplateColumns: '1fr 1fr' }}>
        <div>
          <h2>Customer Information</h2>
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div>
              <label htmlFor="name">Name *</label>
              <input
                id="name"
                type="text"
                value={form.name}
                onChange={e => { setForm({ ...form, name: e.target.value }); setErrors({ ...errors, name: '' }) }}
                className={errors.name ? 'error' : ''}
              />
              {errors.name && <span style={{ color: 'red', fontSize: '0.875rem' }}>{errors.name}</span>}
            </div>

            <div>
              <label htmlFor="phone">Phone *</label>
              <input
                id="phone"
                type="tel"
                value={form.phone}
                onChange={e => { setForm({ ...form, phone: e.target.value }); setErrors({ ...errors, phone: '' }) }}
                className={errors.phone ? 'error' : ''}
              />
              {errors.phone && <span style={{ color: 'red', fontSize: '0.875rem' }}>{errors.phone}</span>}
            </div>

            <div>
              <label htmlFor="email">Email *</label>
              <input
                id="email"
                type="email"
                value={form.email}
                onChange={e => { setForm({ ...form, email: e.target.value }); setErrors({ ...errors, email: '' }) }}
                className={errors.email ? 'error' : ''}
              />
              {errors.email && <span style={{ color: 'red', fontSize: '0.875rem' }}>{errors.email}</span>}
            </div>

            <div>
              <label htmlFor="address">Address *</label>
              <textarea
                id="address"
                rows={3}
                value={form.address}
                onChange={e => { setForm({ ...form, address: e.target.value }); setErrors({ ...errors, address: '' }) }}
                className={errors.address ? 'error' : ''}
              />
              {errors.address && <span style={{ color: 'red', fontSize: '0.875rem' }}>{errors.address}</span>}
            </div>

            <button type="submit" className="btn btn-primary" disabled={submitting}>
              {submitting ? 'Placing order...' : 'Place order'}
            </button>
          </form>
        </div>

        <div>
          <h2>Order Summary</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginBottom: '1rem' }}>
            {items.map((item, i) => (
              <div key={i} style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>{item.name} × {item.quantity}</span>
                <Money value={item.price * item.quantity} />
              </div>
            ))}
          </div>
          
          <div style={{ borderTop: '1px solid #ddd', paddingTop: '1rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span>Subtotal</span>
              <Money value={subtotal} />
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span>Shipping</span>
              {shipping === 0 ? <span>Free</span> : <Money value={shipping} />}
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 'bold', fontSize: '1.25rem' }}>
              <span>Total</span>
              <Money value={total} />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
