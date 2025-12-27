import React from 'react'
import Image from 'next/image'
import { User } from '@/lib/types'

interface LoginPageProps {
  onLogin: (user: User) => void
}

export default function LoginPage({ onLogin }: LoginPageProps) {
  return (
    <div className="min-h-[80vh] flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full bg-white p-10 rounded-2xl shadow-2xl border border-gray-100">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-extrabold text-gray-900">NexStore Login</h2>
          <p className="mt-2 text-sm text-gray-600">Access your dashboard</p>
        </div>
        <div className="space-y-6">
          <button 
            onClick={() => onLogin({ id: '1', name: 'vuwon143', email: 'user@example.com', avatar: 'https://picsum.photos/seed/user/100/100' })}
            className="w-full flex items-center justify-center py-3 px-4 border border-gray-300 rounded-lg shadow-sm text-sm font-bold text-gray-700 bg-white hover:bg-gray-50 transition-all gap-3"
          >
            <Image 
              src="https://www.google.com/favicon.ico" 
              alt="Google"
              width={20}
              height={20}
            />
            Login with Google
          </button>
        </div>
      </div>
    </div>
  )
}