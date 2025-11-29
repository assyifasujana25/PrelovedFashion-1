import { Link, useLocation } from "wouter";
import { Search, ShoppingCart, Bell, MessageCircle, Menu, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useStore } from "@/lib/store";

export default function Navbar() {
  const [location] = useLocation();
  const { searchQuery, setSearchQuery, cart } = useStore();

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
            <Button variant="ghost" size="icon" className="rounded-full hover:bg-primary/10 hover:text-primary">
              <Bell className="h-5 w-5" />
            </Button>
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
