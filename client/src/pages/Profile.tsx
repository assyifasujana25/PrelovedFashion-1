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
  Edit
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
import { useState } from "react";

export default function Profile() {
  const { user, updateUser } = useStore();
  const [name, setName] = useState(user.name);
  const [username, setUsername] = useState(user.username);
  const [avatar, setAvatar] = useState(user.avatar);
  const [isOpen, setIsOpen] = useState(false);

  const handleSave = () => {
    updateUser({ name, username, avatar });
    setIsOpen(false);
  };

  return (
    <div className="container mx-auto px-4 pb-24 md:pb-8 pt-6 space-y-6">
      {/* Profile Header */}
      <div className="flex items-center gap-4 p-6 bg-gradient-to-r from-primary/10 to-purple-500/10 rounded-2xl border border-primary/20">
        <Avatar className="w-20 h-20 border-4 border-background shadow-xl">
          <AvatarImage src={user.avatar} />
          <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
        </Avatar>
        <div className="flex-1">
          <div className="flex items-center gap-2">
            <h1 className="text-xl font-bold font-display">{user.name}</h1>
            <Dialog open={isOpen} onOpenChange={setIsOpen}>
              <DialogTrigger asChild>
                <Button variant="ghost" size="icon" className="h-6 w-6 rounded-full hover:bg-primary/20">
                  <Edit className="w-3 h-3" />
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                  <DialogTitle>Edit Profil</DialogTitle>
                  <DialogDescription>
                    Ubah informasi profil kamu di sini. Klik simpan setelah selesai.
                  </DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="name" className="text-right">
                      Nama
                    </Label>
                    <Input
                      id="name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="col-span-3"
                    />
                  </div>
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="username" className="text-right">
                      Username
                    </Label>
                    <Input
                      id="username"
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      className="col-span-3"
                    />
                  </div>
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="avatar" className="text-right">
                      URL Foto
                    </Label>
                    <Input
                      id="avatar"
                      value={avatar}
                      onChange={(e) => setAvatar(e.target.value)}
                      className="col-span-3"
                    />
                  </div>
                </div>
                <DialogFooter>
                  <Button type="submit" onClick={handleSave}>Simpan Perubahan</Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground mt-1">
            <span className="bg-primary/10 text-primary px-2 py-0.5 rounded-full text-xs font-bold">{user.memberLevel}</span>
            <span>•</span>
            <span>{user.username}</span>
          </div>
        </div>
        <Link href="/seller">
          <Button variant="outline" className="hidden md:flex border-primary text-primary hover:bg-primary hover:text-white transition-all">
            <Store className="w-4 h-4 mr-2" /> Ke Toko Saya
          </Button>
        </Link>
      </div>

      {/* Wallet & Coins */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-card p-4 rounded-xl border shadow-sm flex flex-col justify-between gap-4 cursor-pointer hover:bg-secondary/10 transition-colors">
          <div className="flex items-center gap-2 text-muted-foreground">
            <Wallet className="w-5 h-5" />
            <span className="text-sm font-medium">Saldo Saya</span>
          </div>
          <span className="text-lg font-bold">Rp{user.walletBalance.toLocaleString('id-ID')}</span>
        </div>
        <div className="bg-card p-4 rounded-xl border shadow-sm flex flex-col justify-between gap-4 cursor-pointer hover:bg-secondary/10 transition-colors">
          <div className="flex items-center gap-2 text-muted-foreground">
            <Coins className="w-5 h-5 text-yellow-500" />
            <span className="text-sm font-medium">Koin Reward</span>
          </div>
          <span className="text-lg font-bold text-yellow-600">{user.coins.toLocaleString('id-ID')} Koin</span>
        </div>
      </div>

      {/* Order Status */}
      <div className="bg-card p-6 rounded-xl border shadow-sm space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-bold font-display">Pesanan Saya</h2>
          <Button variant="link" className="text-xs text-muted-foreground h-auto p-0">Lihat Riwayat Pesanan {'>'}</Button>
        </div>
        <div className="grid grid-cols-4 gap-2">
          {[
            { icon: Wallet, label: "Belum Bayar" },
            { icon: Truck, label: "Dikemas" },
            { icon: Truck, label: "Dikirim" },
            { icon: Star, label: "Beri Penilaian" },
          ].map((item, i) => (
             <div key={i} className="flex flex-col items-center gap-2 cursor-pointer group">
               <div className="w-12 h-12 rounded-full bg-secondary/30 flex items-center justify-center group-hover:bg-primary/10 group-hover:text-primary transition-colors">
                 <item.icon className="w-6 h-6" />
               </div>
               <span className="text-xs text-center text-muted-foreground">{item.label}</span>
             </div>
          ))}
        </div>
      </div>

      {/* Menu List */}
      <div className="bg-card rounded-xl border shadow-sm overflow-hidden">
        {[
          { icon: Heart, label: "Favorit Saya" },
          { icon: Clock, label: "Terakhir Dilihat" },
          { icon: Store, label: "Mulai Jual (Toko Saya)", href: "/seller" },
          { icon: Settings, label: "Pengaturan Akun" },
          { icon: LogOut, label: "Keluar", className: "text-destructive" },
        ].map((item, i) => (
          <div key={i}>
             <Link href={item.href || "#"}>
               <div className={`flex items-center justify-between p-4 hover:bg-secondary/20 cursor-pointer transition-colors ${item.className}`}>
                 <div className="flex items-center gap-3">
                   <item.icon className="w-5 h-5" />
                   <span className="text-sm font-medium">{item.label}</span>
                 </div>
                 <ChevronRight className="w-4 h-4 text-muted-foreground" />
               </div>
             </Link>
             {i < 4 && <Separator />}
          </div>
        ))}
      </div>
    </div>
  );
}
