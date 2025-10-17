'use client'

import { Provider } from 'react-redux'
import Header from '../components/Header'
import './globals.css'
import { store } from '@/redux/store'

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="bg-gray-50 min-h-screen">
        <Provider store={store}>
          <div className="flex flex-col min-h-screen">
            <Header />
            <main className="flex-1 container mx-auto px-4 py-8">
              {children}
            </main>
            <footer className="bg-gray-600 text-white py-8">
              <div className="container mx-auto px-4 text-center">
                <p>&copy; 2025 E-Commerce Store. All rights reserved.</p>
              </div>
            </footer>
          </div>
        </Provider>
      </body>
    </html>
  )
}