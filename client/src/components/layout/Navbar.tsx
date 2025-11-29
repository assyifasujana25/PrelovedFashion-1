import { Link, useLocation } from "wouter";
import { Search, ShoppingCart, Bell, MessageCircle, Menu, User, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useStore } from "@/lib/store";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { format } from "date-fns";

export default function Navbar() {
  const [location] = useLocation();
  const { searchQuery, setSearchQuery, cart, notifications, markNotificationRead } = useStore();
  
  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-md shadow-sm">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between gap-4">
        {/* Logo */}
        <Link href="/">
          <div className="flex items-center gap-2 group cursor-pointer">
            <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-primary-foreground font-serif font-bold text-xl">E</div>
            <span className="font-display font-bold text-2xl text-primary group-hover:text-primary/80 transition-colors">E PRELOVED J</span>
          </div>
        </Link>

        {/* Search Bar - Hidden on mobile, shown on md+ */}
        <div className="hidden md:flex flex-1 max-w-xl relative">
          <Input 
            type="search" 
            placeholder="Cari fashion vintage..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-4 pr-10 rounded-full bg-secondary/30 border-transparent focus:bg-background focus:border-primary/50 transition-all placeholder:text-muted-foreground/70"
          />
          <Button size="icon" variant="ghost" className="absolute right-1 top-1/2 -translate-y-1/2 rounded-full hover:bg-primary/10 hover:text-primary">
            <Search className="h-4 w-4" />
          </Button>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-1 md:gap-2">
          <Link href="/cart">
            <Button variant="ghost" size="icon" className="relative rounded-full hover:bg-primary/10 hover:text-primary">
              <ShoppingCart className="h-5 w-5" />
              {cart.length > 0 && (
                <span className="absolute top-1 right-1 h-2 w-2 rounded-full bg-destructive animate-pulse"></span>
              )}
            </Button>
          </Link>
          
          <div className="hidden md:flex">
            <Popover>
              <PopoverTrigger asChild>
                <Button variant="ghost" size="icon" className="relative rounded-full hover:bg-primary/10 hover:text-primary">
                  <Bell className="h-5 w-5" />
                  {unreadCount > 0 && (
                    <span className="absolute top-1 right-1 h-2 w-2 rounded-full bg-destructive animate-pulse"></span>
                  )}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-80 p-0" align="end">
                <div className="p-4 border-b font-bold text-primary">Notifikasi</div>
                <div className="max-h-[300px] overflow-y-auto">
                  {notifications.length > 0 ? (
                    notifications.map((notif) => (
                      <div 
                        key={notif.id} 
                        className={`p-4 border-b last:border-0 hover:bg-secondary/20 cursor-pointer transition-colors ${!notif.read ? 'bg-primary/5' : ''}`}
                        onClick={() => markNotificationRead(notif.id)}
                      >
                        <div className="flex justify-between items-start mb-1">
                           <h4 className="text-sm font-bold text-primary">{notif.title}</h4>
                           {!notif.read && <div className="w-2 h-2 rounded-full bg-destructive shrink-0 mt-1.5"></div>}
                        </div>
                        <p className="text-xs text-muted-foreground mb-2">{notif.message}</p>
                        <span className="text-[10px] text-muted-foreground/70">{format(new Date(notif.date), 'dd MMM HH:mm')}</span>
                      </div>
                    ))
                  ) : (
                    <div className="p-8 text-center text-muted-foreground text-sm">Tidak ada notifikasi</div>
                  )}
                </div>
              </PopoverContent>
            </Popover>
            <Button variant="ghost" size="icon" className="rounded-full hover:bg-primary/10 hover:text-primary">
              <MessageCircle className="h-5 w-5" />
            </Button>
          </div>

          <div className="w-px h-6 bg-border mx-1 hidden md:block"></div>

          <Link href="/auth">
             <Button className="hidden md:flex rounded-full px-6 font-medium bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg shadow-primary/20">
               Masuk
             </Button>
          </Link>
          
          <Link href="/profile">
            <Button variant="ghost" size="icon" className="md:hidden rounded-full">
              <User className="h-5 w-5" />
            </Button>
          </Link>
        </div>
      </div>
    </nav>
  );
}
