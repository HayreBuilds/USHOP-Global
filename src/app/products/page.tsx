"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import { useState } from "react";
import { SlidersHorizontal } from "lucide-react";

export default function ProductsPage() {
  const [sort, setSort] = useState("default");

  const allProducts = [
    { id: "1", name: "Red Printed T-Shirt", price: 50.00, image: "/img/product-1.jpg", rating: 4 },
    { id: "2", name: "Black Sports Shoes", price: 75.00, image: "/img/product-2.jpg", rating: 5 },
    { id: "3", name: "Grey Track Pants", price: 45.00, image: "/img/product-3.jpg", rating: 3 },
    { id: "4", name: "Blue Polo Shirt", price: 55.00, image: "/img/product-4.jpg", rating: 4 },
    { id: "5", name: "Silver Watch", price: 120.00, image: "/img/product-5.jpg", rating: 5 },
    { id: "6", name: "Black Leather Boots", price: 95.00, image: "/img/product-6.jpg", rating: 4 },
    { id: "7", name: "Designer Socks", price: 15.00, image: "/img/product-7.jpg", rating: 3 },
    { id: "8", name: "Carbon Fiber Watch", price: 150.00, image: "/img/product-8.jpg", rating: 5 },
    { id: "9", name: "Classic Black Watch", price: 110.00, image: "/img/product-9.jpg", rating: 4 },
    { id: "10", name: "Sports Sneakers", price: 85.00, image: "/img/product-10.jpg", rating: 5 },
    { id: "11", name: "Grey Running Shoes", price: 70.00, image: "/img/product-11.jpg", rating: 4 },
    { id: "12", name: "Black Joggers", price: 40.00, image: "/img/product-12.jpg", rating: 3 },
  ];

  return (
    <main>
      <Header />
      
      <div className="container py-20">
        <div className="flex flex-wrap items-center justify-between gap-6 mb-16">
          <h1 className="text-5xl font-black uppercase tracking-tighter text-gray-900">
            All <span className="text-primary">Products</span>
          </h1>
          
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 bg-gray-100 px-6 py-3 rounded-2xl border border-gray-200">
              <SlidersHorizontal className="w-4 h-4 text-gray-500" />
              <select 
                className="bg-transparent border-none outline-none font-bold text-sm text-gray-700 cursor-pointer"
                value={sort}
                onChange={(e) => setSort(e.target.value)}
              >
                <option value="default">Default Sorting</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Popularity</option>
              </select>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {allProducts.map(product => (
            <ProductCard key={product.id} {...product} />
          ))}
        </div>

        {/* Pagination */}
        <div className="flex justify-center gap-3 mt-20">
          <span className="w-12 h-12 flex items-center justify-center bg-primary text-white font-bold rounded-xl shadow-lg cursor-pointer">1</span>
          <span className="w-12 h-12 flex items-center justify-center bg-white text-gray-900 font-bold rounded-xl border border-gray-200 hover:bg-gray-100 transition-colors cursor-pointer">2</span>
          <span className="w-12 h-12 flex items-center justify-center bg-white text-gray-900 font-bold rounded-xl border border-gray-200 hover:bg-gray-100 transition-colors cursor-pointer">3</span>
          <span className="w-12 h-12 flex items-center justify-center bg-white text-gray-900 font-bold rounded-xl border border-gray-200 hover:bg-gray-100 transition-colors cursor-pointer">4</span>
          <span className="w-12 h-12 flex items-center justify-center bg-white text-gray-900 font-bold rounded-xl border border-gray-200 hover:bg-gray-100 transition-colors cursor-pointer">&#8594;</span>
        </div>
      </div>

      <Footer />
    </main>
  );
}
