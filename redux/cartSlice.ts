import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import { Product } from '../types'

export interface CartItem extends Product {
  quantity: number
}

interface CartState {
  items: CartItem[]
}

const loadCartFromLocalStorage = (): CartItem[] => {
  if (typeof window !== 'undefined') {
    const savedCart = localStorage.getItem('cart')
    return savedCart ? JSON.parse(savedCart) : []
  }
  return []
}

const saveCartToLocalStorage = (items: CartItem[]) => {
  if (typeof window !== 'undefined') {
    localStorage.setItem('cart', JSON.stringify(items))
  }
}

const initialState: CartState = {
  items: loadCartFromLocalStorage(),
}

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart: (state, action: PayloadAction<Product>) => {
      const existingItem = state.items.find(item => item.id === action.payload.id)
      
      if (existingItem) {
        existingItem.quantity += 1
      } else {
        state.items.push({ ...action.payload, quantity: 1 })
      }
      
      saveCartToLocalStorage(state.items)
    },
    removeFromCart: (state, action: PayloadAction<number>) => {
      state.items = state.items.filter(item => item.id !== action.payload)
      saveCartToLocalStorage(state.items)
    },
    increaseQuantity: (state, action: PayloadAction<number>) => {
      const item = state.items.find(item => item.id === action.payload)
      if (item) {
        item.quantity += 1
        saveCartToLocalStorage(state.items)
      }
    },
    decreaseQuantity: (state, action: PayloadAction<number>) => {
      const item = state.items.find(item => item.id === action.payload)
      if (item) {
        if (item.quantity === 1) {
          state.items = state.items.filter(cartItem => cartItem.id !== action.payload)
        } else {
          item.quantity -= 1
        }
        saveCartToLocalStorage(state.items)
      }
    },
    clearCart: (state) => {
      state.items = []
      saveCartToLocalStorage(state.items)
    },
  },
})

export const { 
  addToCart, 
  removeFromCart, 
  increaseQuantity, 
  decreaseQuantity, 
  clearCart 
} = cartSlice.actions

export default cartSlice.reducer