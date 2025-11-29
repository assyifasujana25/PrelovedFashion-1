import { useStore } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  BarChart3, 
  Package, 
  ShoppingBag, 
  DollarSign, 
  Plus, 
  Settings,
  Pencil,
  Trash2
} from "lucide-react";
import { Separator } from "@/components/ui/separator";
import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Tooltip } from "recharts";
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
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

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
  const { products, addProduct, updateProduct, deleteProduct } = useStore();
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<string | null>(null);
  
  // Add Product Form State
  const [newTitle, setNewTitle] = useState("");
  const [newPrice, setNewPrice] = useState("");
  const [newImage, setNewImage] = useState("");
  const [newCondition, setNewCondition] = useState("Like New");

  // Edit Product Form State
  const [editPrice, setEditPrice] = useState("");

  const handleAddProduct = () => {
    addProduct({
      title: newTitle,
      price: Number(newPrice),
      image: newImage || "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&auto=format&fit=crop&q=60",
      location: "Jakarta",
      condition: newCondition as any,
    });
    setIsAddOpen(false);
    setNewTitle("");
    setNewPrice("");
    setNewImage("");
  };

  const handleEditProduct = (id: string) => {
    updateProduct(id, { price: Number(editPrice) });
    setEditingProduct(null);
    setEditPrice("");
  };

  return (
    <div className="container mx-auto px-4 pb-24 md:pb-8 pt-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold font-display">Toko Saya</h1>
          <p className="text-muted-foreground text-sm">Kelola produk dan pantau penjualanmu</p>
        </div>
        
        <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
          <DialogTrigger asChild>
            <Button className="gap-2">
              <Plus className="w-4 h-4" /> Tambah Produk
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Tambah Produk Baru</DialogTitle>
              <DialogDescription>Isi detail produk yang ingin kamu jual.</DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid gap-2">
                <Label htmlFor="title">Nama Produk</Label>
                <Input id="title" value={newTitle} onChange={(e) => setNewTitle(e.target.value)} placeholder="Contoh: Kemeja Flanel" />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="price">Harga (Rp)</Label>
                <Input id="price" type="number" value={newPrice} onChange={(e) => setNewPrice(e.target.value)} placeholder="50000" />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="image">URL Gambar</Label>
                <Input id="image" value={newImage} onChange={(e) => setNewImage(e.target.value)} placeholder="https://..." />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="condition">Kondisi</Label>
                <Select value={newCondition} onValueChange={setNewCondition}>
                  <SelectTrigger>
                    <SelectValue placeholder="Pilih kondisi" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="New">Baru (New)</SelectItem>
                    <SelectItem value="Like New">Seperti Baru (Like New)</SelectItem>
                    <SelectItem value="Good">Baik (Good)</SelectItem>
                    <SelectItem value="Fair">Cukup (Fair)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <DialogFooter>
              <Button onClick={handleAddProduct}>Simpan Produk</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
           { label: "Pendapatan", value: "Rp2.4jt", icon: DollarSign, color: "text-green-500" },
           { label: "Pesanan Baru", value: "12", icon: ShoppingBag, color: "text-blue-500" },
           { label: "Produk Aktif", value: products.length.toString(), icon: Package, color: "text-purple-500" },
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
          <h2 className="font-bold font-display text-lg">Daftar Produk ({products.length})</h2>
        </div>
        
        <div className="bg-card rounded-xl border shadow-sm overflow-hidden">
          {products.map((product, i) => (
            <div key={product.id}>
               <div className="flex items-center gap-4 p-4 hover:bg-secondary/20 transition-colors group">
                 <img src={product.image} className="w-12 h-12 rounded-md object-cover" />
                 <div className="flex-1 min-w-0">
                   <h3 className="font-medium text-sm truncate">{product.title}</h3>
                   <p className="text-xs text-muted-foreground">Stok: 12 • Terjual: {product.sold}</p>
                 </div>
                 <div className="text-right flex items-center gap-2">
                   <div className="font-bold text-sm">Rp{product.price.toLocaleString('id-ID')}</div>
                   
                   <Dialog open={editingProduct === product.id} onOpenChange={(open) => !open && setEditingProduct(null)}>
                      <DialogTrigger asChild>
                        <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => {
                          setEditingProduct(product.id);
                          setEditPrice(product.price.toString());
                        }}>
                          <Pencil className="w-4 h-4 text-blue-500" />
                        </Button>
                      </DialogTrigger>
                      <DialogContent>
                        <DialogHeader>
                          <DialogTitle>Edit Harga Produk</DialogTitle>
                        </DialogHeader>
                        <div className="py-4">
                          <Label>Harga Baru</Label>
                          <Input type="number" value={editPrice} onChange={(e) => setEditPrice(e.target.value)} />
                        </div>
                        <DialogFooter>
                          <Button onClick={() => handleEditProduct(product.id)}>Simpan</Button>
                        </DialogFooter>
                      </DialogContent>
                   </Dialog>

                   <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => {
                     if(confirm("Yakin ingin menghapus produk ini?")) deleteProduct(product.id);
                   }}>
                     <Trash2 className="w-4 h-4 text-destructive" />
                   </Button>
                 </div>
               </div>
               {i < products.length - 1 && <Separator />}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
