import { useStore } from "@/lib/store";
import { categories } from "@/lib/mockData";
import ProductCard from "@/components/product/ProductCard";
import * as Icons from "lucide-react";
import { Button } from "@/components/ui/button";
import { ChevronRight, Zap, Ticket, Truck, MapPin, Phone, Mail, Edit } from "lucide-react";
import { 
  Carousel, 
  CarouselContent, 
  CarouselItem, 
  CarouselNext, 
  CarouselPrevious 
} from "@/components/ui/carousel";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useState } from "react";

export default function Home() {
  const { products, searchQuery, setSearchQuery, user, updateUser } = useStore();
  const [sortBy, setSortBy] = useState<'default' | 'cheapest' | 'bestselling'>('default');
  const [isFooterEditOpen, setIsFooterEditOpen] = useState(false);
  
  // Temp state for footer editing
  const [footerAddress, setFooterAddress] = useState(user.contactInfo?.address || "");
  const [footerPhone, setFooterPhone] = useState(user.contactInfo?.phone || "");
  const [footerEmail, setFooterEmail] = useState(user.contactInfo?.email || "");
  const [footerDesc, setFooterDesc] = useState(user.contactInfo?.description || "");

  const handleFooterSave = () => {
    updateUser({
      contactInfo: {
        address: footerAddress,
        phone: footerPhone,
        email: footerEmail,
        description: footerDesc
      }
    });
    setIsFooterEditOpen(false);
  };

  const filteredProducts = products.filter(p => 
    p.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
    p.category.toLowerCase().includes(searchQuery.toLowerCase())
  ).sort((a, b) => {
    if (sortBy === 'cheapest') {
      return a.price - b.price;
    }
    if (sortBy === 'bestselling') {
      return b.sold - a.sold;
    }
    return 0;
  });

  return (
    <div className="pb-20 md:pb-0 space-y-8 bg-[#fdfbf7]">
      {/* Hero Banner */}
      <section className="container mx-auto px-4 pt-6">
        <div className="rounded-2xl overflow-hidden shadow-xl border border-primary/10">
          <Carousel className="w-full">
            <CarouselContent>
              {[
                { img: "https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=2070&auto=format&fit=crop", title: "Setiap produk preloved di sini punya cerita", subtitle: "Berikan kehidupan kedua pada barang yang layak dipakai kembali Hemat, ramah lingkungan, dan tetap stylish hanya di E PRELOVED J" },
                { img: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?q=80&w=2069&auto=format&fit=crop", title: "Leather Goods & Accessories", subtitle: "Kualitas premium dari masa lalu" },
                { img: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?q=80&w=2083&auto=format&fit=crop", title: "Classic Dresses Era 60s-90s", subtitle: "Elegan dan penuh cerita" }
              ].map((item, index) => (
                <CarouselItem key={index}>
                  <div className="relative aspect-[21/9] md:aspect-[2.5/1] flex items-center justify-center text-white overflow-hidden">
                    <img src={item.img} alt={item.title} className="absolute inset-0 w-full h-full object-cover brightness-[0.6]" />
                    <div className="relative text-center space-y-2 md:space-y-4 z-10 px-4">
                      <h2 className="text-3xl md:text-6xl font-bold font-display tracking-wide drop-shadow-lg">{item.title}</h2>
                      <p className="text-lg md:text-2xl opacity-90 font-light italic drop-shadow-md">{item.subtitle}</p>
                      <Button variant="outline" className="mt-6 rounded-none border-2 border-white text-white hover:bg-white hover:text-black font-bold uppercase tracking-widest px-8 py-6 bg-transparent transition-all">
                        Jelajahi Sekarang
                      </Button>
                    </div>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="left-4 bg-white/20 hover:bg-white/40 border-none text-white" />
            <CarouselNext className="right-4 bg-white/20 hover:bg-white/40 border-none text-white" />
          </Carousel>
        </div>
      </section>

      {/* Categories */}
      <section className="container mx-auto px-4">
        <div className="flex items-center gap-2 mb-4">
           <h2 className="text-xl font-bold font-display text-primary">Kategori Pilihan</h2>
           <div className="h-px bg-primary/20 flex-1"></div>
        </div>
        <div className="grid grid-cols-4 md:grid-cols-8 gap-4">
          {categories.map((cat) => {
            const IconComponent = (Icons as any)[cat.icon] || Icons.HelpCircle;
            return (
              <div 
                key={cat.id} 
                className="flex flex-col items-center gap-3 group cursor-pointer"
                onClick={() => setSearchQuery(cat.name)}
              >
                <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-card shadow-sm border-2 border-transparent group-hover:border-primary group-hover:shadow-md flex items-center justify-center transition-all text-primary relative overflow-hidden">
                  <div className="absolute inset-0 bg-primary/5 group-hover:bg-primary/10 transition-colors"></div>
                  <IconComponent strokeWidth={1.5} className="w-8 h-8 group-hover:scale-110 transition-transform" />
                </div>
                <span className="text-sm text-center font-medium text-muted-foreground group-hover:text-primary transition-colors font-display">
                  {cat.name}
                </span>
              </div>
            );
          })}
        </div>
      </section>

      {/* Product Grid */}
      <section className="container mx-auto px-4 min-h-[400px]">
        <div className="flex items-center justify-between mb-6 sticky top-16 bg-[#fdfbf7]/95 backdrop-blur z-40 py-4 border-b border-primary/10">
          <h2 className="text-2xl font-bold font-display text-primary">
            {searchQuery ? `Hasil Pencarian: "${searchQuery}"` : "Rekomendasi Vintage"}
          </h2>
          <div className="flex gap-2">
            <Button 
              variant={sortBy === 'bestselling' ? "default" : "outline"} 
              size="sm" 
              className={`rounded-full text-xs border-primary/20 ${sortBy === 'bestselling' ? 'bg-primary text-primary-foreground' : 'text-primary hover:bg-primary/5'}`}
              onClick={() => setSortBy(sortBy === 'bestselling' ? 'default' : 'bestselling')}
            >
              Terlaris
            </Button>
            <Button 
              variant={sortBy === 'cheapest' ? "default" : "outline"} 
              size="sm" 
              className={`rounded-full text-xs border-primary/20 ${sortBy === 'cheapest' ? 'bg-primary text-primary-foreground' : 'text-primary hover:bg-primary/5'}`}
              onClick={() => setSortBy(sortBy === 'cheapest' ? 'default' : 'cheapest')}
            >
              Termurah
            </Button>
          </div>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {filteredProducts.length > 0 ? filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          )) : (
            <div className="col-span-full text-center py-20 text-muted-foreground flex flex-col items-center gap-4">
              <Icons.SearchX className="w-12 h-12 text-primary/40" />
              <p>Maaf, tidak ada produk yang cocok dengan pencarian Anda.</p>
              <Button variant="link" onClick={() => setSearchQuery("")} className="text-primary">Lihat Semua Produk</Button>
            </div>
          )}
        </div>

        <div className="mt-12 text-center">
          <Button variant="outline" className="rounded-full px-10 py-6 border-primary text-primary hover:bg-primary hover:text-white uppercase tracking-wider">
            Muat Lebih Banyak
          </Button>
        </div>
      </section>

      {/* Footer Section */}
      <footer className="bg-primary text-primary-foreground mt-12 pt-12 pb-24 md:pb-12 relative group/footer">
        <div className="absolute top-4 right-4">
           <Dialog open={isFooterEditOpen} onOpenChange={setIsFooterEditOpen}>
             <DialogTrigger asChild>
               <Button size="sm" variant="secondary" className="opacity-0 group-hover/footer:opacity-100 transition-opacity">
                 <Edit className="w-4 h-4 mr-2" /> Edit Info Web
               </Button>
             </DialogTrigger>
             <DialogContent>
               <DialogHeader>
                 <DialogTitle>Edit Informasi Website</DialogTitle>
               </DialogHeader>
               <div className="space-y-4 py-4">
                 <div className="space-y-2">
                   <Label>Deskripsi Singkat</Label>
                   <Textarea value={footerDesc} onChange={(e) => setFooterDesc(e.target.value)} />
                 </div>
                 <div className="space-y-2">
                   <Label>Alamat Kantor</Label>
                   <Textarea value={footerAddress} onChange={(e) => setFooterAddress(e.target.value)} />
                 </div>
                 <div className="space-y-2">
                   <Label>Nomor Telepon</Label>
                   <Input value={footerPhone} onChange={(e) => setFooterPhone(e.target.value)} />
                 </div>
                 <div className="space-y-2">
                   <Label>Email</Label>
                   <Input value={footerEmail} onChange={(e) => setFooterEmail(e.target.value)} />
                 </div>
                 <Button onClick={handleFooterSave} className="w-full">Simpan Perubahan</Button>
               </div>
             </DialogContent>
           </Dialog>
        </div>

        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
            <div className="space-y-4">
              <h3 className="text-2xl font-bold font-display">E PRELOVED J</h3>
              <p className="text-primary-foreground/80 leading-relaxed">
                {user.contactInfo?.description}
              </p>
            </div>
            
            <div className="space-y-4">
              <h3 className="text-xl font-bold font-display">Hubungi Kami</h3>
              <div className="space-y-3">
                <a href={`https://maps.google.com/?q=${encodeURIComponent(user.contactInfo?.address || "")}`} target="_blank" rel="noopener noreferrer" className="flex items-start gap-3 hover:text-primary-foreground/70 transition-colors">
                  <MapPin className="w-5 h-5 mt-1 shrink-0" />
                  <p className="text-primary-foreground/80 whitespace-pre-line">
                    {user.contactInfo?.address}
                  </p>
                </a>
                <a href={`tel:${user.contactInfo?.phone}`} className="flex items-center gap-3 hover:text-primary-foreground/70 transition-colors">
                  <Phone className="w-5 h-5 shrink-0" />
                  <p className="text-primary-foreground/80">{user.contactInfo?.phone}</p>
                </a>
                <a href={`mailto:${user.contactInfo?.email}`} className="flex items-center gap-3 hover:text-primary-foreground/70 transition-colors">
                  <Mail className="w-5 h-5 shrink-0" />
                  <p className="text-primary-foreground/80">{user.contactInfo?.email}</p>
                </a>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-xl font-bold font-display">Layanan Pelanggan</h3>
              <ul className="space-y-2 text-primary-foreground/80">
                <li><a href="#" className="hover:underline">Cara Pemesanan</a></li>
                <li><a href="#" className="hover:underline">Metode Pembayaran</a></li>
                <li><a href="#" className="hover:underline">Pengiriman & Pengembalian</a></li>
                <li><a href="#" className="hover:underline">Syarat & Ketentuan</a></li>
                <li><a href="#" className="hover:underline">Kebijakan Privasi</a></li>
              </ul>
            </div>
          </div>
          
          <div className="mt-12 pt-8 border-t border-primary-foreground/20 text-center text-primary-foreground/60 text-sm">
            &copy; 2025 E PRELOVED J. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
