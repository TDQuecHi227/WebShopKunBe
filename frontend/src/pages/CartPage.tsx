import { Link, useNavigate } from 'react-router-dom'
import { useCart } from '../CartContext'
import Money from '../components/Money'

const FREE_SHIPPING_THRESHOLD = 500_000
const SHIPPING_FEE = 30_000

export default function CartPage() {
  const navigate = useNavigate()
  const { items, updateQuantity, removeItem } = useCart()

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const shipping = subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE
  const total = subtotal + shipping

  if (items.length === 0) {
    return (
      <div className="page" style={{ textAlign: 'center', paddingTop: '4rem' }}>
        <h1>Your cart is empty</h1>
        <Link to="/" className="btn btn-primary" style={{ marginTop: '2rem' }}>Shop now</Link>
      </div>
    )
  }

  return (
    <div className="page">
      <h1>Shopping Cart</h1>
      
      <div style={{ display: 'grid', gap: '2rem', gridTemplateColumns: '2fr 1fr', marginTop: '2rem' }}>
        <div>
          {items.map((item, index) => (
            <div key={index} style={{ display: 'flex', gap: '1rem', padding: '1rem', borderBottom: '1px solid #eee' }}>
              {item.image && (
                <img 
                  src={`http://localhost:3001/seed/${item.image}`} 
                  alt={item.name}
                  style={{ width: 80, height: 80, objectFit: 'cover', borderRadius: '4px' }}
                />
              )}
              <div style={{ flex: 1 }}>
                <h3 style={{ margin: 0 }}>{item.name}</h3>
                <Money value={item.price} />
                <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', marginTop: '0.5rem' }}>
                  <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                    <button 
                      className="btn btn-ghost"
                      onClick={() => updateQuantity(item.product_id, Math.max(1, item.quantity - 1))}
                      style={{ padding: '0.25rem 0.5rem' }}
                    >
                      −
                    </button>
                    <span style={{ fontFamily: 'var(--font-mono)', minWidth: 32, textAlign: 'center' }}>
                      {item.quantity}
                    </span>
                    <button 
                      className="btn btn-ghost"
                      onClick={() => updateQuantity(item.product_id, Math.min(item.stock, item.quantity + 1))}
                      style={{ padding: '0.25rem 0.5rem' }}
                    >
                      +
                    </button>
                  </div>
                  <button 
                    className="btn btn-ghost"
                    onClick={() => removeItem(item.product_id)}
                    style={{ color: 'red' }}
                  >
                    Remove
                  </button>
                </div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <Money value={item.price * item.quantity} />
              </div>
            </div>
          ))}
        </div>

        <div style={{ background: '#f9f9f9', padding: '1.5rem', borderRadius: '8px', height: 'fit-content' }}>
          <h2 style={{ marginTop: 0 }}>Order Summary</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span>Subtotal</span>
              <Money value={subtotal} />
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span>Shipping</span>
              {shipping === 0 ? (
                <span style={{ color: 'green' }}>Free</span>
              ) : (
                <Money value={shipping} />
              )}
            </div>
            {subtotal < FREE_SHIPPING_THRESHOLD && (
              <p style={{ fontSize: '0.875rem', color: '#666', margin: 0 }}>
                Add <Money value={FREE_SHIPPING_THRESHOLD - subtotal} /> more for free shipping
              </p>
            )}
            <div style={{ borderTop: '1px solid #ddd', paddingTop: '0.75rem', marginTop: '0.5rem', display: 'flex', justifyContent: 'space-between', fontWeight: 'bold', fontSize: '1.25rem' }}>
              <span>Total</span>
              <Money value={total} />
            </div>
          </div>
          <button 
            className="btn btn-primary" 
            style={{ width: '100%', marginTop: '1.5rem' }}
            onClick={() => navigate('/checkout')}
          >
            Proceed to checkout
          </button>
        </div>
      </div>
    </div>
  )
}
