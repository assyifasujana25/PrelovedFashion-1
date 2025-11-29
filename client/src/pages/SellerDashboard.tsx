import { products } from "@/lib/mockData";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  BarChart3, 
  Package, 
  ShoppingBag, 
  DollarSign, 
  Plus, 
  Settings 
} from "lucide-react";
import { Separator } from "@/components/ui/separator";
import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Tooltip } from "recharts";

const data = [
  { name: "Sen", total: 150000 },
  { name: "Sel", total: 230000 },
  { name: "Rab", total: 180000 },
  { name: "Kam", total: 320000 },
  { name: "Jum", total: 450000 },
  { name: "Sab", total: 550000 },
  { name: "Min", total: 400000 },
];

export default function SellerDashboard() {
  return (
    <div className="container mx-auto px-4 pb-24 md:pb-8 pt-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold font-display">Toko Saya</h1>
          <p className="text-muted-foreground text-sm">Kelola produk dan pantau penjualanmu</p>
        </div>
        <Button className="gap-2">
          <Plus className="w-4 h-4" /> Tambah Produk
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
           { label: "Pendapatan", value: "Rp2.4jt", icon: DollarSign, color: "text-green-500" },
           { label: "Pesanan Baru", value: "12", icon: ShoppingBag, color: "text-blue-500" },
           { label: "Produk Aktif", value: "45", icon: Package, color: "text-purple-500" },
           { label: "Pengunjung", value: "890", icon: BarChart3, color: "text-orange-500" },
        ].map((stat, i) => (
          <Card key={i}>
            <CardContent className="p-4 flex flex-col gap-2">
               <div className="flex items-center justify-between">
                 <span className="text-xs text-muted-foreground font-medium uppercase">{stat.label}</span>
                 <stat.icon className={`w-4 h-4 ${stat.color}`} />
               </div>
               <span className="text-2xl font-bold font-display">{stat.value}</span>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Chart */}
      <Card className="col-span-4">
        <CardHeader>
          <CardTitle>Statistik Penjualan Mingguan</CardTitle>
        </CardHeader>
        <CardContent className="pl-2">
          <div className="h-[200px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data}>
                <XAxis 
                  dataKey="name" 
                  stroke="#888888" 
                  fontSize={12} 
                  tickLine={false} 
                  axisLine={false} 
                />
                <YAxis
                  stroke="#888888"
                  fontSize={12}
                  tickLine={false}
                  axisLine={false}
                  tickFormatter={(value) => `Rp${value/1000}k`}
                />
                <Tooltip 
                   formatter={(value: number) => [`Rp${value.toLocaleString()}`, 'Total']}
                   cursor={{fill: 'transparent'}}
                   contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                />
                <Bar dataKey="total" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      {/* Product List Preview */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-bold font-display text-lg">Produk Terlaris</h2>
          <Button variant="link">Lihat Semua</Button>
        </div>
        
        <div className="bg-card rounded-xl border shadow-sm overflow-hidden">
          {products.slice(0, 4).map((product, i) => (
            <div key={product.id}>
               <div className="flex items-center gap-4 p-4 hover:bg-secondary/20 transition-colors">
                 <img src={product.image} className="w-12 h-12 rounded-md object-cover" />
                 <div className="flex-1 min-w-0">
                   <h3 className="font-medium text-sm truncate">{product.title}</h3>
                   <p className="text-xs text-muted-foreground">Stok: 12 • Terjual: {product.sold}</p>
                 </div>
                 <div className="text-right">
                   <div className="font-bold text-sm">Rp{product.price.toLocaleString('id-ID')}</div>
                   <Button variant="ghost" size="icon" className="h-8 w-8"><Settings className="w-4 h-4" /></Button>
                 </div>
               </div>
               {i < 3 && <Separator />}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
