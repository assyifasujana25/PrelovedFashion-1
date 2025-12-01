import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Product, products as initialProducts } from './mockData';
import { useToast } from "@/hooks/use-toast";

interface UserProfile {
  name: string;
  avatar: string;
  username: string;
  memberLevel: string;
  walletBalance: number;
  coins: number;
  address: string;
  contactInfo: {
    address: string;
    phone: string;
    email: string;
    description: string;
  };
  favorites: Product[];
  lastViewed: Product[];
}

interface Notification {
  id: string;
  title: string;
  message: string;
  date: string;
  read: boolean;
  type: 'order' | 'promo' | 'system';
}

interface CartItem extends Product {
  quantity: number;
  selectedSize: string;
}

interface Order {
  id: string;
  items: CartItem[];
  total: number;
  status: 'Belum Bayar' | 'Dikemas' | 'Dikirim' | 'Selesai';
  date: string;
  paymentMethod: string;
  courier: string;
}

interface StoreContextType {
  user: UserProfile;
  updateUser: (updates: Partial<UserProfile>) => void;
  products: Product[];
  addProduct: (product: Omit<Product, 'id' | 'rating' | 'sold'>) => void;
  updateProduct: (id: string, updates: Partial<Product>) => void;
  deleteProduct: (id: string) => void;
  cart: CartItem[];
  addToCart: (product: Product, size: string, quantity: number) => void;
  removeFromCart: (id: string) => void;
  updateCartQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  orders: Order[];
  createOrder: (paymentMethod: string, courier: string) => void;
  confirmOrder: (orderId: string) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  toggleFavorite: (product: Product) => void;
  addToLastViewed: (product: Product) => void;
  notifications: Notification[];
  markNotificationRead: (id: string) => void;
  addNotification: (title: string, message: string, type: 'order' | 'promo' | 'system') => void;
  logout: () => void;
  language: 'id' | 'en';
  setLanguage: (lang: 'id' | 'en') => void;
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

export function StoreProvider({ children }: { children: ReactNode }) {
  const { toast } = useToast();
  
  const defaultUser = {
    name: "Bella Fashionista",
    avatar: "https://github.com/shadcn.png",
    username: "@bellastyle",
    memberLevel: "Platinum Member",
    walletBalance: 1250000,
    coins: 45200,
    address: "Jl. Kenangan Indah No. 24, Jakarta Selatan, DKI Jakarta 12430",
    contactInfo: {
      address: "Jl. Kenangan Vintage No. 88, Jakarta Selatan, 12430, Indonesia",
      phone: "+62 812 3456 7890",
      email: "hello@eprelovedj.com",
      description: "Destinasi utama untuk fashion vintage dan preloved berkualitas. Kami mengkurasi koleksi terbaik dari berbagai era untuk gaya yang tak lekang oleh waktu."
    },
    favorites: [],
    lastViewed: []
  };

  // Initialize user from localStorage if available
  const [user, setUser] = useState<UserProfile>(() => {
    const savedUser = localStorage.getItem('user_profile');
    return savedUser ? JSON.parse(savedUser) : defaultUser;
  });

  // Save user to localStorage whenever it changes
  React.useEffect(() => {
    localStorage.setItem('user_profile', JSON.stringify(user));
  }, [user]);

  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [language, setLanguage] = useState<'id' | 'en'>('id'); // Language state

  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: '1',
      title: 'Selamat Datang!',
      message: 'Selamat datang di E PRELOVED J. Temukan gaya vintagemu di sini.',
      date: new Date().toISOString(),
      read: false,
      type: 'system'
    }
  ]);
  const [searchQuery, setSearchQuery] = useState("");

  const logout = () => {
    localStorage.removeItem('user_profile');
    // Reset to default user but maybe empty or guest? 
    // For now, let's just reload the page to reset state or set to null if we handled null users.
    // But the type is UserProfile, not UserProfile | null. 
    // So let's just reset to a "Guest" state or the default user.
    // The request says "log out automatically", usually means redirect to login or clear session.
    // Since we are mocking, let's redirect to auth page.
    window.location.href = '/auth';
  };

  const updateUser = (updates: Partial<UserProfile>) => {
    setUser(prev => {
      // Handle nested updates for contactInfo if needed, simpler for now to just spread top level
      if (updates.contactInfo) {
         return { ...prev, ...updates, contactInfo: { ...prev.contactInfo, ...updates.contactInfo } };
      }
      return { ...prev, ...updates };
    });
    toast({
      title: "Profil Diperbarui",
      description: "Perubahan profil berhasil disimpan.",
    });
  };

  const addNotification = (title: string, message: string, type: 'order' | 'promo' | 'system') => {
    const newNotif: Notification = {
      id: Math.random().toString(36).substr(2, 9),
      title,
      message,
      date: new Date().toISOString(),
      read: false,
      type
    };
    setNotifications(prev => [newNotif, ...prev]);
  };

  const markNotificationRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const toggleFavorite = (product: Product) => {
    setUser(prev => {
      const isFav = prev.favorites.some(p => p.id === product.id);
      const newFavorites = isFav 
        ? prev.favorites.filter(p => p.id !== product.id)
        : [...prev.favorites, product];
      
      if (!isFav) {
        toast({
          title: "Ditambahkan ke Favorit",
          description: `${product.title} telah ditambahkan ke wishlist.`,
        });
        addNotification("Favorit Baru", `Kamu menyukai ${product.title}`, 'system');
      }
      
      return { ...prev, favorites: newFavorites };
    });
  };

  const addToLastViewed = (product: Product) => {
    setUser(prev => {
      const filtered = prev.lastViewed.filter(p => p.id !== product.id);
      return { ...prev, lastViewed: [product, ...filtered].slice(0, 10) };
    });
  };

  const addProduct = (newProduct: Omit<Product, 'id' | 'rating' | 'sold'>) => {
    const product: Product = {
      ...newProduct,
      id: Math.random().toString(36).substr(2, 9),
      rating: 0,
      sold: 0,
    };
    setProducts(prev => [product, ...prev]);
    toast({
      title: "Produk Ditambahkan",
      description: `${product.title} berhasil ditambahkan ke toko.`,
    });
  };

  const updateProduct = (id: string, updates: Partial<Product>) => {
    setProducts(prev => prev.map(p => p.id === id ? { ...p, ...updates } : p));
    toast({
      title: "Produk Diperbarui",
      description: "Perubahan produk berhasil disimpan.",
    });
  };

  const deleteProduct = (id: string) => {
    setProducts(prev => prev.filter(p => p.id !== id));
    toast({
      title: "Produk Dihapus",
      description: "Produk berhasil dihapus dari toko.",
      variant: "destructive"
    });
  };

  const addToCart = (product: Product, size: string, quantity: number) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id && item.selectedSize === size);
      if (existing) {
        return prev.map(item => 
          item.id === product.id && item.selectedSize === size
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { ...product, selectedSize: size, quantity }];
    });
    toast({
      title: "Masuk Keranjang",
      description: "Produk berhasil ditambahkan ke keranjang.",
    });
  };

  const removeFromCart = (id: string) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const updateCartQuantity = (id: string, quantity: number) => {
    if (quantity < 1) return;
    setCart(prev => prev.map(item => item.id === id ? { ...item, quantity } : item));
  };

  const clearCart = () => setCart([]);

  const createOrder = (paymentMethod: string, courier: string) => {
    const newOrder: Order = {
      id: `ORD-${Math.random().toString(36).substr(2, 9).toUpperCase()}`,
      items: [...cart],
      total: cart.reduce((acc, item) => acc + (item.price * item.quantity), 0),
      status: 'Dikirim', // Changed to 'Dikirim' so user can test 'Confirm Order' immediately
      date: new Date().toISOString(),
      paymentMethod,
      courier
    };
    
    setOrders(prev => [newOrder, ...prev]);
    clearCart();
    
    // Deduct balance if using wallet
    if (paymentMethod === 'Saldo Saya') {
      if (user.walletBalance >= newOrder.total) {
        setUser(prev => ({ ...prev, walletBalance: prev.walletBalance - newOrder.total }));
      } else {
        toast({
          title: "Saldo Tidak Cukup",
          description: "Silakan top up saldo atau pilih metode lain.",
          variant: "destructive"
        });
        return;
      }
    }

    addNotification("Pesanan Berhasil", `Pesanan ${newOrder.id} berhasil dibuat dan sedang diproses.`, 'order');

    toast({
      title: "Pembayaran Berhasil!",
      description: `Pesanan ${newOrder.id} sedang diproses.`,
    });
  };

  const confirmOrder = (orderId: string) => {
    setOrders(prev => prev.map(o => o.id === orderId ? { ...o, status: 'Selesai' } : o));
    addNotification("Pesanan Selesai", `Pesanan ${orderId} telah diterima. Terima kasih telah berbelanja!`, 'order');
    toast({
      title: "Pesanan Selesai",
      description: "Terima kasih telah mengkonfirmasi penerimaan barang.",
    });
  };

  return (
    <StoreContext.Provider value={{ 
      user, updateUser, 
      products, addProduct, updateProduct, deleteProduct,
      cart, addToCart, removeFromCart, updateCartQuantity, clearCart,
      orders, createOrder, confirmOrder,
      searchQuery, setSearchQuery,
      toggleFavorite, addToLastViewed,
      notifications, markNotificationRead, addNotification,
      logout, language, setLanguage
    }}>
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const context = useContext(StoreContext);
  if (context === undefined) {
    throw new Error('useStore must be used within a StoreProvider');
  }
  return context;
}
