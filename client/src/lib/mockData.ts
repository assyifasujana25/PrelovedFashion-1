import vintageFashion from '@assets/stock_images/vintage_fashion_aest_b677b2a3.jpg';
import vintageBag from '@assets/stock_images/vintage_leather_bag__b450725a.jpg';
import vintageDress from '@assets/stock_images/vintage_classic_dres_e091675e.jpg';

export interface Product {
  id: string;
  title: string;
  price: number;
  originalPrice?: number;
  discount?: number;
  image: string;
  rating: number;
  sold: number;
  location: string;
  condition: 'New' | 'Like New' | 'Good' | 'Fair';
  mall?: boolean;
  star?: boolean;
  category: string;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
}

export const categories: Category[] = [
  { id: '1', name: 'Gaun Vintage', icon: 'Flower' },
  { id: '2', name: 'Tas Kulit', icon: 'ShoppingBag' },
  { id: '3', name: 'Aksesoris', icon: 'Watch' },
  { id: '4', name: 'Sepatu Retro', icon: 'Footprints' },
  { id: '5', name: 'Blouse', icon: 'Shirt' },
  { id: '6', name: 'Rok', icon: 'Scissors' },
  { id: '7', name: 'Jaket', icon: 'CloudRain' },
  { id: '8', name: 'Topi', icon: 'Smile' },
];

export const products: Product[] = [
  {
    id: '1',
    title: 'Classic Floral Vintage Dress 1960s Style',
    price: 285000,
    originalPrice: 450000,
    discount: 35,
    image: vintageDress,
    rating: 4.9,
    sold: 84,
    location: 'Jakarta Selatan',
    condition: 'Like New',
    star: true,
    category: 'Gaun Vintage'
  },
  {
    id: '2',
    title: 'Tas Kulit Asli Coklat Tua Vintage',
    price: 550000,
    originalPrice: 1200000,
    discount: 54,
    image: vintageBag,
    rating: 4.8,
    sold: 42,
    location: 'Bandung',
    condition: 'Good',
    mall: true,
    category: 'Tas Kulit'
  },
  {
    id: '3',
    title: 'Blouse Sifon Motif Bunga Retro',
    price: 120000,
    image: 'https://images.unsplash.com/photo-1564257631407-4deb1f99d992?auto=format&fit=crop&q=80&w=800',
    rating: 4.7,
    sold: 156,
    location: 'Surabaya',
    condition: 'Like New',
    category: 'Blouse'
  },
  {
    id: '4',
    title: 'Sepatu Oxford Wanita Kulit Coklat',
    price: 375000,
    image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&q=80&w=800',
    rating: 4.6,
    sold: 23,
    location: 'Jakarta Barat',
    condition: 'New',
    star: true,
    category: 'Sepatu Retro'
  },
  {
    id: '5',
    title: 'Jaket Denim Oversized 90s',
    price: 185000,
    originalPrice: 350000,
    discount: 47,
    image: 'https://images.unsplash.com/photo-1544642899-f0d6e5f6ed6f?auto=format&fit=crop&q=80&w=800',
    rating: 4.5,
    sold: 89,
    location: 'Yogyakarta',
    condition: 'Good',
    category: 'Jaket'
  },
  {
    id: '6',
    title: 'Topi Baret Wool Vintage French Style',
    price: 85000,
    image: 'https://images.unsplash.com/photo-1576871337622-98d48d1cf531?auto=format&fit=crop&q=80&w=800',
    rating: 4.8,
    sold: 312,
    location: 'Malang',
    condition: 'New',
    category: 'Topi'
  },
  {
    id: '7',
    title: 'Rok Plisket Panjang Coklat Susu',
    price: 145000,
    image: vintageFashion,
    rating: 4.7,
    sold: 67,
    location: 'Semarang',
    condition: 'New',
    category: 'Rok'
  },
  {
    id: '8',
    title: 'Kalung Mutiara Layer Vintage',
    price: 65000,
    image: 'https://images.unsplash.com/photo-1599643478518-17488fbbcd75?auto=format&fit=crop&q=80&w=800',
    rating: 4.9,
    sold: 450,
    location: 'Jakarta Pusat',
    condition: 'New',
    category: 'Aksesoris'
  }
];

export const paymentMethods = [
  { category: 'E-Wallet', methods: ['GoPay', 'OVO', 'DANA', 'LinkAja', 'ShopeePay'] },
  { category: 'Bank Transfer', methods: ['BCA', 'Mandiri', 'BNI', 'BRI', 'BSI'] },
  { category: 'Credit Card', methods: ['Visa', 'Mastercard', 'JCB'] },
  { category: 'PayLater', methods: ['SPayLater', 'Kredivo', 'Akulaku'] },
  { category: 'Minimarket', methods: ['Indomaret', 'Alfamart'] },
  { category: 'COD', methods: ['Bayar di Tempat'] },
];
