"use client";

import Link from "next/link";
import { useState } from "react";
import { ShoppingCart, Menu, X, User, Search } from "lucide-react";
import { useCart } from "@/lib/CartContext";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { cartCount } = useCart();

  return (
    <div className="bg-white sticky top-0 z-[100] border-b border-gray-100">
      <div className="container">
        <div className="flex items-center justify-between py-4">
          <div className="logo">
            <Link href="/" className="flex items-center gap-2 group">
              <div className="bg-primary p-1.5 rounded-lg group-hover:rotate-12 transition-transform">
                <ShoppingCart className="w-6 h-6 text-white" />
              </div>
              <h1 className="text-2xl font-black tracking-tighter text-gray-900">
                U<span className="text-primary">SHOP</span>
                <span className="text-[10px] uppercase tracking-widest text-gray-400 block -mt-1 font-bold">Global</span>
              </h1>
            </Link>
          </div>
          
          <nav className="flex items-center gap-8">
            <ul className={`flex gap-8 font-semibold transition-all ${isMenuOpen ? 'flex-col absolute top-full left-0 bg-white w-full text-center py-10 shadow-2xl z-50 border-t border-gray-100' : 'hidden lg:flex'}`}>
              <li><Link href="/" className="text-gray-600 hover:text-primary transition-colors">Marketplace</Link></li>
              <li><Link href="/products" className="text-gray-600 hover:text-primary transition-colors">Collections</Link></li>
              <li><Link href="/trending" className="text-gray-600 hover:text-primary transition-colors">Trending</Link></li>
              <li><Link href="/about" className="text-gray-600 hover:text-primary transition-colors">Our Mission</Link></li>
            </ul>
            
            <div className="flex items-center gap-5">
              <div className="hidden md:flex items-center bg-gray-100 px-4 py-2 rounded-full border border-transparent focus-within:border-primary/30 focus-within:bg-white transition-all">
                <Search className="w-4 h-4 text-gray-400" />
                <input type="text" placeholder="Search products..." className="bg-transparent border-none outline-none text-sm ml-2 w-40" />
              </div>

              <Link href="/cart" className="relative group p-2 hover:bg-gray-50 rounded-full transition-colors">
                <ShoppingCart className="w-6 h-6 text-gray-700 group-hover:text-primary transition-colors" />
                <span className="absolute top-0 right-0 bg-primary text-white text-[10px] w-5 h-5 rounded-full flex items-center justify-center font-bold border-2 border-white shadow-sm">{cartCount}</span>
              </Link>

              <Link href="/account" className="p-2 hover:bg-gray-50 rounded-full transition-colors">
                <User className="w-6 h-6 text-gray-700 hover:text-primary" />
              </Link>
              
              <button className="lg:hidden p-2 hover:bg-gray-100 rounded-full" onClick={() => setIsMenuOpen(!isMenuOpen)}>
                {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </nav>
        </div>
      </div>
    </div>
  );
}
