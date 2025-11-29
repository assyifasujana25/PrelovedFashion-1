import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { 
  ShoppingBag, 
  Heart, 
  Clock, 
  Star, 
  Settings, 
  LogOut, 
  ChevronRight,
  Wallet,
  Coins,
  Truck,
  Store,
  Edit,
  MapPin
} from "lucide-react";
import { Link } from "wouter";
import { useStore } from "@/lib/store";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useState } from "react";
import { format } from "date-fns";
import ProductCard from "@/components/product/ProductCard";

import { isToday, isThisMonth, isThisYear, parseISO } from "date-fns";

import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function Profile() {
  const { user, updateUser, orders, confirmOrder } = useStore();
  const [name, setName] = useState(user.name);
  const [username, setUsername] = useState(user.username);
  const [avatar, setAvatar] = useState(user.avatar);
  const [address, setAddress] = useState(user.address);
  const [walletBalance, setWalletBalance] = useState(user.walletBalance.toString());
  const [coins, setCoins] = useState(user.coins.toString());
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [orderFilter, setOrderFilter] = useState<'all' | 'today' | 'month' | 'year'>('all');

  // State for view dialogs
  const [viewDialog, setViewDialog] = useState<'favorites' | 'lastViewed' | null>(null);

  const filteredOrders = orders.filter(order => {
    if (orderFilter === 'all') return true;
    const orderDate = parseISO(order.date);
    if (orderFilter === 'today') return isToday(orderDate);
    if (orderFilter === 'month') return isThisMonth(orderDate);
    if (orderFilter === 'year') return isThisYear(orderDate);
    return true;
  });

  const handleSave = () => {
    updateUser({ 
      name, 
      username, 
      avatar, 
      address,
      walletBalance: parseInt(walletBalance) || 0,
      coins: parseInt(coins) || 0
    });
    setIsEditOpen(false);
  };

  return (
    <div className="container mx-auto px-4 pb-24 md:pb-8 pt-6 space-y-6 bg-[#fdfbf7] min-h-screen">
      {/* Profile Header */}
      <div className="flex items-center gap-4 p-6 bg-white rounded-2xl border border-primary/10 shadow-sm relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full translate-x-1/3 -translate-y-1/3 blur-2xl"></div>
        
        <Avatar className="w-20 h-20 border-4 border-white shadow-lg z-10">
          <AvatarImage src={user.avatar} />
          <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
        </Avatar>
        
        <div className="flex-1 z-10">
          <div className="flex items-center gap-2">
            <h1 className="text-xl font-bold font-display text-primary">{user.name}</h1>
            <Dialog open={isEditOpen} onOpenChange={setIsEditOpen}>
              <DialogTrigger asChild>
                <Button variant="ghost" size="icon" className="h-6 w-6 rounded-full hover:bg-primary/10 text-primary/60 hover:text-primary">
                  <Edit className="w-3 h-3" />
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                  <DialogTitle>Pengaturan Akun</DialogTitle>
                  <DialogDescription>
                    Ubah informasi profil dan alamat pengiriman kamu.
                  </DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                  <div className="grid gap-2">
                    <Label htmlFor="name">Nama Lengkap</Label>
                    <Input id="name" value={name} onChange={(e) => setName(e.target.value)} />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="username">Username</Label>
                    <Input id="username" value={username} onChange={(e) => setUsername(e.target.value)} />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="address">Alamat Pengiriman</Label>
                    <Textarea id="address" value={address} onChange={(e) => setAddress(e.target.value)} />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="avatar">URL Foto Profil</Label>
                    <Input id="avatar" value={avatar} onChange={(e) => setAvatar(e.target.value)} />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="wallet">Saldo Dompet (Rp)</Label>
                    <Input id="wallet" type="number" value={walletBalance} onChange={(e) => setWalletBalance(e.target.value)} />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="coins">Koin Reward</Label>
                    <Input id="coins" type="number" value={coins} onChange={(e) => setCoins(e.target.value)} />
                  </div>
                </div>
                <DialogFooter>
                  <Button type="submit" onClick={handleSave} className="bg-primary hover:bg-primary/90">Simpan Perubahan</Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground mt-1">
            <span className="bg-primary/10 text-primary px-2 py-0.5 rounded-full text-xs font-bold border border-primary/20">{user.memberLevel}</span>
            <span>•</span>
            <span>{user.username}</span>
          </div>
          <div className="flex items-center gap-1 text-xs text-muted-foreground mt-2">
            <MapPin className="w-3 h-3" />
            <span className="line-clamp-1">{user.address}</span>
          </div>
        </div>
        <Link href="/seller">
          <Button variant="outline" className="hidden md:flex border-primary text-primary hover:bg-primary hover:text-white transition-all z-10">
            <Store className="w-4 h-4 mr-2" /> Ke Toko Saya
          </Button>
        </Link>
      </div>

      {/* Wallet & Coins */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-white p-4 rounded-xl border border-primary/10 shadow-sm flex flex-col justify-between gap-4 cursor-pointer hover:bg-primary/5 transition-colors group">
          <div className="flex items-center gap-2 text-muted-foreground group-hover:text-primary transition-colors">
            <Wallet className="w-5 h-5" />
            <span className="text-sm font-medium">Saldo Saya</span>
          </div>
          <span className="text-lg font-bold text-primary">Rp{user.walletBalance.toLocaleString('id-ID')}</span>
        </div>
        <div className="bg-white p-4 rounded-xl border border-primary/10 shadow-sm flex flex-col justify-between gap-4 cursor-pointer hover:bg-primary/5 transition-colors group">
          <div className="flex items-center gap-2 text-muted-foreground group-hover:text-primary transition-colors">
            <Coins className="w-5 h-5 text-yellow-600" />
            <span className="text-sm font-medium">Koin Reward</span>
          </div>
          <span className="text-lg font-bold text-yellow-600">{user.coins.toLocaleString('id-ID')} Koin</span>
        </div>
      </div>

      {/* Order Status */}
      <div className="bg-white p-6 rounded-xl border border-primary/10 shadow-sm space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-bold font-display text-primary">Pesanan Saya</h2>
          <Button variant="link" className="text-xs text-muted-foreground h-auto p-0 hover:text-primary">Lihat Semua {'>'}</Button>
        </div>
        <div className="grid grid-cols-4 gap-2">
          {[
            { icon: Wallet, label: "Belum Bayar", count: orders.filter(o => o.status === 'Belum Bayar').length },
            { icon: Truck, label: "Dikemas", count: orders.filter(o => o.status === 'Dikemas').length },
            { icon: Truck, label: "Dikirim", count: orders.filter(o => o.status === 'Dikirim').length },
            { icon: Star, label: "Selesai", count: orders.filter(o => o.status === 'Selesai').length },
          ].map((item, i) => (
             <div key={i} className="flex flex-col items-center gap-2 cursor-pointer group relative">
               <div className="w-12 h-12 rounded-full bg-secondary/50 flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all duration-300 shadow-sm">
                 <item.icon className="w-5 h-5" />
                 {item.count > 0 && (
                   <span className="absolute top-0 right-0 bg-destructive text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full border-2 border-white">
                     {item.count}
                   </span>
                 )}
               </div>
               <span className="text-xs text-center text-muted-foreground group-hover:text-primary transition-colors">{item.label}</span>
             </div>
          ))}
        </div>
      </div>

      {/* Recent Orders List */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
           <h3 className="font-bold text-lg font-display flex items-center gap-2">
             <ShoppingBag className="w-5 h-5" /> Riwayat Pesanan
           </h3>
           <Select value={orderFilter} onValueChange={(v: any) => setOrderFilter(v)}>
             <SelectTrigger className="w-[130px] h-8 text-xs bg-white">
               <SelectValue placeholder="Filter" />
             </SelectTrigger>
             <SelectContent>
               <SelectItem value="all">Semua</SelectItem>
               <SelectItem value="today">Hari Ini</SelectItem>
               <SelectItem value="month">Bulan Ini</SelectItem>
               <SelectItem value="year">Tahun Ini</SelectItem>
             </SelectContent>
           </Select>
        </div>

        {filteredOrders.length > 0 ? (
          <div className="bg-white rounded-xl border border-primary/10 shadow-sm overflow-hidden">
            <div className="divide-y divide-primary/10">
              {filteredOrders.map((order) => (
                <div key={order.id} className="p-4 space-y-3 hover:bg-secondary/10 transition-colors">
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <span>{format(new Date(order.date), 'dd MMM yyyy, HH:mm')}</span>
                    <span className="font-medium text-primary bg-primary/10 px-2 py-0.5 rounded-full border border-primary/20">{order.status}</span>
                  </div>
                  <div className="flex gap-3">
                    <div className="w-16 h-16 bg-secondary/20 rounded-md overflow-hidden shrink-0 border border-primary/10">
                      <img src={order.items[0].image} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1">
                      <p className="font-bold font-display text-sm line-clamp-1 text-primary">{order.items[0].title}</p>
                      <p className="text-xs text-muted-foreground mt-1">{order.items.length > 1 ? `+ ${order.items.length - 1} produk lainnya` : `Variasi: ${order.items[0].selectedSize}`}</p>
                      <div className="flex items-center justify-between pt-2 mt-1">
                        <span className="text-xs text-muted-foreground">Total Belanja</span>
                        <span className="font-bold text-sm text-primary">Rp{order.total.toLocaleString('id-ID')}</span>
                      </div>
                      {(order.status === 'Dikirim') && (
                        <Button 
                          size="sm" 
                          className="w-full mt-2 bg-primary/90 hover:bg-primary text-white h-8 text-xs"
                          onClick={() => confirmOrder(order.id)}
                        >
                          Pesanan Diterima
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
           <div className="text-center py-8 text-muted-foreground bg-white rounded-xl border border-primary/10">
             Tidak ada pesanan {orderFilter !== 'all' ? 'untuk periode ini' : ''}.
           </div>
        )}
      </div>

      {/* Menu List */}
      <div className="bg-white rounded-xl border border-primary/10 shadow-sm overflow-hidden">
        {[
          { 
            icon: Heart, 
            label: "Favorit Saya", 
            onClick: () => setViewDialog('favorites'),
            count: user.favorites.length 
          },
          { 
            icon: Clock, 
            label: "Terakhir Dilihat", 
            onClick: () => setViewDialog('lastViewed'),
            count: user.lastViewed.length
          },
          { icon: Store, label: "Mulai Jual (Toko Saya)", href: "/seller" },
          { icon: Settings, label: "Pengaturan Akun", onClick: () => setIsEditOpen(true) },
          { icon: LogOut, label: "Keluar", className: "text-destructive group-hover:text-destructive" },
        ].map((item, i) => (
          <div key={i}>
             <div 
               onClick={item.onClick ? item.onClick : undefined}
               className={`flex items-center justify-between p-4 hover:bg-secondary/30 cursor-pointer transition-colors group ${item.className}`}
             >
               {item.href ? (
                 <Link href={item.href} className="flex items-center flex-1 gap-3">
                   <item.icon className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
                   <span className="text-sm font-medium group-hover:text-primary transition-colors">{item.label}</span>
                 </Link>
               ) : (
                 <div className="flex items-center flex-1 gap-3">
                   <item.icon className={`w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors ${item.className?.includes('destructive') ? 'text-destructive' : ''}`} />
                   <span className={`text-sm font-medium group-hover:text-primary transition-colors ${item.className?.includes('destructive') ? 'text-destructive' : ''}`}>{item.label}</span>
                 </div>
               )}
               <div className="flex items-center gap-2">
                 {item.count !== undefined && (
                   <span className="text-xs text-muted-foreground bg-secondary px-2 py-0.5 rounded-full">{item.count}</span>
                 )}
                 <ChevronRight className="w-4 h-4 text-muted-foreground/50" />
               </div>
             </div>
             {i < 4 && <Separator className="bg-primary/5" />}
          </div>
        ))}
      </div>

      {/* Favorites Dialog */}
      <Dialog open={viewDialog === 'favorites'} onOpenChange={(open) => !open && setViewDialog(null)}>
        <DialogContent className="max-w-3xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Favorit Saya</DialogTitle>
            <DialogDescription>Produk yang kamu simpan.</DialogDescription>
          </DialogHeader>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-4">
            {user.favorites.length > 0 ? (
              user.favorites.map(product => (
                <ProductCard key={product.id} product={product} />
              ))
            ) : (
              <div className="col-span-full text-center py-10 text-muted-foreground">
                Belum ada produk favorit.
              </div>
            )}
          </div>
        </DialogContent>
      </Dialog>

      {/* Last Viewed Dialog */}
      <Dialog open={viewDialog === 'lastViewed'} onOpenChange={(open) => !open && setViewDialog(null)}>
        <DialogContent className="max-w-3xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Terakhir Dilihat</DialogTitle>
            <DialogDescription>Produk yang baru saja kamu lihat.</DialogDescription>
          </DialogHeader>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-4">
            {user.lastViewed.length > 0 ? (
              user.lastViewed.map(product => (
                <ProductCard key={product.id} product={product} />
              ))
            ) : (
              <div className="col-span-full text-center py-10 text-muted-foreground">
                Belum ada riwayat produk dilihat.
              </div>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
