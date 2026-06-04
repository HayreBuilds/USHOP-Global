"use client";

import Image from "next/image";
import Link from "next/link";
import { Star, ShoppingCart } from "lucide-react";
import { useCart } from "@/lib/CartContext";

interface ProductCardProps {
  id: string;
  name: string;
  price: number;
  image: string;
  rating: number;
}

export default function ProductCard({ id, name, price, image, rating }: ProductCardProps) {
  const { addToCart } = useCart();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart({ id, name, price, image });
  };

  return (
    <div className="flex-1 min-w-[200px] p-5 hover:-translate-y-2 transition-transform cursor-pointer group bg-white rounded-2xl border border-gray-50 shadow-sm hover:shadow-xl relative overflow-hidden">
      <Link href={`/products/${id}`}>
        <div className="overflow-hidden rounded-xl mb-4 relative aspect-[3/4]">
          <Image 
            src={image} 
            alt={name} 
            fill
            className="object-cover group-hover:scale-105 transition-transform"
          />
          <button 
            onClick={handleAddToCart}
            className="absolute bottom-4 right-4 bg-primary text-white p-3 rounded-xl shadow-lg translate-y-20 group-hover:translate-y-0 transition-transform hover:bg-gray-900"
          >
            <ShoppingCart className="w-5 h-5" />
          </button>
        </div>
        <h4 className="font-bold text-gray-800 mb-2 truncate">{name}</h4>
        <div className="flex text-orange-400 mb-2">
          {[...Array(5)].map((_, i) => (
            <Star 
              key={i} 
              className={`w-3 h-3 ${i < rating ? 'fill-orange-400' : 'text-gray-200'}`} 
            />
          ))}
        </div>
        <p className="text-gray-900 font-black text-lg">${price.toFixed(2)}</p>
      </Link>
    </div>
  );
}
