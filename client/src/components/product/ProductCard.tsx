import { Product } from "@/lib/mockData";
import { Link } from "wouter";
import { Star, MapPin, BadgeCheck, Store } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardFooter } from "@/components/ui/card";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <Link href={`/product/${product.id}`}>
      <a className="block h-full group">
        <Card className="h-full overflow-hidden border-none shadow-sm hover:shadow-md transition-all duration-300 bg-card">
          <div className="relative aspect-[3/4] overflow-hidden bg-secondary/20">
            <img 
              src={product.image} 
              alt={product.title}
              className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
            />
            {product.discount && (
              <Badge className="absolute top-2 right-2 bg-destructive text-white border-none font-bold">
                {product.discount}% OFF
              </Badge>
            )}
            {product.mall && (
              <Badge className="absolute top-2 left-2 bg-red-600 text-white border-none flex items-center gap-1 text-[10px] px-1.5 h-5">
                <Store className="h-3 w-3" /> Mall
              </Badge>
            )}
            {product.star && (
              <Badge className="absolute top-2 left-2 bg-orange-500 text-white border-none flex items-center gap-1 text-[10px] px-1.5 h-5">
                <Star className="h-3 w-3 fill-current" /> Star
              </Badge>
            )}
          </div>
          
          <CardContent className="p-3">
            <h3 className="font-medium text-sm line-clamp-2 min-h-[2.5em] group-hover:text-primary transition-colors">
              {product.title}
            </h3>
            
            <div className="mt-2 space-y-1">
              <div className="font-bold text-primary text-lg">
                Rp{product.price.toLocaleString('id-ID')}
              </div>
              {product.originalPrice && (
                <div className="text-xs text-muted-foreground line-through">
                  Rp{product.originalPrice.toLocaleString('id-ID')}
                </div>
              )}
            </div>
          </CardContent>

          <CardFooter className="p-3 pt-0 flex flex-col gap-2 items-start text-xs text-muted-foreground">
            <div className="flex items-center gap-1 w-full justify-between">
              <div className="flex items-center gap-1 text-yellow-500">
                <Star className="h-3 w-3 fill-current" />
                <span>{product.rating}</span>
              </div>
              <span>{product.sold} Terjual</span>
            </div>
            <div className="flex items-center gap-1 w-full">
              <MapPin className="h-3 w-3" />
              <span className="truncate">{product.location}</span>
            </div>
          </CardFooter>
        </Card>
      </a>
    </Link>
  );
}
