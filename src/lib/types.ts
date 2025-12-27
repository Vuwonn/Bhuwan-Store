export enum OrderStatus {
  PENDING = 'Pending',
  APPROVED = 'Approved',
  COMPLETED = 'Completed',
  FAILED = 'Failed'
}

export interface User {
  id: string
  name: string
  email: string
  avatar?: string
}

export interface Product {
  id: string
  name: string
  price: number
  category: string
}

export interface Game {
  id: string
  title: string
  banner: string
  thumbnail: string
  categories: string[]
  products: Product[]
}

export interface CartItem {
  category: string
  product: Product
  quantity: number
}

export interface Order {
  id: string
  date: string
  productName: string
  quantity: number
  paymentAmount: number
  paymentMethod: string
  status: OrderStatus
  deliveryStatus: string
  playerId: string
  senderNumber?: string
  remarks?: string
  screenshot?: string
}