import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { getProduct, imageUrl, type Product } from '../api'
import { useCart } from '../CartContext'
import GradeBadge, { GRADE_LABELS } from '../components/GradeBadge'
import BatteryBar from '../components/BatteryBar'
import Money from '../components/Money'
import styles from './ProductPage.module.css'

export default function ProductPage() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { addItem } = useCart()
  const [product, setProduct] = useState<Product | null>(null)
  const [qty, setQty] = useState(1)
  const [loading, setLoading] = useState(true)
  const [added, setAdded] = useState(false)

  useEffect(() => {
    if (!id) return
    setLoading(true)
    getProduct(Number(id))
      .then(setProduct)
      .catch(() => navigate('/'))
      .finally(() => setLoading(false))
  }, [id, navigate])

  if (loading) return <div className="page"><p>Loading…</p></div>
  if (!product) return null

  const soldOut = product.stock === 0

  function handleAdd() {
    if (!product) return
    for (let i = 0; i < qty; i++) {
      addItem({
        product_id: product.id,
        name: product.name,
        price: product.price,
        stock: product.stock,
        image: product.image,
      })
    }
    setAdded(true)
    setTimeout(() => setAdded(false), 1500)
  }

  return (
    <div className="page">
      <button className={`btn btn-ghost ${styles.back}`} onClick={() => navigate(-1)}>← Back</button>
      <div className={styles.layout}>
        <div className={styles.imgWrap}>
          {product.image
            ? <img src={imageUrl(product.image)} alt={product.name} />
            : <div className={styles.noImg}>📦</div>
          }
        </div>
        <div className={styles.details}>
          <div className={styles.badges}>
            <GradeBadge grade={product.grade} />
            <span className={styles.gradeLabel}>{GRADE_LABELS[product.grade]}</span>
          </div>
          <h1 className={styles.name}>{product.name}</h1>
          <Money value={product.price} className={styles.price} />
          <p className={styles.desc}>{product.description}</p>

          {product.battery !== null && (
            <div className={styles.row}>
              <span className={styles.label}>Battery</span>
              <BatteryBar value={product.battery} />
            </div>
          )}
          <div className={styles.row}>
            <span className={styles.label}>Stock</span>
            <span style={{ fontFamily: 'var(--font-mono)' }}>
              {soldOut ? 'Sold out' : `${product.stock} available`}
            </span>
          </div>

          {!soldOut && (
            <div className={styles.addRow}>
              <div className={styles.qtyPicker}>
                <button className="btn btn-ghost" onClick={() => setQty(q => Math.max(1, q - 1))}>−</button>
                <span style={{ fontFamily: 'var(--font-mono)', minWidth: 32, textAlign: 'center' }}>{qty}</span>
                <button className="btn btn-ghost" onClick={() => setQty(q => Math.min(product.stock, q + 1))}>+</button>
              </div>
              <button className="btn btn-primary" onClick={handleAdd} disabled={added}>
                {added ? 'Added ✓' : 'Add to cart'}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
