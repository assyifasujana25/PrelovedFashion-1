import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { useStore } from "@/lib/store";
import { paymentMethods } from "@/lib/mockData";
import { 
  ArrowLeft, 
  MapPin, 
  ChevronRight, 
  CreditCard, 
  Ticket, 
  ShieldCheck,
  Truck
} from "lucide-react";
import { Link, useLocation } from "wouter";
import { useState } from "react";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

export default function Checkout() {
  const { cart, user, createOrder } = useStore();
  const [location, setLocation] = useLocation();
  const [selectedPayment, setSelectedPayment] = useState("Saldo Saya");
  const [isProcessing, setIsProcessing] = useState(false);

  const total = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const shippingCost = 15000;
  const discount = 0;
  const grandTotal = total + shippingCost - discount;

  const handlePayment = () => {
    setIsProcessing(true);
    setTimeout(() => {
      createOrder(selectedPayment);
      setIsProcessing(false);
      setLocation('/profile');
    }, 2000);
  };

  if (cart.length === 0) {
    return (
      <div className="container mx-auto px-4 pt-20 text-center">
        <h1 className="text-xl font-bold mb-4">Keranjang Kosong</h1>
        <Link href="/">
          <Button>Belanja Sekarang</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 pb-24 md:pb-8 pt-4 space-y-6">
      <div className="flex items-center gap-4">
        <Link href="/cart">
          <Button variant="ghost" size="icon"><ArrowLeft className="w-5 h-5" /></Button>
        </Link>
        <h1 className="text-xl font-bold font-display">Checkout</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          {/* Address */}
          <div className="bg-card p-4 rounded-xl border shadow-sm space-y-3">
            <div className="flex items-center gap-2 text-primary font-medium">
              <MapPin className="w-5 h-5" />
              Alamat Pengiriman
            </div>
            <div className="pl-7 text-sm space-y-1">
              <p className="font-bold">{user.name} | (+62) 812-3456-7890</p>
              <p className="text-muted-foreground">Jl. Sudirman No. 123, Jakarta Selatan, DKI Jakarta, 12190</p>
            </div>
            <Separator />
            <Button variant="link" className="pl-7 h-auto p-0 text-xs">Ubah Alamat</Button>
          </div>

          {/* Order Items */}
          <div className="bg-card rounded-xl border shadow-sm overflow-hidden">
             {cart.map((item) => (
               <div key={`${item.id}-${item.selectedSize}`} className="p-4 border-b last:border-0">
                 <div className="flex gap-4">
                    <div className="w-16 h-16 bg-secondary/20 rounded-md overflow-hidden shrink-0">
                      <img src={item.image} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-medium text-sm line-clamp-1">{item.title}</h3>
                      <p className="text-xs text-muted-foreground mt-1">Variasi: {item.selectedSize}</p>
                      <div className="flex justify-between mt-2">
                        <span className="text-sm">x{item.quantity}</span>
                        <span className="font-bold text-sm">Rp{item.price.toLocaleString('id-ID')}</span>
                      </div>
                    </div>
                 </div>
               </div>
             ))}
             
             <div className="p-4 bg-secondary/10 flex items-center justify-between text-sm">
               <div className="flex items-center gap-2">
                 <Truck className="w-4 h-4 text-primary" />
                 <span>Opsi Pengiriman: <span className="font-bold">Reguler (J&T Express)</span></span>
               </div>
               <span className="font-bold">Rp{shippingCost.toLocaleString('id-ID')}</span>
             </div>
          </div>

          {/* Payment Method */}
          <div className="bg-card p-4 rounded-xl border shadow-sm space-y-4">
             <div className="flex items-center justify-between">
               <div className="flex items-center gap-2 font-medium">
                 <CreditCard className="w-5 h-5 text-primary" />
                 Metode Pembayaran
               </div>
               <Dialog>
                 <DialogTrigger asChild>
                    <Button variant="link" className="text-primary">Lihat Semua</Button>
                 </DialogTrigger>
                 <DialogContent className="max-h-[80vh] overflow-y-auto">
                   <DialogHeader>
                     <DialogTitle>Pilih Metode Pembayaran</DialogTitle>
                   </DialogHeader>
                   <RadioGroup value={selectedPayment} onValueChange={setSelectedPayment} className="gap-4 py-4">
                      <div className="space-y-4">
                        <div className="flex items-center justify-between p-3 border rounded-lg cursor-pointer hover:bg-secondary/10">
                          <div className="flex items-center space-x-2">
                            <RadioGroupItem value="Saldo Saya" id="wallet" />
                            <Label htmlFor="wallet" className="cursor-pointer">Saldo Saya (Rp{user.walletBalance.toLocaleString('id-ID')})</Label>
                          </div>
                        </div>
                        
                        {paymentMethods.map((group, idx) => (
                          <div key={idx} className="space-y-2">
                            <h4 className="font-medium text-sm text-muted-foreground">{group.category}</h4>
                            {group.methods.map(method => (
                              <div key={method} className="flex items-center justify-between p-3 border rounded-lg cursor-pointer hover:bg-secondary/10">
                                <div className="flex items-center space-x-2">
                                  <RadioGroupItem value={method} id={method} />
                                  <Label htmlFor={method} className="cursor-pointer">{method}</Label>
                                </div>
                              </div>
                            ))}
                          </div>
                        ))}
                      </div>
                   </RadioGroup>
                 </DialogContent>
               </Dialog>
             </div>
             
             <div className="flex items-center justify-between p-3 bg-secondary/10 rounded-lg border border-primary/20">
               <span className="font-medium text-primary">{selectedPayment}</span>
               {selectedPayment === 'Saldo Saya' && (
                 <span className="text-xs text-muted-foreground">Sisa saldo: Rp{(user.walletBalance - grandTotal).toLocaleString('id-ID')}</span>
               )}
             </div>
          </div>
        </div>

        {/* Summary */}
        <div className="lg:col-span-1">
          <div className="bg-card p-6 rounded-xl border shadow-sm sticky top-24 space-y-6">
             <div className="flex items-center justify-between cursor-pointer hover:text-primary transition-colors">
                <div className="flex items-center gap-2">
                  <Ticket className="w-5 h-5 text-yellow-500" />
                  <span className="text-sm font-medium">Voucher Toko</span>
                </div>
                <span className="text-xs text-muted-foreground">Gunakan / masukkan kode {'>'}</span>
             </div>

             <Separator />

             <div className="space-y-2">
               <div className="flex justify-between text-sm">
                 <span className="text-muted-foreground">Subtotal Produk</span>
                 <span>Rp{total.toLocaleString('id-ID')}</span>
               </div>
               <div className="flex justify-between text-sm">
                 <span className="text-muted-foreground">Subtotal Pengiriman</span>
                 <span>Rp{shippingCost.toLocaleString('id-ID')}</span>
               </div>
               <div className="flex justify-between text-sm">
                 <span className="text-muted-foreground">Total Diskon</span>
                 <span className="text-green-600">-Rp{discount.toLocaleString('id-ID')}</span>
               </div>
               <div className="flex justify-between text-sm">
                 <span className="text-muted-foreground">Biaya Layanan</span>
                 <span>Rp1.000</span>
               </div>
             </div>

             <Separator />

             <div className="flex justify-between items-center">
               <span className="font-bold text-lg">Total Pembayaran</span>
               <span className="font-bold text-xl text-primary">Rp{(grandTotal + 1000).toLocaleString('id-ID')}</span>
             </div>

             <Button 
               className="w-full font-bold py-6 text-lg shadow-lg shadow-primary/20" 
               onClick={handlePayment}
               disabled={isProcessing}
             >
               {isProcessing ? "Memproses..." : "Buat Pesanan"}
             </Button>
             
             <div className="flex items-center justify-center gap-2 text-xs text-muted-foreground">
               <ShieldCheck className="w-4 h-4" />
               <span>Pembayaran Aman & Terjamin</span>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}
