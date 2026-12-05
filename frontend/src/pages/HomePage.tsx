import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { getProducts, imageUrl, type Product, type Grade, type Category } from '../api'
import GradeBadge from '../components/GradeBadge'
import Money from '../components/Money'
import styles from './HomePage.module.css'

const GRADES: Grade[] = ['A', 'B', 'C', 'Parts']
const CATEGORIES: { value: Category | ''; label: string }[] = [
  { value: '', label: 'All categories' },
  { value: 'laptop', label: 'Laptop' },
  { value: 'dien-thoai', label: 'Phone' },
  { value: 'may-tinh-bang', label: 'Tablet' },
  { value: 'phu-kien', label: 'Accessory' },
]

type SortKey = '' | 'price_asc' | 'price_desc' | 'battery_asc' | 'battery_desc'

export default function HomePage() {
  const [allProducts, setAllProducts] = useState<Product[]>([])
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState<Category | ''>('')
  const [grade, setGrade] = useState<Grade | ''>('')
  const [sort, setSort] = useState<SortKey>('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    setLoading(true)
    getProducts({
      search: search || undefined,
      category: category || undefined,
      grade: grade || undefined,
    })
      .then(setAllProducts)
      .finally(() => setLoading(false))
  }, [search, category, grade])

  // Client-side sort since backend doesn't support it
  const products = [...allProducts].sort((a, b) => {
    if (!sort) return 0
    if (sort === 'price_asc') return a.price - b.price
    if (sort === 'price_desc') return b.price - a.price
    if (sort === 'battery_asc') return (a.battery || 0) - (b.battery || 0)
    if (sort === 'battery_desc') return (b.battery || 0) - (a.battery || 0)
    return 0
  })

  return (
    <div className="page">
      <div className={styles.filters}>
        <input
          className={styles.search}
          type="search"
          placeholder="Search devices…"
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
        <select value={category} onChange={e => setCategory(e.target.value as Category | '')}>
          {CATEGORIES.map(c => <option key={c.value} value={c.value}>{c.label}</option>)}
        </select>
        <select value={grade} onChange={e => setGrade(e.target.value as Grade | '')}>
          <option value="">All grades</option>
          {GRADES.map(g => <option key={g} value={g}>Grade {g}</option>)}
        </select>
        <select value={sort} onChange={e => setSort(e.target.value as SortKey)}>
          <option value="">Sort: default</option>
          <option value="price_asc">Price ↑</option>
          <option value="price_desc">Price ↓</option>
          <option value="battery_asc">Battery ↑</option>
          <option value="battery_desc">Battery ↓</option>
        </select>
      </div>

      {loading ? (
        <p className={styles.empty}>Loading…</p>
      ) : products.length === 0 ? (
        <p className={styles.empty}>No devices found.</p>
      ) : (
        <div className={styles.grid}>
          {products.map(p => (
            <Link key={p.id} to={`/products/${p.id}`} className={styles.card}>
              <div className={styles.imgWrap}>
                {p.image ? (
                  <img src={imageUrl(p.image)} alt={p.name} loading="lazy" />
                ) : (
                  <div className={styles.noImg}>📦</div>
                )}
                {p.stock === 0 && <div className={styles.soldOut}>Sold out</div>}
              </div>
              <div className={styles.info}>
                <div className={styles.badges}>
                  <GradeBadge grade={p.grade} />
                  {p.battery !== null && (
                    <span className={styles.battery}>{p.battery}%</span>
                  )}
                </div>
                <h2 className={styles.name}>{p.name}</h2>
                <Money value={p.price} className={styles.price} />
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}
