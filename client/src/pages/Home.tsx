import { useStore } from "@/lib/store";
import { categories } from "@/lib/mockData";
import ProductCard from "@/components/product/ProductCard";
import * as Icons from "lucide-react";
import { Button } from "@/components/ui/button";
import { ChevronRight, Zap, Ticket, Truck } from "lucide-react";
import { 
  Carousel, 
  CarouselContent, 
  CarouselItem, 
  CarouselNext, 
  CarouselPrevious 
} from "@/components/ui/carousel";

export default function Home() {
  const { products } = useStore();

  return (
    <div className="pb-20 md:pb-8 space-y-6">
      {/* Hero Banner */}
      <section className="container mx-auto px-4 pt-6">
        <div className="rounded-2xl overflow-hidden shadow-lg">
          <Carousel className="w-full">
            <CarouselContent>
              {[1, 2, 3].map((_, index) => (
                <CarouselItem key={index}>
                  <div className="relative aspect-[21/9] md:aspect-[3/1] bg-gradient-to-r from-primary to-purple-600 flex items-center justify-center text-white p-8">
                    <div className="text-center space-y-2 md:space-y-4 z-10">
                      <h2 className="text-2xl md:text-5xl font-bold font-display">Flash Sale 9.9</h2>
                      <p className="text-sm md:text-xl opacity-90">Diskon hingga 90% untuk Brand Pilihan</p>
                      <Button variant="secondary" className="mt-4 rounded-full font-bold">
                        Belanja Sekarang
                      </Button>
                    </div>
                    {/* Decorative circles */}
                    <div className="absolute top-0 left-0 w-64 h-64 bg-white/10 rounded-full -translate-x-1/2 -translate-y-1/2 blur-3xl"></div>
                    <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-900/20 rounded-full translate-x-1/3 translate-y-1/3 blur-3xl"></div>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="left-4" />
            <CarouselNext className="right-4" />
          </Carousel>
        </div>
      </section>

      {/* Main Features / Menus */}
      <section className="container mx-auto px-4">
        <div className="grid grid-cols-4 md:grid-cols-8 gap-4">
          {categories.map((cat) => {
            // Dynamically get icon component
            const IconComponent = (Icons as any)[cat.icon] || Icons.HelpCircle;
            return (
              <div key={cat.id} className="flex flex-col items-center gap-2 group cursor-pointer">
                <div className="w-12 h-12 md:w-14 md:h-14 rounded-2xl bg-white shadow-sm border group-hover:border-primary/50 group-hover:shadow-md flex items-center justify-center transition-all text-primary">
                  <IconComponent strokeWidth={1.5} className="w-6 h-6" />
                </div>
                <span className="text-xs text-center font-medium text-muted-foreground group-hover:text-foreground transition-colors">
                  {cat.name}
                </span>
              </div>
            );
          })}
        </div>
      </section>

      {/* Flash Sale Section */}
      <section className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Zap className="w-6 h-6 text-yellow-500 fill-yellow-500 animate-pulse" />
            <h2 className="text-xl font-bold font-display text-red-500">FLASH SALE</h2>
            <div className="hidden md:flex items-center gap-1 ml-4">
              <span className="bg-black text-white text-xs font-bold px-1 rounded">02</span>
              <span>:</span>
              <span className="bg-black text-white text-xs font-bold px-1 rounded">15</span>
              <span>:</span>
              <span className="bg-black text-white text-xs font-bold px-1 rounded">48</span>
            </div>
          </div>
          <Button variant="link" className="text-muted-foreground hover:text-primary">
            Lihat Semua <ChevronRight className="w-4 h-4 ml-1" />
          </Button>
        </div>
        
        <div className="bg-white p-4 rounded-xl border shadow-sm">
          <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
            {products.slice(0, 6).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Vouchers & Promo */}
      <section className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-blue-50 p-4 rounded-xl border border-blue-100 flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
              <Truck className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-blue-900">Gratis Ongkir</h3>
              <p className="text-xs text-blue-700">Min. belanja Rp0</p>
            </div>
          </div>
          <div className="bg-green-50 p-4 rounded-xl border border-green-100 flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center text-green-600">
              <Ticket className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-green-900">Voucher Diskon</h3>
              <p className="text-xs text-green-700">Diskon 50% s/d 10RB</p>
            </div>
          </div>
          <div className="bg-purple-50 p-4 rounded-xl border border-purple-100 flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center text-purple-600">
              <Icons.Coins className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-purple-900">Cashback Koin</h3>
              <p className="text-xs text-purple-700">Dapatkan 1000 Koin</p>
            </div>
          </div>
        </div>
      </section>

      {/* Product Grid */}
      <section className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-4 sticky top-16 bg-background/95 backdrop-blur z-40 py-4 border-b">
          <h2 className="text-lg font-bold font-display">Rekomendasi Untukmu</h2>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" className="rounded-full text-xs h-8">Terlaris</Button>
            <Button variant="outline" size="sm" className="rounded-full text-xs h-8">Termurah</Button>
          </div>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3 md:gap-4">
          {/* Display products from store */}
          {products.length > 0 ? products.map((product) => (
            <ProductCard key={product.id} product={product} />
          )) : (
            <div className="col-span-full text-center py-10 text-muted-foreground">Tidak ada produk</div>
          )}
        </div>

        <div className="mt-8 text-center">
          <Button variant="outline" className="rounded-full px-8">Muat Lebih Banyak</Button>
        </div>
      </section>
    </div>
  );
}
