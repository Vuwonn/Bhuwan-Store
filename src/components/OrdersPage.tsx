import React from 'react'
import { Order, OrderStatus } from '@/lib/types'

interface OrdersPageProps {
  orders: Order[]
}

export default function OrdersPage({ orders }: OrdersPageProps) {
  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h2 className="text-2xl font-bold mb-6">Order History</h2>
      <div className="bg-white rounded-xl shadow-lg overflow-hidden border">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="brand-orange text-white uppercase text-sm font-bold">
              <tr>
                <th className="px-6 py-4">ID</th>
                <th className="px-6 py-4">Date</th>
                <th className="px-6 py-4">Product</th>
                <th className="px-6 py-4">Payment(P)</th>
                <th className="px-6 py-4">P. State</th>
                <th className="px-6 py-4">Delivery</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {orders.map(order => (
                <tr key={order.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 font-mono text-gray-600">#{order.id}</td>
                  <td className="px-6 py-4 text-sm text-gray-700">{order.date}</td>
                  <td className="px-6 py-4">
                    <div className="font-semibold text-gray-800">{order.productName}</div>
                    <div className="text-xs text-gray-400 font-mono mt-1">ID: {order.playerId}</div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="font-bold">Rs. {order.paymentAmount}</div>
                    <div className="text-xs text-gray-500">[{order.paymentMethod}]</div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                      order.status === OrderStatus.APPROVED ? 'bg-green-100 text-green-700' : 
                      order.status === OrderStatus.FAILED ? 'bg-red-100 text-red-700' : 'bg-yellow-100 text-yellow-700'
                    }`}>
                      {order.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`font-medium ${order.deliveryStatus.includes('Failed') ? 'text-red-500' : 'text-gray-700'}`}>
                      {order.deliveryStatus}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {orders.length === 0 && (
            <div className="py-20 text-center text-gray-400">
              <i className="fas fa-box-open text-6xl mb-4"></i>
              <p>No orders found yet.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}