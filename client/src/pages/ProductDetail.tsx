import { useRoute, useLocation, Link } from "wouter";
import { useStore } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { 
  Star, 
  MapPin, 
  Heart, 
  MessageCircle, 
  ShoppingCart, 
  Truck, 
  ShieldCheck, 
  Store 
} from "lucide-react";
import { useState } from "react";

export default function ProductDetail() {
  const [match, params] = useRoute("/product/:id");
  const { products, addToCart } = useStore();
  const product = products.find(p => p.id === params?.id);
  const [selectedSize, setSelectedSize] = useState("M");
  const [quantity, setQuantity] = useState(1);
  const [location, setLocation] = useLocation();

  if (!product) return <div className="pt-20 text-center">Produk tidak ditemukan</div>;

  const handleBuyNow = () => {
    addToCart(product, selectedSize, quantity);
    setLocation('/checkout');
  };

  return (
    <div className="container mx-auto px-0 md:px-4 pt-0 md:pt-4 pb-24">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        
        {/* Product Images */}
        <div className="md:col-span-5 space-y-4">
          <div className="aspect-square md:rounded-2xl overflow-hidden bg-secondary/20 relative">
            <img 
              src={product.image} 
              alt={product.title} 
              className="w-full h-full object-cover"
            />
            {product.discount && (
               <Badge className="absolute top-4 right-4 bg-destructive text-lg px-3 py-1">
                 {product.discount}% OFF
               </Badge>
            )}
          </div>
          <div className="hidden md:grid grid-cols-5 gap-2">
            {[1,2,3,4,5].map((i) => (
              <div key={i} className="aspect-square rounded-lg overflow-hidden border-2 border-transparent hover:border-primary cursor-pointer">
                <img src={product.image} className="w-full h-full object-cover opacity-70 hover:opacity-100" />
              </div>
            ))}
          </div>
        </div>

        {/* Product Info */}
        <div className="md:col-span-7 p-4 md:p-0 space-y-6">
          {/* Title & Price */}
          <div className="space-y-2">
            <div className="flex items-start justify-between gap-4">
              <h1 className="text-xl md:text-2xl font-medium leading-tight line-clamp-2">
                {product.title}
              </h1>
              <Button variant="ghost" size="icon" className="shrink-0">
                <Heart className="w-6 h-6" />
              </Button>
            </div>

            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-bold text-primary">
                Rp{product.price.toLocaleString('id-ID')}
              </span>
              {product.originalPrice && (
                <span className="text-muted-foreground line-through text-sm">
                  Rp{product.originalPrice.toLocaleString('id-ID')}
                </span>
              )}
            </div>

            <div className="flex items-center gap-4 text-sm">
              <div className="flex items-center gap-1 text-yellow-500">
                <Star className="w-4 h-4 fill-current" />
                <span className="font-medium text-foreground underline">{product.rating}</span>
              </div>
              <Separator orientation="vertical" className="h-4" />
              <span className="text-muted-foreground">{product.sold} Terjual</span>
              <Separator orientation="vertical" className="h-4" />
              <span className="text-muted-foreground">Kondisi: <span className="text-primary font-medium">{product.condition}</span></span>
            </div>
          </div>

          <Separator />

          {/* Variations */}
          <div className="space-y-4">
            <div className="space-y-2">
              <span className="text-sm font-medium">Ukuran</span>
              <div className="flex flex-wrap gap-2">
                {['S', 'M', 'L', 'XL'].map(size => (
                  <Button 
                    key={size}
                    variant={selectedSize === size ? "default" : "outline"}
                    onClick={() => setSelectedSize(size)}
                    className="w-12 h-10"
                  >
                    {size}
                  </Button>
                ))}
              </div>
            </div>
            
            <div className="space-y-2">
              <span className="text-sm font-medium">Jumlah</span>
              <div className="flex items-center gap-3">
                <Button 
                  variant="outline" 
                  size="icon" 
                  className="h-8 w-8"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                >
                  -
                </Button>
                <span className="w-8 text-center">{quantity}</span>
                <Button 
                  variant="outline" 
                  size="icon" 
                  className="h-8 w-8"
                  onClick={() => setQuantity(quantity + 1)}
                >
                  +
                </Button>
                <span className="text-xs text-muted-foreground ml-2">Stok: 45</span>
              </div>
            </div>
          </div>

          {/* Shipping & Protection */}
          <div className="space-y-3 bg-secondary/30 p-4 rounded-xl">
             <div className="flex items-start gap-3">
                <Truck className="w-5 h-5 text-primary mt-0.5" />
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <span className="font-medium text-sm">Pengiriman Gratis</span>
                    <span className="text-xs text-primary cursor-pointer">Lihat lainnya</span>
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">Gratis ongkir s/d Rp20.000 dengan min. belanja Rp30.000</p>
                </div>
             </div>
             <Separator />
             <div className="flex items-start gap-3">
                <ShieldCheck className="w-5 h-5 text-primary mt-0.5" />
                <div className="flex-1">
                  <span className="font-medium text-sm">Garansi Shopee</span>
                  <p className="text-xs text-muted-foreground mt-1">Dapatkan barang pesananmu atau uang kembali.</p>
                </div>
             </div>
          </div>

          {/* Seller Info */}
          <div className="flex items-center gap-4 p-4 border rounded-xl">
            <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center overflow-hidden">
               <img src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=100&auto=format&fit=crop" className="w-full h-full object-cover" />
            </div>
            <div className="flex-1">
              <h3 className="font-bold text-sm">Vintage Vault Official</h3>
              <div className="text-xs text-muted-foreground flex items-center gap-2">
                <span className="text-green-600 font-medium">Online</span>
                <span>•</span>
                <span>Jakarta Selatan</span>
              </div>
            </div>
            <Link href="/store/1">
              <Button variant="outline" size="sm" className="rounded-full border-primary text-primary hover:bg-primary/10">
                <Store className="w-4 h-4 mr-2" />
                Kunjungi Toko
              </Button>
            </Link>
            <Link href="/chat">
              <Button variant="secondary" size="icon" className="rounded-full bg-secondary/50">
                <MessageCircle className="w-4 h-4 text-primary" />
              </Button>
            </Link>
          </div>

          {/* Description */}
          <div className="space-y-2">
             <h3 className="font-bold text-sm">Deskripsi Produk</h3>
             <p className="text-sm text-muted-foreground leading-relaxed">
               Baju preloved kondisi 95% like new. Tidak ada noda, tidak ada sobek. Pemakaian pribadi jarang dipakai. Bahan katun adem, cocok untuk daily wear. 
               <br/><br/>
               LD: 100cm<br/>
               PB: 65cm<br/>
               Brand: Uniqlo (Tag lengkap)
             </p>
          </div>
        </div>
      </div>

      {/* Sticky Bottom Action Bar for Mobile */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-background border-t p-3 flex items-center gap-3 z-50 pb-safe">
        <Link href="/chat">
          <Button variant="outline" size="icon" className="shrink-0 border-primary text-primary">
            <MessageCircle className="w-5 h-5" />
          </Button>
        </Link>
        <Button variant="outline" size="icon" className="shrink-0 border-primary text-primary" onClick={() => addToCart(product, selectedSize, quantity)}>
          <ShoppingCart className="w-5 h-5" />
        </Button>
        <Button className="flex-1 bg-primary font-bold" onClick={handleBuyNow}>
          Beli Sekarang
        </Button>
      </div>

      {/* Desktop Action Buttons (inserted into the main column on desktop) */}
       <div className="hidden md:flex items-center gap-4 mt-8">
          <Button 
            variant="outline" 
            size="lg" 
            className="flex-1 border-primary text-primary hover:bg-primary/10"
            onClick={() => addToCart(product, selectedSize, quantity)}
          >
            <ShoppingCart className="w-5 h-5 mr-2" /> Masukkan Keranjang
          </Button>
          <Button size="lg" className="flex-1 font-bold shadow-lg shadow-primary/20" onClick={handleBuyNow}>
            Beli Sekarang
          </Button>
       </div>
    </div>
  );
}
