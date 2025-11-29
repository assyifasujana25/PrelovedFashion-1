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
}

interface StoreContextType {
  user: UserProfile;
  updateUser: (updates: Partial<UserProfile>) => void;
  products: Product[];
  addProduct: (product: Omit<Product, 'id' | 'rating' | 'sold'>) => void;
  updateProduct: (id: string, updates: Partial<Product>) => void;
  deleteProduct: (id: string) => void;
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
    coins: 45200
  });

  const [products, setProducts] = useState<Product[]>(initialProducts);

  const updateUser = (updates: Partial<UserProfile>) => {
    setUser(prev => ({ ...prev, ...updates }));
    toast({
      title: "Profil Diperbarui",
      description: "Perubahan profil berhasil disimpan.",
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

  return (
    <StoreContext.Provider value={{ user, updateUser, products, addProduct, updateProduct, deleteProduct }}>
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
