// ---- Types ----

export type Grade = 'A' | 'B' | 'C' | 'Parts'
export type Category = 'laptop' | 'dien-thoai' | 'may-tinh-bang' | 'phu-kien'
export type OrderStatus = 'New' | 'Shipping' | 'Completed' | 'Cancelled'

export interface Product {
  id: number
  name: string
  category: Category
  grade: Grade
  battery: number | null
  price: number
  stock: number
  description: string
  image: string | null
}

export interface OrderLine {
  product_id: number
  quantity: number
  unit_price: number
}

export interface Order {
  id: number
  order_code: string
  customer_name: string
  customer_phone: string
  customer_email: string
  customer_address: string
  lines: any[]  // Backend stores as JSON
  shipping_fee: number
  total: number
  status: OrderStatus
  created_date: string
}

export interface CreateOrderPayload {
  customer_name: string
  customer_phone: string
  customer_email: string
  customer_address: string
  lines: { product_id: number; quantity: number; unit_price: number }[]
}

export interface CreateOrderResponse {
  id: number
  order_code: string
  total: number
}

export interface ProductsListParams {
  search?: string
  category?: string
  grade?: string
  sort?: 'price_asc' | 'price_desc' | 'battery_asc' | 'battery_desc'
}

// ---- Helpers ----

const BASE = 'http://localhost:3001/api'

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${BASE}${path}`, {
    headers: { 'Content-Type': 'application/json', ...init?.headers },
    ...init,
  })
  if (!res.ok) {
    const text = await res.text().catch(() => res.statusText)
    throw new Error(text || res.statusText)
  }
  return res.json() as Promise<T>
}

// ---- Products ----

export function getProducts(params?: ProductsListParams): Promise<Product[]> {
  const q = new URLSearchParams()
  if (params?.search) q.set('search', params.search)
  if (params?.category) q.set('category', params.category)
  if (params?.grade) q.set('grade', params.grade)
  // Note: Backend doesn't support sort yet, removed from query
  const qs = q.toString()
  return request<Product[]>(`/products${qs ? `?${qs}` : ''}`)
}

export function getProduct(id: number): Promise<Product> {
  return request<Product>(`/products/${id}`)
}

export function createProduct(data: Omit<Product, 'id'>): Promise<Product> {
  return request<Product>('/products', {
    method: 'POST',
    body: JSON.stringify(data),
  })
}

export function updateProduct(id: number, data: Partial<Omit<Product, 'id'>>): Promise<Product> {
  return request<Product>(`/products/${id}`, {
    method: 'PUT',
    body: JSON.stringify(data),
  })
}

export function deleteProduct(id: number): Promise<void> {
  return request<void>(`/products/${id}`, { method: 'DELETE' })
}

// ---- Orders ----

export function getOrders(): Promise<Order[]> {
  return request<Order[]>('/orders')
}

export function getOrder(id: number): Promise<Order> {
  return request<Order>(`/orders/${id}`)
}

export function createOrder(data: CreateOrderPayload): Promise<Order> {
  return request<Order>('/orders', {
    method: 'POST',
    body: JSON.stringify(data),
  })
}

export function updateOrderStatus(id: number, status: OrderStatus): Promise<Order> {
  return request<Order>(`/orders/${id}/status`, {
    method: 'PUT',
    body: JSON.stringify({ status }),
  })
}

export function getOrdersByPhone(phone: string): Promise<Order[]> {
  // Backend doesn't have this endpoint yet - return empty for now
  return Promise.resolve([])
}

// ---- Image URL helper ----

export function imageUrl(path: string | null): string | undefined {
  if (!path) return undefined
  // Backend serves at /seed/images/
  return `http://localhost:3001/seed/${path}`
}
