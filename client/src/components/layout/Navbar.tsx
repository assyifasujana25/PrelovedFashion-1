import { Link, useLocation } from "wouter";
import { Search, ShoppingCart, Bell, MessageCircle, Menu, User, X, Sun, Moon, LogOut, Globe, MoreVertical, Home, Info, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useStore } from "@/lib/store";
import { useTheme } from "@/components/theme-provider";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { format } from "date-fns";

export default function Navbar() {
  const [location] = useLocation();
  const { searchQuery, setSearchQuery, cart, notifications, markNotificationRead, user, logout, language, setLanguage } = useStore();
  const { theme, setTheme } = useTheme();
  
  const unreadCount = notifications.filter(n => !n.read).length;

  const menuItems = [
    { label: language === 'id' ? 'Beranda' : 'Home', icon: Home, href: '/' },
    { label: language === 'id' ? 'Tentang Kami' : 'About Us', icon: Info, href: '/#about' },
    { label: language === 'id' ? 'Hubungi Kami' : 'Contact Us', icon: Phone, href: '/#contact' },
  ];

  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-md shadow-sm">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between gap-4">
        {/* Left Side Menu (3 dots/Hamburger) */}
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon" className="mr-2">
              <MoreVertical className="h-5 w-5" />
            </Button>
          </SheetTrigger>
          <SheetContent side="left">
            <SheetHeader>
              <SheetTitle>Menu</SheetTitle>
            </SheetHeader>
            <div className="flex flex-col gap-4 mt-8">
              {menuItems.map((item, idx) => (
                <Link key={idx} href={item.href}>
                  <Button variant="ghost" className="w-full justify-start gap-2">
                    <item.icon className="h-5 w-5" />
                    {item.label}
                  </Button>
                </Link>
              ))}
            </div>
          </SheetContent>
        </Sheet>

        {/* Logo */}
        <Link href="/">
          <div className="flex items-center gap-2 group cursor-pointer mr-auto">
            <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-primary-foreground font-serif font-bold text-xl">E</div>
            <span className="font-display font-bold text-2xl text-primary group-hover:text-primary/80 transition-colors hidden md:inline-block">E PRELOVED J</span>
          </div>
        </Link>

        {/* Search Bar - Hidden on mobile, shown on md+ */}
        <div className="hidden md:flex flex-1 max-w-xl relative mx-4">
          <Input 
            type="search" 
            placeholder={language === 'id' ? "Cari fashion vintage..." : "Search vintage fashion..."}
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
          {/* Language Switcher */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="rounded-full">
                <Globe className="h-5 w-5" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={() => setLanguage('id')}>
                Bahasa Indonesia {language === 'id' && '✓'}
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setLanguage('en')}>
                English {language === 'en' && '✓'}
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          {/* Theme Toggle */}
          <Button
            variant="ghost"
            size="icon"
            className="rounded-full"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          >
            <Sun className="h-5 w-5 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
            <Moon className="absolute h-5 w-5 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
            <span className="sr-only">Toggle theme</span>
          </Button>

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
                <div className="p-4 border-b font-bold text-primary flex justify-between items-center">
                  <span>Notifikasi</span>
                  <Button variant="ghost" size="sm" className="text-xs h-auto p-1">Tandai semua</Button>
                </div>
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
          </div>

          <div className="w-px h-6 bg-border mx-1 hidden md:block"></div>

          {/* Profile / Auth */}
          {user ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="gap-2 pl-2 pr-4 rounded-full hover:bg-secondary/50">
                   <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center overflow-hidden border border-primary/20">
                     <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" />
                   </div>
                   <div className="flex flex-col items-start text-left hidden md:flex">
                     <span className="text-sm font-bold leading-none">{user.name.split(' ')[0]}</span>
                     <span className="text-[10px] text-muted-foreground">{user.memberLevel}</span>
                   </div>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuLabel>Akun Saya</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <Link href="/profile">
                  <DropdownMenuItem className="cursor-pointer">
                    <User className="mr-2 h-4 w-4" /> Profile
                  </DropdownMenuItem>
                </Link>
                <Link href="/profile?tab=orders">
                  <DropdownMenuItem className="cursor-pointer">
                    <ShoppingBag className="mr-2 h-4 w-4" /> Pesanan Saya
                  </DropdownMenuItem>
                </Link>
                <DropdownMenuSeparator />
                <DropdownMenuItem className="cursor-pointer text-destructive focus:text-destructive" onClick={logout}>
                  <LogOut className="mr-2 h-4 w-4" /> Keluar
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <Link href="/auth">
               <Button className="hidden md:flex rounded-full px-6 font-medium bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg shadow-primary/20">
                 Masuk
               </Button>
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}

function ShoppingBag(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
      <path d="M3 6h18" />
      <path d="M16 10a4 4 0 0 1-8 0" />
    </svg>
  )
}
