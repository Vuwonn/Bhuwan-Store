import React from 'react'
import { User } from '@/lib/types'

interface NavbarProps {
  user: User | null
  currentTab: string
  onTabChange: (tab: string) => void
  onLogout: () => void
}

export default function Navbar({ user, currentTab, onTabChange, onLogout }: NavbarProps) {
  return (
    <nav className="brand-orange shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between h-16 items-center">
          <div className="flex items-center cursor-pointer" onClick={() => onTabChange('home')}>
            <span className="text-white text-3xl font-black italic tracking-tighter">NexStore</span>
          </div>

          <div className="flex-1 max-w-md mx-8 hidden md:block">
            <div className="relative">
              <input 
                type="text" 
                placeholder="Search product" 
                className="w-full bg-white rounded py-2 px-4 focus:outline-none"
              />
            </div>
          </div>

          <div className="flex items-center gap-4 text-white text-sm font-medium">
            {!user ? (
              <button onClick={() => onTabChange('login')} className="flex items-center gap-2">
                <i className="fas fa-sign-in-alt"></i> Login
              </button>
            ) : (
              <div className="flex items-center gap-4 md:gap-6">
                <span className="hidden lg:inline text-orange-50 opacity-90">Welcome, {user.name}</span>
                <button onClick={() => onTabChange('home')} className="flex items-center gap-1 hover:opacity-80">
                  <i className="fas fa-home"></i> <span className="hidden sm:inline">Home</span>
                </button>
                <button onClick={() => onTabChange('orders')} className="flex items-center gap-1 hover:opacity-80">
                  <i className="fas fa-shopping-cart"></i> <span className="hidden sm:inline">My Orders</span>
                </button>
                <button className="flex items-center gap-1 hover:opacity-80">
                  <i className="fas fa-user"></i> <span className="hidden sm:inline">My Account</span>
                </button>
                <button onClick={onLogout} className="flex items-center gap-1 bg-black/10 px-2 py-1 rounded hover:bg-black/20">
                  <i className="fas fa-sign-out-alt"></i> Logout
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  )
}