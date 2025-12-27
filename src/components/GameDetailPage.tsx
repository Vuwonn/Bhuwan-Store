import React, { useState } from 'react'
import { Game, Order, OrderStatus, CartItem } from '@/lib/types'

interface GameDetailPageProps {
  game: Game
  onBack: () => void
  onAddOrder: (order: Order) => void
}

export default function GameDetailPage({ game, onBack, onAddOrder }: GameDetailPageProps) {
  const [playerId, setPlayerId] = useState('')
  const [category, setCategory] = useState('')
  const [selectedProductId, setSelectedProductId] = useState('')
  const [quantity, setQuantity] = useState(1)
  const [cart, setCart] = useState<CartItem[]>([])
  const [isCheckout, setIsCheckout] = useState(false)
  
  const [paymentMethod, setPaymentMethod] = useState('')
  const [senderNumber, setSenderNumber] = useState('')
  const [remarks, setRemarks] = useState('')

  const handleAddToCart = () => {
    if (!category || !selectedProductId) {
      alert('Please select a category and product')
      return
    }
    const product = game.products.find(p => p.id === selectedProductId)
    if (!product) return

    const newItem: CartItem = { category, product, quantity }
    setCart([...cart, newItem])
    setCategory('')
    setSelectedProductId('')
    setQuantity(1)
  }

  const totalAmount = cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0)

  const handleSubmitOrder = () => {
    if (!playerId) {
      alert('Please enter Player ID')
      return
    }
    if (!paymentMethod || !senderNumber) {
      alert('Please fill in payment details')
      return
    }

    const newOrder: Order = {
      id: Math.floor(Math.random() * 90000 + 10000).toString(),
      date: new Date().toLocaleString('en-US', { month: 'short', day: '2-digit', hour: '2-digit', minute: '2-digit', hour12: true }),
      productName: cart.map(i => `${i.product.name} × ${i.quantity}`).join(', '),
      quantity: cart.reduce((s, i) => s + i.quantity, 0),
      paymentAmount: totalAmount,
      paymentMethod: paymentMethod,
      status: OrderStatus.PENDING,
      deliveryStatus: 'Pending Verification',
      playerId: playerId,
      senderNumber: senderNumber,
      remarks: remarks
    }

    onAddOrder(newOrder)
    alert('Payment submitted! Your order is being verified.')
    onBack()
  }

  const filteredProducts = game.products.filter(p => p.category === category)

  if (isCheckout) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-12">
        <button onClick={() => setIsCheckout(false)} className="mb-6 text-gray-600 hover:text-orange-600 flex items-center gap-2 font-medium">
          <i className="fas fa-arrow-left"></i> Back to Cart
        </button>

        <div className="bg-white rounded-xl shadow-2xl p-8 border border-gray-100">
          <h2 className="text-xl font-bold text-center mb-6">Your total product price is Rs. {totalAmount.toFixed(1)}</h2>
          
          <div className="space-y-2 mb-6">
            <div className="bg-[#6c757d] text-white py-3 text-center rounded font-bold">
              Pay exactly Rs. {totalAmount.toFixed(1)}
            </div>
            <div className="bg-[#6c757d] text-white py-3 text-center rounded font-bold">
              Remarks: Your real name only!
            </div>
          </div>

          <div className="space-y-4 mb-8">
            <p className="text-red-600 font-bold text-sm">WARNING:</p>
            <p className="text-red-600 text-sm font-medium">
              eSewa, Bank, etc मार्फत पैसा पठाउँदा Remarks मा आफ्नो नाम मात्र लेख्नुहोस्।
            </p>
            <p className="text-red-600 text-sm font-medium">
              If you wrote FreeFire, Topup, Diamonds, etc then your order will be cancelled & you wont get refund too✔
            </p>
          </div>

          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Payment method:</label>
              <select 
                className="w-full p-3 border rounded-lg bg-white focus:ring-2 focus:ring-blue-500 outline-none"
                value={paymentMethod}
                onChange={(e) => setPaymentMethod(e.target.value)}
              >
                <option value="">---------</option>
                <option value="eSewa">eSewa</option>
                <option value="Khalti">Khalti</option>
                <option value="IME Pay">IME Pay</option>
                <option value="Mobile Banking">Mobile Banking</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Sender number:</label>
              <input 
                type="text" 
                placeholder="Enter sender number" 
                className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                value={senderNumber}
                onChange={(e) => setSenderNumber(e.target.value)}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Remarks:</label>
              <input 
                type="text" 
                placeholder="Please write exact remarks." 
                className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                value={remarks}
                onChange={(e) => setRemarks(e.target.value)}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Payment screenshot:</label>
              <div className="flex border rounded-lg overflow-hidden">
                <label className="bg-gray-100 px-4 py-3 cursor-pointer hover:bg-gray-200 border-r text-sm">
                  Choose file
                  <input type="file" className="hidden" />
                </label>
                <div className="px-4 py-3 text-sm text-gray-500">No file chosen</div>
              </div>
            </div>

            <button 
              onClick={handleSubmitOrder}
              className="w-full bg-[#007bff] hover:bg-blue-600 text-white font-bold py-3 rounded-lg transition-colors text-lg"
            >
              Submit
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      <button onClick={onBack} className="mb-6 text-gray-600 hover:text-orange-600 flex items-center gap-2 font-medium">
        <i className="fas fa-arrow-left"></i> Back to Products
      </button>

      <div className="grid grid-cols-1 gap-8">
        <div className="bg-white rounded-xl shadow-lg border border-gray-100 p-8">
          <div className="flex items-center gap-3 mb-6">
            <span className="bg-[#4a5568] text-white text-xs font-bold px-3 py-1 rounded uppercase tracking-wider">UID Login</span>
          </div>
          <input 
            type="text" 
            placeholder="Player UID number" 
            className="w-full p-4 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
            value={playerId}
            onChange={(e) => setPlayerId(e.target.value)}
          />
          <p className="mt-2 text-sm text-gray-500 italic">Available for Global server ID only✔</p>
        </div>

        <div className="bg-white rounded-xl shadow-lg border border-gray-100 p-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-end">
            <div className="lg:col-span-3">
              <label className="block text-sm font-bold text-gray-700 mb-2">Choose category:</label>
              <select 
                className="w-full p-3 border rounded-lg bg-white"
                value={category}
                onChange={(e) => {
                  setCategory(e.target.value)
                  setSelectedProductId('')
                }}
              >
                <option value="">-- Select Category --</option>
                {game.categories.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">Quantity:</label>
              <input 
                type="number" 
                min="1" 
                className="w-full p-3 border rounded-lg"
                value={quantity}
                onChange={(e) => setQuantity(parseInt(e.target.value) || 1)}
              />
            </div>

            <div className="md:col-span-1 lg:col-span-2">
              <label className="block text-sm font-bold text-gray-700 mb-2">Product:</label>
              <select 
                className="w-full p-3 border rounded-lg bg-white"
                disabled={!category}
                value={selectedProductId}
                onChange={(e) => setSelectedProductId(e.target.value)}
              >
                <option value="">-- Select Product --</option>
                {filteredProducts.map(prod => (
                  <option key={prod.id} value={prod.id}>{prod.name}</option>
                ))}
              </select>
            </div>

            <div className="lg:col-span-3">
              <button 
                onClick={handleAddToCart}
                className="w-full bg-[#007bff] hover:bg-blue-600 text-white font-bold py-3 rounded-lg transition-colors shadow-md active:scale-95"
              >
                Add to Cart
              </button>
            </div>
          </div>
        </div>

        {cart.length > 0 && (
          <div className="bg-white rounded-xl shadow-lg border border-gray-100 p-8">
            <h3 className="text-lg font-bold mb-6 text-gray-800">Your items</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="border-b">
                  <tr className="text-sm font-bold text-gray-700">
                    <th className="pb-4">Category</th>
                    <th className="pb-4">Product</th>
                    <th className="pb-4 text-center">Qty.</th>
                    <th className="pb-4 text-right">Price</th>
                    <th className="pb-4 text-right">Sub Total</th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {cart.map((item, idx) => (
                    <tr key={idx} className="text-sm text-gray-700">
                      <td className="py-4">{item.category}</td>
                      <td className="py-4 font-medium">{item.product.name.split(' - ')[0]}</td>
                      <td className="py-4 text-center">{item.quantity}</td>
                      <td className="py-4 text-right">{item.product.price}</td>
                      <td className="py-4 text-right font-bold">{item.product.price * item.quantity}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            
            <div className="mt-8 border-t pt-6">
              <div className="flex justify-between items-center mb-6">
                <span className="font-bold text-lg">Total Rs. {totalAmount}</span>
              </div>
              <button 
                onClick={() => setIsCheckout(true)}
                className="w-full bg-[#6c757d] hover:bg-[#5a6268] text-white font-bold py-3 rounded-lg transition-colors text-lg"
              >
                Checkout
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}