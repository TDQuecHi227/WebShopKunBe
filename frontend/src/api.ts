// ---- Types ----

export type Grade = 'A' | 'B' | 'C' | 'Parts'
export type Category = 'laptop' | 'dien-thoai' | 'may-tinh-bang' | 'phu-kien'
export type OrderStatus = 'New' | 'Shipping' | 'Completed' | 'Cancelled'

export interface Product {
  id: string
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
  product_id: string
  product_name: string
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
  lines: OrderLine[]
  subtotal: number
  shipping_fee: number
  total: number
  status: OrderStatus
  created_at: string
}

export interface CreateOrderPayload {
  customer_name: string
  customer_phone: string
  customer_email: string
  customer_address: string
  lines: { product_id: string; quantity: number }[]
}

export interface CreateOrderResponse {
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

const BASE = '/api'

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
  if (params?.sort) q.set('sort', params.sort)
  const qs = q.toString()
  return request<Product[]>(`/products${qs ? `?${qs}` : ''}`)
}

export function getProduct(id: string): Promise<Product> {
  return request<Product>(`/products/${id}`)
}

export function createProduct(data: Omit<Product, 'id'>): Promise<Product> {
  return request<Product>('/products', {
    method: 'POST',
    body: JSON.stringify(data),
  })
}

export function updateProduct(id: string, data: Partial<Omit<Product, 'id'>>): Promise<Product> {
  return request<Product>(`/products/${id}`, {
    method: 'PUT',
    body: JSON.stringify(data),
  })
}

export function deleteProduct(id: string): Promise<void> {
  return request<void>(`/products/${id}`, { method: 'DELETE' })
}

// ---- Orders ----

export function getOrders(): Promise<Order[]> {
  return request<Order[]>('/orders')
}

export function getOrder(orderCode: string): Promise<Order> {
  return request<Order>(`/orders/${orderCode}`)
}

export function createOrder(data: CreateOrderPayload): Promise<CreateOrderResponse> {
  return request<CreateOrderResponse>('/orders', {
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
  return request<Order[]>(`/orders/lookup?phone=${encodeURIComponent(phone)}`)
}

// ---- Image URL helper ----

export function imageUrl(path: string | null): string | undefined {
  if (!path) return undefined
  return `/api/images/${path.replace(/^images\//, '')}`
}
