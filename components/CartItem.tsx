'use client'

import { CartItem as CartItemType } from '@/redux/cartSlice'
import { useDispatch } from 'react-redux'
import { increaseQuantity, decreaseQuantity, removeFromCart } from '@/redux/cartSlice'

interface CartItemProps {
  item: CartItemType
}

export default function CartItem({ item }: CartItemProps) {
  const dispatch = useDispatch()

  return (
    <div className="flex items-center space-x-4 bg-white p-4 rounded-lg shadow">
      <img 
        src={item.image} 
        alt={item.title}
        className="w-20 h-20 object-cover rounded"
      />
      <div className="flex-1">
        <h3 className="text-lg font-semibold text-gray-800">{item.title}</h3>
        <p className="text-blue-600 font-bold">₹{item.price}</p>
      </div>
      <div className="flex items-center space-x-2">
        <button
          onClick={() => dispatch(decreaseQuantity(item.id))}
          className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center hover:bg-gray-300"
        >
          -
        </button>
        <span className="w-8 text-center font-semibold">{item.quantity}</span>
        <button
          onClick={() => dispatch(increaseQuantity(item.id))}
          className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center hover:bg-gray-300"
        >
          +
        </button>
      </div>
      <div className="text-right">
        <p className="font-bold text-lg">
          ₹{(item.price * item.quantity).toFixed(2)}
        </p>
        <button
          onClick={() => dispatch(removeFromCart(item.id))}
          className="text-red-500 hover:text-red-700 text-sm mt-2"
        >
          Remove
        </button>
      </div>
    </div>
  )
}