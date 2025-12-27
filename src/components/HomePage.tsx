import React from 'react'
import Image from 'next/image'
import { GAMES } from '@/lib/constants'
import { Game } from '@/lib/types'

interface HomePageProps {
  onSelectGame: (game: Game) => void
}

export default function HomePage({ onSelectGame }: HomePageProps) {
  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Banner Carousel */}
      <div className="relative rounded-lg overflow-hidden shadow-xl mb-12">
        <div className="relative w-full h-[400px]">
          <Image 
            src="https://picsum.photos/seed/hero/1200/400" 
            alt="Hero Banner"
            fill
            className="object-cover"
            priority
          />
        </div>
        <div className="absolute inset-0 bg-black bg-opacity-30 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 drop-shadow-lg uppercase">
              Top Up Your Games
            </h1>
            <p className="text-xl text-white opacity-90">
              Instant Delivery & Secure Payments
            </p>
          </div>
        </div>
      </div>

      <h2 className="text-2xl font-bold mb-6 border-l-4 border-[#f15a24] pl-4">
        Our Products
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {GAMES.map(game => (
          <div 
            key={game.id} 
            onClick={() => onSelectGame(game)}
            className="group cursor-pointer bg-white rounded-xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1"
          >
            <div className="relative aspect-[4/3] overflow-hidden">
              <Image 
                src={game.thumbnail}
                alt={game.title}
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-500"
              />
            </div>
            <div className="p-4 text-center">
              <h3 className="text-lg font-semibold text-gray-800">{game.title}</h3>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}