import React from 'react'

export default function Footer() {
  return (
    <footer className="bg-[#1a1a1a] text-white pt-12 pb-6 mt-20">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 border-b border-gray-800 pb-10">
        <div className="space-y-4">
          <h3 className="text-2xl font-black brand-orange-text">NEX STORE</h3>
          <p className="text-gray-400 text-sm leading-relaxed">
            Reliable game top-up and subscription store. Fast processing and 24/7 support.
          </p>
        </div>
        <div>
          <h4 className="font-bold mb-4 uppercase text-xs tracking-widest text-gray-500">Contact Us</h4>
          <p className="text-sm text-gray-400">support@nexstore.com</p>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 pt-6 text-center text-xs text-gray-500">
        &copy; 2024 NexStore. All rights reserved.
      </div>
    </footer>
  )
}