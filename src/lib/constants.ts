import { Game, Order, OrderStatus } from './types'

export const GAMES: Game[] = [
  {
    id: 'freefire-uid',
    title: 'Free Fire Diamonds [UID]',
    banner: 'https://picsum.photos/seed/ff-banner/1200/400',
    thumbnail: 'https://picsum.photos/seed/ff/400/300',
    categories: ['Diamonds [Available]', 'Level Up Pass'],
    products: [
      { id: '1', name: '115 D - NPR.95', price: 95, category: 'Diamonds [Available]' },
      { id: '2', name: '240 D - NPR.190', price: 190, category: 'Diamonds [Available]' },
      { id: '3', name: '480 D - NPR.380', price: 380, category: 'Diamonds [Available]' },
      { id: '4', name: 'Levelup Pass (1270 Diamond) - NPR.490', price: 490, category: 'Level Up Pass' },
    ]
  },
  {
    id: 'netflix-uhd',
    title: 'Netflix-Ultra HD',
    banner: 'https://picsum.photos/seed/netflix-banner/1200/400',
    thumbnail: 'https://picsum.photos/seed/netflix/400/300',
    categories: ['1 Month', '3 Months'],
    products: [
      { id: '5', name: 'Profile Shared - NPR.350', price: 350, category: '1 Month' },
    ]
  },
  {
    id: 'cod-cp',
    title: 'COD CP',
    banner: 'https://picsum.photos/seed/cod-banner/1200/400',
    thumbnail: 'https://picsum.photos/seed/cod/400/300',
    categories: ['CP Packages'],
    products: [
      { id: '6', name: '80 CP - NPR.120', price: 120, category: 'CP Packages' },
    ]
  },
  {
    id: 'pubg-uc',
    title: 'PUBG Mobile UC',
    banner: 'https://picsum.photos/seed/pubg-banner/1200/400',
    thumbnail: 'https://picsum.photos/seed/pubg/400/300',
    categories: ['UC Global'],
    products: [
      { id: '7', name: '60 UC - NPR.100', price: 100, category: 'UC Global' },
    ]
  }
]

export const MOCK_ORDERS: Order[] = [
  {
    id: '31543',
    date: 'Dec 23, 07:44 PM',
    productName: 'Monthly Membership × 1',
    quantity: 1,
    paymentAmount: 850.0,
    paymentMethod: 'Khalti',
    status: OrderStatus.APPROVED,
    deliveryStatus: 'Failed (Contact Us)',
    playerId: '2753683485'
  },
  {
    id: '32314',
    date: 'Dec 31, 07:55 PM',
    productName: '520 D - Less is more × 1',
    quantity: 1,
    paymentAmount: 210.0,
    paymentMethod: 'Mobile Banking',
    status: OrderStatus.APPROVED,
    deliveryStatus: 'Completed',
    playerId: '3495855625'
  }
]