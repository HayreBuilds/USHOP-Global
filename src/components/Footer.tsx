import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="bg-black text-[#8a8a8a] py-16 text-sm mt-20">
      <div className="container">
        <div className="flex flex-wrap gap-8 justify-between">
          <div className="flex-1 min-w-[250px] text-center mb-8">
            <h3 className="text-white mb-5 font-bold text-lg">Download Our App</h3>
            <p className="mb-5">Download App for Android and ios mobile phone.</p>
            <div className="flex justify-center gap-4">
              <Image src="/img/play-store.png" alt="Play Store" width={140} height={42} className="cursor-pointer" />
              <Image src="/img/app-store.png" alt="App Store" width={140} height={42} className="cursor-pointer" />
            </div>
          </div>
          
          <div className="flex-1 min-w-[250px] text-center mb-8">
            <div className="mb-5 flex justify-center">
              <Image src="/img/logo-white.png" alt="RedStore Logo" width={180} height={60} />
            </div>
            <p>Our Purpose Is To Sustainably Make the Pleasure and Benefits of Sports Accessible to the Many.</p>
          </div>
          
          <div className="flex-1 min-w-[150px] text-center mb-8">
            <h3 className="text-white mb-5 font-bold text-lg">Useful Links</h3>
            <ul className="flex flex-col gap-2">
              <li><Link href="#" className="hover:text-white transition-colors">Coupons</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Blog Post</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Return Policy</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Join Affiliate</Link></li>
            </ul>
          </div>
          
          <div className="flex-1 min-w-[150px] text-center mb-8">
            <h3 className="text-white mb-5 font-bold text-lg">Follow Us</h3>
            <ul className="flex flex-col gap-2">
              <li><Link href="#" className="hover:text-white transition-colors">Facebook</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Twitter</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Instagram</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">YouTube</Link></li>
            </ul>
          </div>
        </div>
        
        <hr className="border-none bg-[#b5b5b5] h-[1px] my-5" />
        <p className="text-center">Copyright 2026 - HayreBuilds Enterprise</p>
      </div>
    </footer>
  );
}
