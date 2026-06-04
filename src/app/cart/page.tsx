"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useCart } from "@/lib/CartContext";
import Image from "next/image";
import { Trash2, Plus, Minus, ArrowLeft, ShoppingBag } from "lucide-react";
import Link from "next/link";

export default function CartPage() {
  const { cart, removeFromCart, updateQuantity, cartTotal } = useCart();

  return (
    <main>
      <Header />
      
      <div className="container py-20 min-h-[60vh]">
        <div className="flex items-center gap-4 mb-10">
          <Link href="/products" className="p-2 hover:bg-gray-100 rounded-full">
            <ArrowLeft className="w-6 h-6" />
          </Link>
          <h1 className="text-4xl font-black uppercase tracking-tighter text-gray-900">Your Shopping Bag</h1>
        </div>

        {cart.length === 0 ? (
          <div className="text-center py-24 bg-gray-50 rounded-[40px] border-2 border-dashed border-gray-200">
            <div className="bg-gray-200 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-8">
              <ShoppingBag className="w-10 h-10 text-gray-400" />
            </div>
            <h2 className="text-3xl font-black mb-6 text-gray-400 uppercase tracking-tighter">Your bag is empty</h2>
            <Link href="/products" className="btn !my-0 shadow-xl shadow-primary/20">Start Shopping</Link>
          </div>
        ) : (
          <div className="flex flex-wrap gap-12">
            <div className="flex-[2] min-w-[400px]">
              <div className="flex flex-col gap-6">
                {cart.map((item) => (
                  <div key={item.id} className="flex items-center gap-6 p-6 bg-white rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                    <div className="relative w-24 h-32 rounded-xl overflow-hidden shadow-md">
                      <Image src={item.image} alt={item.name} fill className="object-cover" />
                    </div>
                    
                    <div className="flex-1">
                      <h3 className="text-lg font-bold text-gray-900 mb-1 leading-tight">{item.name}</h3>
                      <p className="text-primary font-black mb-4">${item.price.toFixed(2)}</p>
                      
                      <div className="flex items-center gap-6">
                        <div className="flex items-center bg-gray-100 rounded-2xl p-1 border border-gray-200">
                          <button 
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="w-10 h-10 flex items-center justify-center hover:bg-white rounded-xl hover:text-primary transition-all shadow-sm"
                          >
                            <Minus className="w-4 h-4" />
                          </button>
                          <span className="w-10 text-center font-black text-gray-900">{item.quantity}</span>
                          <button 
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="w-10 h-10 flex items-center justify-center hover:bg-white rounded-xl hover:text-primary transition-all shadow-sm"
                          >
                            <Plus className="w-4 h-4" />
                          </button>
                        </div>
                        
                        <button 
                          onClick={() => removeFromCart(item.id)}
                          className="text-gray-400 hover:text-red-500 transition-colors p-2 hover:bg-red-50 rounded-xl"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </div>
                    </div>
                    
                    <div className="text-right hidden sm:block">
                      <p className="text-[10px] uppercase font-bold text-gray-400 tracking-widest mb-1">Subtotal</p>
                      <p className="text-2xl font-black text-gray-900">${(item.price * item.quantity).toFixed(2)}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex-1 min-w-[350px]">
              <div className="bg-gray-900 text-white p-10 rounded-[40px] sticky top-28 shadow-2xl overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 rounded-full blur-3xl -mr-10 -mt-10"></div>
                
                <h2 className="text-2xl font-black mb-10 uppercase tracking-tighter relative z-10">Order Summary</h2>
                
                <div className="flex flex-col gap-5 mb-10 relative z-10">
                  <div className="flex justify-between text-gray-400">
                    <span className="font-medium">Subtotal</span>
                    <span className="font-bold text-white">${cartTotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-gray-400">
                    <span className="font-medium">Global Shipping</span>
                    <span className="text-green-400 font-bold uppercase text-xs tracking-widest bg-green-400/10 px-3 py-1 rounded-full">Complimentary</span>
                  </div>
                  <div className="flex justify-between text-gray-400">
                    <span className="font-medium">Estimated Tax</span>
                    <span className="font-bold text-white">$0.00</span>
                  </div>
                  <div className="h-[1px] bg-white/10 my-4"></div>
                  <div className="flex justify-between items-end">
                    <div>
                      <p className="text-[10px] uppercase font-bold text-gray-500 tracking-[0.2em] mb-1">Total Payable</p>
                      <p className="text-4xl font-black text-primary tracking-tighter">${cartTotal.toFixed(2)}</p>
                    </div>
                  </div>
                </div>

                <button className="w-full py-6 bg-primary text-white rounded-2xl font-black text-lg hover:bg-white hover:text-primary transition-all shadow-xl shadow-primary/20 active:scale-[0.98]">
                  Proceed to Checkout
                </button>
                
                <div className="mt-8 flex flex-col gap-4 relative z-10">
                  <p className="text-[10px] text-center uppercase tracking-widest text-gray-500 font-bold">
                    Secure Enterprise Payment
                  </p>
                  <div className="flex justify-center gap-4 opacity-50 grayscale hover:opacity-100 hover:grayscale-0 transition-all">
                    <div className="w-10 h-6 bg-white/10 rounded flex items-center justify-center text-[8px] font-bold">VISA</div>
                    <div className="w-10 h-6 bg-white/10 rounded flex items-center justify-center text-[8px] font-bold">MC</div>
                    <div className="w-10 h-6 bg-white/10 rounded flex items-center justify-center text-[8px] font-bold">AMEX</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      <Footer />
    </main>
  );
}
