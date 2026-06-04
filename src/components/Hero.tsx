import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ShieldCheck, Truck, RotateCcw } from "lucide-react";

export default function Hero() {
  return (
    <div className="bg-[#f8f9fb] pt-12 pb-24 overflow-hidden">
      <div className="container">
        <div className="flex flex-wrap items-center justify-between gap-12">
          <div className="flex-1 min-w-[350px] relative z-10">
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              New Season 2026 Live
            </div>
            
            <h1 className="text-7xl font-black leading-[1.05] mb-8 text-gray-900 tracking-tight">
              ELEVATE YOUR <br /> 
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-orange-600">LIFESTYLE</span>
            </h1>
            
            <p className="text-xl text-gray-600 mb-10 max-w-lg leading-relaxed font-medium">
              Discover the global standard in luxury essentials. USHOP Global delivers curated excellence directly to your doorstep.
            </p>
            
            <div className="flex flex-wrap gap-5 items-center">
              <Link href="/products" className="group bg-gray-900 text-white px-10 py-5 rounded-2xl font-bold flex items-center gap-3 hover:bg-primary transition-all shadow-2xl shadow-gray-200">
                Explore Marketplace
                <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
              </Link>
              <Link href="/trending" className="font-bold text-gray-900 border-b-2 border-gray-900 pb-1 hover:text-primary hover:border-primary transition-all">
                View Trending
              </Link>
            </div>
            
            <div className="mt-16 grid grid-cols-3 gap-8 border-t border-gray-200 pt-10">
              <div className="flex items-center gap-3">
                <Truck className="w-5 h-5 text-primary" />
                <span className="text-xs font-bold uppercase tracking-tighter text-gray-500">Global Shipping</span>
              </div>
              <div className="flex items-center gap-3">
                <ShieldCheck className="w-5 h-5 text-primary" />
                <span className="text-xs font-bold uppercase tracking-tighter text-gray-500">Secure Checkout</span>
              </div>
              <div className="flex items-center gap-3">
                <RotateCcw className="w-5 h-5 text-primary" />
                <span className="text-xs font-bold uppercase tracking-tighter text-gray-500">Easy Returns</span>
              </div>
            </div>
          </div>
          
          <div className="flex-1 min-w-[400px] relative">
            <div className="absolute -top-10 -right-10 w-full h-full bg-primary/5 rounded-[40px] -rotate-6 -z-10"></div>
            <div className="relative rounded-[40px] overflow-hidden shadow-2xl transform hover:rotate-1 transition-transform duration-700">
              <Image 
                src="/img/image1.png" 
                alt="USHOP Global Collection" 
                width={800} 
                height={900} 
                priority
                className="w-full h-auto object-cover"
              />
              <div className="absolute top-8 left-8 bg-white/90 backdrop-blur-md p-6 rounded-3xl shadow-xl border border-white/20">
                <p className="text-3xl font-black text-gray-900">4.9/5</p>
                <div className="flex text-orange-400 mb-1">★★★★★</div>
                <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Global Satisfaction</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
