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
}

export interface Category {
  id: string;
  name: string;
  icon: string;
}

export const categories: Category[] = [
  { id: '1', name: 'Atasan', icon: 'Shirt' },
  { id: '2', name: 'Celana', icon: 'Scissors' },
  { id: '3', name: 'Dress', icon: 'Stars' },
  { id: '4', name: 'Tas', icon: 'ShoppingBag' },
  { id: '5', name: 'Sepatu', icon: 'Footprints' },
  { id: '6', name: 'Aksesoris', icon: 'Watch' },
  { id: '7', name: 'Outerwear', icon: 'CloudRain' },
  { id: '8', name: 'Hijab', icon: 'Smile' },
];

export const products: Product[] = [
  {
    id: '1',
    title: 'Blouse Vintage Floral Korea - Premium Quality',
    price: 85000,
    originalPrice: 150000,
    discount: 43,
    image: 'https://images.unsplash.com/photo-1564257631407-4deb1f99d992?auto=format&fit=crop&q=80&w=800',
    rating: 4.8,
    sold: 124,
    location: 'Jakarta Selatan',
    condition: 'Like New',
    star: true,
  },
  {
    id: '2',
    title: 'Preloved Zara Denim Jacket Oversized',
    price: 250000,
    originalPrice: 899000,
    discount: 72,
    image: 'https://images.unsplash.com/photo-1544642899-f0d6e5f6ed6f?auto=format&fit=crop&q=80&w=800',
    rating: 4.9,
    sold: 12,
    location: 'Bandung',
    condition: 'Good',
    mall: true,
  },
  {
    id: '3',
    title: 'Kemeja Flanel Uniqlo Kotak-Kotak Merah',
    price: 120000,
    image: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&q=80&w=800',
    rating: 4.7,
    sold: 45,
    location: 'Surabaya',
    condition: 'Like New',
  },
  {
    id: '4',
    title: 'Tas Selempang Kulit Sintetis Brown',
    price: 75000,
    image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&q=80&w=800',
    rating: 4.5,
    sold: 890,
    location: 'Jakarta Barat',
    condition: 'New',
    star: true,
  },
  {
    id: '5',
    title: 'Sepatu Sneakers Nike Air Jordan 1 High - Bekas',
    price: 1850000,
    originalPrice: 2500000,
    discount: 26,
    image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&q=80&w=800',
    rating: 4.8,
    sold: 5,
    location: 'Tangerang',
    condition: 'Good',
  },
  {
    id: '6',
    title: 'Sweater Rajut Cream Oversize Korean Style',
    price: 65000,
    image: 'https://images.unsplash.com/photo-1620799140408-ed5341cd2431?auto=format&fit=crop&q=80&w=800',
    rating: 4.6,
    sold: 230,
    location: 'Bandung',
    condition: 'New',
  },
];

export const paymentMethods = [
  { category: 'E-Wallet', methods: ['GoPay', 'OVO', 'DANA', 'LinkAja', 'ShopeePay'] },
  { category: 'Bank Transfer', methods: ['BCA', 'Mandiri', 'BNI', 'BRI', 'BSI'] },
  { category: 'Credit Card', methods: ['Visa', 'Mastercard', 'JCB'] },
  { category: 'PayLater', methods: ['SPayLater', 'Kredivo', 'Akulaku'] },
  { category: 'Minimarket', methods: ['Indomaret', 'Alfamart'] },
  { category: 'COD', methods: ['Bayar di Tempat'] },
];
