'use client'

import { RootState } from '@/redux/store'
import Link from 'next/link'
import { useSelector } from 'react-redux'

export default function Header() {
  const cartItems = useSelector((state: RootState) => state.cart.items)
  const totalItems = cartItems.reduce((total, item) => total + item.quantity, 0)

  return (
    <header className="bg-white shadow-lg sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          <Link href="/" className="text-2xl font-bold text-blue-600">
            E-Commerce
          </Link>
          
          <nav className="flex items-center space-x-6">
            <Link href="/" className="text-gray-700 hover:text-blue-600 transition-colors">
              Products
            </Link>
            <Link href="/cart" className="relative text-gray-700 hover:text-blue-600 transition-colors">
              Cart
              {totalItems > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </Link>
          </nav>
        </div>
      </div>
    </header>
  )
}