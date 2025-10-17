'use client'

import { useSelector, useDispatch } from 'react-redux'
import CartItem from '../../components/CartItem'
import Link from 'next/link'
import { clearCart } from '@/redux/cartSlice'
import { RootState } from '@/redux/store'

export default function Cart() {
  const { items } = useSelector((state: RootState) => state.cart)
  const dispatch = useDispatch()

  const totalPrice = items.reduce((total, item) => total + (item.price * item.quantity), 0)

  if (items.length === 0) {
    return (
      <div className="text-center py-12">
        <h1 className="text-3xl font-bold text-gray-800 mb-4">Your Cart</h1>
        <p className="text-gray-600 mb-8">Your cart is empty</p>
        <Link 
          href="/"
          className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-6 rounded transition-colors"
        >
          Continue Shopping
        </Link>
      </div>
    )
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800">Your Cart</h1>
        <button
          onClick={() => dispatch(clearCart())}
          className="bg-red-500 hover:bg-red-600 text-white font-semibold py-2 px-4 rounded transition-colors"
        >
          Clear Cart
        </button>
      </div>

      <div className="space-y-4 mb-8">
        {items.map(item => (
          <CartItem key={item.id} item={item} />
        ))}
      </div>

      <div className="bg-white p-6 rounded-lg shadow">
        <div className="flex justify-between items-center mb-4">
          <span className="text-2xl font-bold text-gray-800">Total:</span>
          <span className="text-2xl font-bold text-blue-600">
            ₹{totalPrice.toFixed(2)}
          </span>
        </div>
        <button className="w-full bg-green-500 hover:bg-green-600 text-white font-semibold py-3 px-4 rounded transition-colors">
          Proceed to Checkout
        </button>
        <Link 
          href="/"
          className="block text-center mt-4 text-blue-500 hover:text-blue-600 transition-colors"
        >
          Continue Shopping
        </Link>
      </div>
    </div>
  )
}