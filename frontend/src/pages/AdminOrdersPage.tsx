import { useEffect, useState } from 'react'
import { getOrders, updateOrderStatus, type Order, type OrderStatus } from '../api'
import Money from '../components/Money'

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<Order[]>([])

  useEffect(() => {
    loadOrders()
  }, [])

  function loadOrders() {
    getOrders().then(setOrders)
  }

  async function handleStatusChange(orderId: number, status: OrderStatus) {
    await updateOrderStatus(orderId, status)
    loadOrders()
  }

  return (
    <div className="page">
      <h1>Admin — Orders</h1>
      
      {orders.length === 0 ? (
        <p>No orders yet.</p>
      ) : (
        <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '2rem' }}>
          <thead>
            <tr style={{ borderBottom: '2px solid #ddd' }}>
              <th style={{ textAlign: 'left', padding: '0.5rem' }}>Order Code</th>
              <th style={{ textAlign: 'left', padding: '0.5rem' }}>Customer</th>
              <th style={{ textAlign: 'left', padding: '0.5rem' }}>Phone</th>
              <th style={{ textAlign: 'right', padding: '0.5rem' }}>Total</th>
              <th style={{ textAlign: 'left', padding: '0.5rem' }}>Status</th>
              <th style={{ textAlign: 'left', padding: '0.5rem' }}>Date</th>
            </tr>
          </thead>
          <tbody>
            {orders.map(order => (
              <tr key={order.id} style={{ borderBottom: '1px solid #eee' }}>
                <td style={{ padding: '0.5rem', fontFamily: 'var(--font-mono)' }}>{order.order_code}</td>
                <td style={{ padding: '0.5rem' }}>{order.customer_name}</td>
                <td style={{ padding: '0.5rem' }}>{order.customer_phone}</td>
                <td style={{ textAlign: 'right', padding: '0.5rem' }}>
                  <Money value={order.total} />
                </td>
                <td style={{ padding: '0.5rem' }}>
                  <select
                    value={order.status}
                    onChange={e => handleStatusChange(order.id, e.target.value as OrderStatus)}
                    style={{ padding: '0.25rem' }}
                  >
                    <option value="New">New</option>
                    <option value="Shipping">Shipping</option>
                    <option value="Completed">Completed</option>
                    <option value="Cancelled">Cancelled</option>
                  </select>
                </td>
                <td style={{ padding: '0.5rem' }}>
                  {new Date(order.created_date).toLocaleDateString('vi-VN')}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  )
}
