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
  favorites: Product[];
  lastViewed: Product[];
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
  createOrder: (paymentMethod: string) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  toggleFavorite: (product: Product) => void;
  addToLastViewed: (product: Product) => void;
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

export function StoreProvider({ children }: { children: ReactNode }) {
  const { toast } = useToast();
  
  const [user, setUser] = useState<UserProfile>({
    name: "Bella Fashionista",
    avatar: "https://github.com/shadcn.png",
    username: "@bellastyle",
    memberLevel: "Platinum Member",
    walletBalance: 1250000,
    coins: 45200,
    address: "Jl. Kenangan Indah No. 24, Jakarta Selatan, DKI Jakarta 12430",
    favorites: [],
    lastViewed: []
  });

  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [searchQuery, setSearchQuery] = useState("");

  const updateUser = (updates: Partial<UserProfile>) => {
    setUser(prev => ({ ...prev, ...updates }));
    toast({
      title: "Profil Diperbarui",
      description: "Perubahan profil berhasil disimpan.",
    });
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

  const createOrder = (paymentMethod: string) => {
    const newOrder: Order = {
      id: `ORD-${Math.random().toString(36).substr(2, 9).toUpperCase()}`,
      items: [...cart],
      total: cart.reduce((acc, item) => acc + (item.price * item.quantity), 0),
      status: 'Dikemas',
      date: new Date().toISOString(),
      paymentMethod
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

    toast({
      title: "Pembayaran Berhasil!",
      description: `Pesanan ${newOrder.id} sedang diproses.`,
    });
  };

  return (
    <StoreContext.Provider value={{ 
      user, updateUser, 
      products, addProduct, updateProduct, deleteProduct,
      cart, addToCart, removeFromCart, updateCartQuantity, clearCart,
      orders, createOrder,
      searchQuery, setSearchQuery,
      toggleFavorite, addToLastViewed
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
