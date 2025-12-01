import { Switch, Route, useLocation } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Navbar from "@/components/layout/Navbar";
import BottomNav from "@/components/layout/BottomNav";
import Home from "@/pages/Home";
import ProductDetail from "@/pages/ProductDetail";
import Cart from "@/pages/Cart";
import Profile from "@/pages/Profile";
import SellerDashboard from "@/pages/SellerDashboard";
import Checkout from "@/pages/Checkout";
import Auth from "@/pages/Auth";
import NotFound from "@/pages/not-found";
import StoreProfile from "@/pages/StoreProfile";
import Chat from "@/pages/Chat";
import { StoreProvider } from "@/lib/store";
import { ThemeProvider } from "@/components/theme-provider";

function Router() {
  const [location] = useLocation();
  
  // Hide Navbar/BottomNav on auth pages
  const isAuthPage = location.startsWith("/auth");
  const isChatPage = location.startsWith("/chat");

  return (
    <>
      {!isAuthPage && !isChatPage && <Navbar />}
      <main>
        <Switch>
          <Route path="/" component={Home} />
          <Route path="/product/:id" component={ProductDetail} />
          <Route path="/cart" component={Cart} />
          <Route path="/checkout" component={Checkout} />
          <Route path="/profile" component={Profile} />
          <Route path="/seller" component={SellerDashboard} />
          <Route path="/auth" component={Auth} />
          <Route path="/store/:id" component={StoreProfile} />
          <Route path="/chat" component={Chat} />
          <Route component={NotFound} />
        </Switch>
      </main>
      {!isAuthPage && !isChatPage && <BottomNav />}
    </>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider defaultTheme="light" storageKey="vite-ui-theme">
        <StoreProvider>
          <TooltipProvider>
            <Toaster />
            <Router />
          </TooltipProvider>
        </StoreProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

export default App;
