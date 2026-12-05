import { useEffect, useState } from 'react'
import { getProducts, createProduct, updateProduct, type Product, type Grade, type Category } from '../api'
import GradeBadge from '../components/GradeBadge'
import Money from '../components/Money'

export default function AdminProductsPage() {
  const [products, setProducts] = useState<Product[]>([])
  const [editing, setEditing] = useState<Product | null>(null)
  const [showForm, setShowForm] = useState(false)

  useEffect(() => {
    loadProducts()
  }, [])

  function loadProducts() {
    getProducts().then(setProducts)
  }

  function handleEdit(product: Product) {
    setEditing(product)
    setShowForm(true)
  }

  function handleAdd() {
    setEditing(null)
    setShowForm(true)
  }

  function handleClose() {
    setShowForm(false)
    setEditing(null)
  }

  async function handleSave(data: Omit<Product, 'id'>) {
    if (editing) {
      await updateProduct(editing.id, data)
    } else {
      await createProduct(data)
    }
    loadProducts()
    handleClose()
  }

  return (
    <div className="page">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h1>Admin — Products</h1>
        <button className="btn btn-primary" onClick={handleAdd}>+ Add product</button>
      </div>

      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr style={{ borderBottom: '2px solid #ddd' }}>
            <th style={{ textAlign: 'left', padding: '0.5rem' }}>Name</th>
            <th style={{ textAlign: 'left', padding: '0.5rem' }}>Category</th>
            <th style={{ textAlign: 'left', padding: '0.5rem' }}>Grade</th>
            <th style={{ textAlign: 'right', padding: '0.5rem' }}>Battery</th>
            <th style={{ textAlign: 'right', padding: '0.5rem' }}>Price</th>
            <th style={{ textAlign: 'right', padding: '0.5rem' }}>Stock</th>
            <th style={{ textAlign: 'right', padding: '0.5rem' }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.map(p => (
            <tr key={p.id} style={{ borderBottom: '1px solid #eee' }}>
              <td style={{ padding: '0.5rem' }}>{p.name}</td>
              <td style={{ padding: '0.5rem' }}>{p.category}</td>
              <td style={{ padding: '0.5rem' }}><GradeBadge grade={p.grade} /></td>
              <td style={{ textAlign: 'right', padding: '0.5rem' }}>{p.battery !== null ? `${p.battery}%` : '—'}</td>
              <td style={{ textAlign: 'right', padding: '0.5rem' }}><Money value={p.price} /></td>
              <td style={{ textAlign: 'right', padding: '0.5rem' }}>{p.stock}</td>
              <td style={{ textAlign: 'right', padding: '0.5rem' }}>
                <button className="btn btn-ghost" onClick={() => handleEdit(p)}>Edit</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {showForm && (
        <ProductForm
          product={editing}
          onSave={handleSave}
          onCancel={handleClose}
        />
      )}
    </div>
  )
}

interface ProductFormProps {
  product: Product | null
  onSave: (data: Omit<Product, 'id'>) => void
  onCancel: () => void
}

function ProductForm({ product, onSave, onCancel }: ProductFormProps) {
  const [form, setForm] = useState({
    name: product?.name || '',
    category: product?.category || 'laptop' as Category,
    grade: product?.grade || 'A' as Grade,
    battery: product?.battery !== null ? product.battery : 100,
    price: product?.price || 0,
    stock: product?.stock || 0,
    description: product?.description || '',
    image: product?.image || '',
  })

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    onSave(form)
  }

  return (
    <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}>
      <div style={{ background: 'white', padding: '2rem', borderRadius: '8px', width: '500px', maxHeight: '90vh', overflow: 'auto' }}>
        <h2>{product ? 'Edit Product' : 'Add Product'}</h2>
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div>
            <label>Name</label>
            <input type="text" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required />
          </div>
          <div>
            <label>Category</label>
            <select value={form.category} onChange={e => setForm({ ...form, category: e.target.value as Category })}>
              <option value="laptop">Laptop</option>
              <option value="dien-thoai">Phone</option>
              <option value="may-tinh-bang">Tablet</option>
              <option value="phu-kien">Accessory</option>
            </select>
          </div>
          <div>
            <label>Grade</label>
            <select value={form.grade} onChange={e => setForm({ ...form, grade: e.target.value as Grade })}>
              <option value="A">A</option>
              <option value="B">B</option>
              <option value="C">C</option>
              <option value="Parts">Parts</option>
            </select>
          </div>
          <div>
            <label>Battery (%)</label>
            <input type="number" min="0" max="100" value={form.battery} onChange={e => setForm({ ...form, battery: Number(e.target.value) })} />
          </div>
          <div>
            <label>Price (VND)</label>
            <input type="number" min="0" value={form.price} onChange={e => setForm({ ...form, price: Number(e.target.value) })} required />
          </div>
          <div>
            <label>Stock</label>
            <input type="number" min="0" value={form.stock} onChange={e => setForm({ ...form, stock: Number(e.target.value) })} required />
          </div>
          <div>
            <label>Description</label>
            <textarea rows={3} value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} />
          </div>
          <div>
            <label>Image path</label>
            <input type="text" value={form.image} onChange={e => setForm({ ...form, image: e.target.value })} placeholder="images/product.jpg" />
          </div>
          <div style={{ display: 'flex', gap: '1rem' }}>
            <button type="submit" className="btn btn-primary">Save</button>
            <button type="button" className="btn btn-ghost" onClick={onCancel}>Cancel</button>
          </div>
        </form>
      </div>
    </div>
  )
}
