import { createContext, useContext, useState, useEffect, ReactNode } from 'react'

export interface CartItem {
  product_id: number
  name: string
  price: number
  quantity: number
  stock: number
  image: string | null
}

interface CartContextValue {
  items: CartItem[]
  addItem: (item: Omit<CartItem, 'quantity'>) => void
  updateQuantity: (product_id: number, quantity: number) => void
  removeItem: (product_id: number) => void
  clearCart: () => void
  totalCount: number
}

const CartContext = createContext<CartContextValue | null>(null)

const STORAGE_KEY = 'take_ownership_cart'

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY)
      return stored ? (JSON.parse(stored) as CartItem[]) : []
    } catch {
      return []
    }
  })

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
  }, [items])

  function addItem(item: Omit<CartItem, 'quantity'>) {
    setItems(prev => {
      const existing = prev.find(i => i.product_id === item.product_id)
      if (existing) {
        const newQty = Math.min(existing.quantity + 1, item.stock)
        return prev.map(i =>
          i.product_id === item.product_id ? { ...i, quantity: newQty } : i,
        )
      }
      return [...prev, { ...item, quantity: 1 }]
    })
  }

  function updateQuantity(product_id: number, quantity: number) {
    if (quantity <= 0) {
      removeItem(product_id)
      return
    }
    setItems(prev =>
      prev.map(i => (i.product_id === product_id ? { ...i, quantity } : i)),
    )
  }

  function removeItem(product_id: number) {
    setItems(prev => prev.filter(i => i.product_id !== product_id))
  }

  function clearCart() {
    setItems([])
  }

  const totalCount = items.reduce((sum, i) => sum + i.quantity, 0)

  return (
    <CartContext.Provider value={{ items, addItem, updateQuantity, removeItem, clearCart, totalCount }}>
      {children}
    </CartContext.Provider>
  )
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used inside CartProvider')
  return ctx
}
