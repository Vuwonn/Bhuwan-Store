'use client'

import React, { useState } from 'react'
import { GAMES, MOCK_ORDERS } from '../lib/constants'
import { Game, Order, User, OrderStatus, CartItem } from '../lib/types'
import GameDetailPage from '../components/GameDetailPage'
import OrdersPage from '../components/OrdersPage'
import LoginPage from '../components/LoginPage'
import Navbar from '../components/Navbar'
import HomePage from '../components/HomePage'
import  Footer  from '../components/Footer';

export default function App() {
  const [user, setUser] = useState<User | null>(null)
  const [currentTab, setCurrentTab] = useState('home')
  const [selectedGame, setSelectedGame] = useState<Game | null>(null)
  const [orders, setOrders] = useState<Order[]>(MOCK_ORDERS)

  const handleLogin = (u: User) => {
    setUser(u)
    setCurrentTab('home')
  }

  const handleLogout = () => {
    setUser(null)
    setCurrentTab('home')
  }

  const handleSelectGame = (game: Game) => {
    if (!user) {
      setCurrentTab('login')
      return
    }
    setSelectedGame(game)
    setCurrentTab('detail')
  }

  const handleAddOrder = (order: Order) => {
    setOrders([order, ...orders])
    setCurrentTab('orders')
  }

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Navbar 
        user={user} 
        currentTab={currentTab} 
        onTabChange={(t) => {
          setCurrentTab(t)
          if (t !== 'detail') setSelectedGame(null)
        }} 
        onLogout={handleLogout} 
      />

      <main className="flex-grow">
        {currentTab === 'home' && <HomePage onSelectGame={handleSelectGame} />}
        {currentTab === 'detail' && selectedGame && (
          <GameDetailPage 
            game={selectedGame} 
            onBack={() => { setCurrentTab('home'); setSelectedGame(null) }} 
            onAddOrder={handleAddOrder}
          />
        )}
        {currentTab === 'orders' && <OrdersPage orders={orders} />}
        {currentTab === 'login' && <LoginPage onLogin={handleLogin} />}
      </main>

      <Footer />
    </div>
  )
}