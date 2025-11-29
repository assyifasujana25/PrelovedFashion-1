import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Separator } from "@/components/ui/separator";
import { useStore } from "@/lib/store";
import { Trash2, Ticket } from "lucide-react";
import { Link, useLocation } from "wouter";

export default function Cart() {
  const { cart, removeFromCart, updateCartQuantity } = useStore();
  const [location, setLocation] = useLocation();
  
  const total = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);

  return (
    <div className="container mx-auto px-4 pb-24 md:pb-8 pt-4 space-y-6">
      <h1 className="text-2xl font-bold font-display">Keranjang Belanja</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Cart List */}
        <div className="lg:col-span-2 space-y-4">
          {/* Header */}
          <div className="flex items-center gap-4 p-4 bg-card rounded-xl border shadow-sm">
            <Checkbox checked={cart.length > 0} />
            <span className="font-medium">Pilih Semua</span>
          </div>

          {/* Items */}
          {cart.length > 0 ? cart.map((item) => (
            <div key={`${item.id}-${item.selectedSize}`} className="p-4 bg-card rounded-xl border shadow-sm space-y-4">
              {/* Shop Header */}
              <div className="flex items-center gap-2">
                <Checkbox checked />
                <span className="font-bold text-sm">Fashion Preloved JKT</span>
              </div>
              <Separator />
              
              <div className="flex gap-4">
                <Checkbox className="mt-8" checked />
                <div className="w-20 h-20 bg-secondary/20 rounded-lg overflow-hidden shrink-0">
                  <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1 space-y-1">
                  <h3 className="font-medium text-sm line-clamp-2">{item.title}</h3>
                  <div className="text-xs text-muted-foreground">Variasi: {item.selectedSize}</div>
                  <div className="flex items-center justify-between mt-2">
                    <span className="font-bold text-primary">Rp{item.price.toLocaleString('id-ID')}</span>
                    <div className="flex items-center gap-2">
                      <Button 
                        variant="outline" 
                        size="icon" 
                        className="h-6 w-6 rounded-full"
                        onClick={() => updateCartQuantity(item.id, item.quantity - 1)}
                      >
                        -
                      </Button>
                      <span className="text-sm w-4 text-center">{item.quantity}</span>
                      <Button 
                        variant="outline" 
                        size="icon" 
                        className="h-6 w-6 rounded-full"
                        onClick={() => updateCartQuantity(item.id, item.quantity + 1)}
                      >
                        +
                      </Button>
                      <Button 
                        variant="ghost" 
                        size="icon" 
                        className="h-6 w-6 ml-2 text-destructive"
                        onClick={() => removeFromCart(item.id)}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )) : (
            <div className="p-12 text-center space-y-4 bg-card rounded-xl border border-dashed">
              <div className="text-muted-foreground">Keranjang belanja kamu kosong</div>
              <Link href="/">
                <Button>Mulai Belanja</Button>
              </Link>
            </div>
          )}
        </div>

        {/* Summary */}
        <div className="lg:col-span-1">
          <div className="bg-card p-6 rounded-xl border shadow-sm sticky top-24 space-y-6">
             <div className="flex items-center justify-between cursor-pointer hover:text-primary transition-colors">
                <div className="flex items-center gap-2">
                  <Ticket className="w-5 h-5 text-yellow-500" />
                  <span className="text-sm font-medium">Makin hemat pakai promo</span>
                </div>
                <span className="text-xs text-muted-foreground">{'>'}</span>
             </div>

             <Separator />

             <div className="space-y-2">
               <div className="flex justify-between text-sm">
                 <span className="text-muted-foreground">Total Harga ({cart.length} barang)</span>
                 <span>Rp{total.toLocaleString('id-ID')}</span>
               </div>
               <div className="flex justify-between text-sm">
                 <span className="text-muted-foreground">Total Diskon Barang</span>
                 <span className="text-green-600">-Rp0</span>
               </div>
             </div>

             <Separator />

             <div className="flex justify-between items-center">
               <span className="font-bold text-lg">Total Belanja</span>
               <span className="font-bold text-xl text-primary">Rp{total.toLocaleString('id-ID')}</span>
             </div>

             <Button 
               className="w-full font-bold py-6 text-lg shadow-lg shadow-primary/20"
               disabled={cart.length === 0}
               onClick={() => setLocation('/checkout')}
             >
               Checkout ({cart.length})
             </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
