import { useStore } from "@/lib/store";
import { products } from "@/lib/mockData";
import { Link, useRoute } from "wouter";
import { Button } from "@/components/ui/button";
import { 
  MapPin, 
  Star, 
  MessageCircle, 
  Store, 
  Plus, 
  Check 
} from "lucide-react";
import ProductCard from "@/components/product/ProductCard";
import { useState } from "react";

export default function StoreProfile() {
  const [, params] = useRoute("/store/:id");
  const storeId = params?.id || "1";
  const { products: allProducts } = useStore();
  const [isFollowing, setIsFollowing] = useState(false);

  // Mock store data
  const store = {
    name: "Vintage Vault Official",
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=100&auto=format&fit=crop",
    location: "Jakarta Selatan",
    rating: 4.8,
    followers: 1240,
    joined: "2 Tahun Lalu",
    description: "Menjual berbagai macam pakaian vintage original dan berkualitas. Semua barang sudah di laundry dan siap pakai."
  };

  const storeProducts = allProducts.slice(0, 8); // Just show some products

  return (
    <div className="container mx-auto px-4 py-6 pb-24 md:pb-8 space-y-8">
      {/* Store Header */}
      <div className="bg-card rounded-xl p-6 border shadow-sm">
        <div className="flex flex-col md:flex-row gap-6 items-center md:items-start">
          <div className="w-24 h-24 rounded-full overflow-hidden border-2 border-primary/20 shrink-0">
            <img src={store.image} alt={store.name} className="w-full h-full object-cover" />
          </div>
          
          <div className="flex-1 text-center md:text-left space-y-2">
            <h1 className="text-2xl font-bold font-display">{store.name}</h1>
            <div className="flex items-center justify-center md:justify-start gap-4 text-sm text-muted-foreground flex-wrap">
              <div className="flex items-center gap-1">
                <MapPin className="w-4 h-4" />
                {store.location}
              </div>
              <div className="flex items-center gap-1 text-yellow-500">
                <Star className="w-4 h-4 fill-current" />
                {store.rating} Rating Toko
              </div>
              <div>{store.followers} Pengikut</div>
              <div>Bergabung {store.joined}</div>
            </div>
            <p className="text-sm max-w-2xl mx-auto md:mx-0">{store.description}</p>
          </div>

          <div className="flex gap-2">
            <Button 
              variant={isFollowing ? "outline" : "default"}
              className={isFollowing ? "border-primary text-primary" : ""}
              onClick={() => setIsFollowing(!isFollowing)}
            >
              {isFollowing ? <Check className="w-4 h-4 mr-2" /> : <Plus className="w-4 h-4 mr-2" />}
              {isFollowing ? "Mengikuti" : "Ikuti Toko"}
            </Button>
            <Link href="/chat">
              <Button variant="secondary">
                <MessageCircle className="w-4 h-4 mr-2" />
                Chat Penjual
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* Store Statistics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-secondary/10 p-4 rounded-lg text-center">
          <div className="text-2xl font-bold text-primary">98%</div>
          <div className="text-xs text-muted-foreground">Chat Dibalas</div>
        </div>
        <div className="bg-secondary/10 p-4 rounded-lg text-center">
          <div className="text-2xl font-bold text-primary">&lt; 1 Jam</div>
          <div className="text-xs text-muted-foreground">Waktu Balas</div>
        </div>
        <div className="bg-secondary/10 p-4 rounded-lg text-center">
          <div className="text-2xl font-bold text-primary">245</div>
          <div className="text-xs text-muted-foreground">Produk</div>
        </div>
        <div className="bg-secondary/10 p-4 rounded-lg text-center">
          <div className="text-2xl font-bold text-primary">4.9</div>
          <div className="text-xs text-muted-foreground">Rating Produk</div>
        </div>
      </div>

      {/* Products */}
      <div className="space-y-4">
        <h2 className="text-xl font-bold font-display">Semua Produk</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {storeProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
}