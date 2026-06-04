"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useState } from "react";
import { User, Mail, Lock, LogIn, UserPlus } from "lucide-react";
import Link from "next/link";

export default function AccountPage() {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <main>
      <Header />
      
      <div className="bg-[#f8f9fb] py-20 min-h-[80vh] flex items-center">
        <div className="container">
          <div className="flex flex-wrap items-center justify-around gap-12">
            <div className="flex-1 min-w-[350px] hidden md:block">
              <img src="/img/image1.png" alt="USHOP Global" className="w-full h-auto drop-shadow-2xl" />
            </div>

            <div className="flex-1 min-w-[350px] max-w-[500px]">
              <div className="bg-white p-12 rounded-[40px] shadow-2xl border border-gray-50 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-2 bg-primary"></div>
                
                <div className="flex gap-10 mb-12 border-b border-gray-100">
                  <button 
                    onClick={() => setIsLogin(true)}
                    className={`pb-4 text-lg font-black uppercase tracking-tighter transition-all ${isLogin ? 'text-primary border-b-4 border-primary' : 'text-gray-300'}`}
                  >
                    Login
                  </button>
                  <button 
                    onClick={() => setIsLogin(false)}
                    className={`pb-4 text-lg font-black uppercase tracking-tighter transition-all ${!isLogin ? 'text-primary border-b-4 border-primary' : 'text-gray-300'}`}
                  >
                    Register
                  </button>
                </div>

                <form className="flex flex-col gap-6">
                  {!isLogin && (
                    <div className="flex items-center bg-gray-50 px-6 py-4 rounded-2xl border border-transparent focus-within:border-primary/30 focus-within:bg-white transition-all group">
                      <User className="w-5 h-5 text-gray-400 group-focus-within:text-primary" />
                      <input type="text" placeholder="Full Name" className="bg-transparent border-none outline-none text-sm ml-4 w-full font-medium" />
                    </div>
                  )}

                  <div className="flex items-center bg-gray-50 px-6 py-4 rounded-2xl border border-transparent focus-within:border-primary/30 focus-within:bg-white transition-all group">
                    <Mail className="w-5 h-5 text-gray-400 group-focus-within:text-primary" />
                    <input type="email" placeholder="Email Address" className="bg-transparent border-none outline-none text-sm ml-4 w-full font-medium" />
                  </div>

                  <div className="flex items-center bg-gray-50 px-6 py-4 rounded-2xl border border-transparent focus-within:border-primary/30 focus-within:bg-white transition-all group">
                    <Lock className="w-5 h-5 text-gray-400 group-focus-within:text-primary" />
                    <input type="password" placeholder="Password" className="bg-transparent border-none outline-none text-sm ml-4 w-full font-medium" />
                  </div>

                  <button className="w-full py-5 bg-gray-900 text-white rounded-2xl font-black text-lg hover:bg-primary transition-all shadow-xl shadow-gray-200 mt-4 flex items-center justify-center gap-3 active:scale-[0.98]">
                    {isLogin ? (
                      <>
                        <LogIn className="w-5 h-5" />
                        Sign In
                      </>
                    ) : (
                      <>
                        <UserPlus className="w-5 h-5" />
                        Create Account
                      </>
                    )}
                  </button>

                  <div className="text-center mt-6">
                    <Link href="#" className="text-sm font-bold text-gray-400 hover:text-primary transition-colors">
                      Forgot password?
                    </Link>
                  </div>
                </form>

                <div className="mt-10 pt-10 border-t border-gray-100 text-center">
                  <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-6">Or continue with</p>
                  <div className="flex justify-center gap-4">
                    <button className="w-14 h-14 bg-gray-50 rounded-2xl flex items-center justify-center hover:bg-white hover:shadow-lg transition-all border border-gray-100">
                      <img src="https://www.svgrepo.com/show/355037/google.svg" className="w-6 h-6" alt="Google" />
                    </button>
                    <button className="w-14 h-14 bg-gray-50 rounded-2xl flex items-center justify-center hover:bg-white hover:shadow-lg transition-all border border-gray-100">
                      <img src="https://www.svgrepo.com/show/448234/linkedin.svg" className="w-6 h-6" alt="LinkedIn" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}
