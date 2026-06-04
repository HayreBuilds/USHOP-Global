import Header from "@/components/Header";
import Hero from "@/components/Hero";
import ProductCard from "@/components/ProductCard";
import Footer from "@/components/Footer";
import Image from "next/image";
import Link from "next/link";

export default function Home() {
  const featuredProducts = [
    { id: "1", name: "Red Printed T-Shirt", price: 50.00, image: "/img/product-1.jpg", rating: 4 },
    { id: "2", name: "Black Sports Shoes", price: 75.00, image: "/img/product-2.jpg", rating: 5 },
    { id: "3", name: "Grey Track Pants", price: 45.00, image: "/img/product-3.jpg", rating: 3 },
    { id: "4", name: "Blue Polo Shirt", price: 55.00, image: "/img/product-4.jpg", rating: 4 },
  ];

  const latestProducts = [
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
      <Hero />

      {/* Categories */}
      <section className="py-20">
        <div className="container">
          <div className="flex flex-wrap gap-6 justify-between">
            <div className="flex-1 min-w-[300px] overflow-hidden rounded-2xl relative group cursor-pointer">
              <Image src="/img/category-1.jpg" alt="Category 1" width={400} height={500} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors flex items-center justify-center">
                <span className="text-white text-2xl font-bold border-2 border-white px-6 py-2 uppercase tracking-tighter">Athleisure</span>
              </div>
            </div>
            <div className="flex-1 min-w-[300px] overflow-hidden rounded-2xl relative group cursor-pointer">
              <Image src="/img/category-2.jpg" alt="Category 2" width={400} height={500} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors flex items-center justify-center">
                <span className="text-white text-2xl font-bold border-2 border-white px-6 py-2 uppercase tracking-tighter">Footwear</span>
              </div>
            </div>
            <div className="flex-1 min-w-[300px] overflow-hidden rounded-2xl relative group cursor-pointer">
              <Image src="/img/category-3.jpg" alt="Category 3" width={400} height={500} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors flex items-center justify-center">
                <span className="text-white text-2xl font-bold border-2 border-white px-6 py-2 uppercase tracking-tighter">Essentials</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-10">
        <div className="container text-center">
          <h2 className="text-3xl font-black mb-2 uppercase tracking-tighter">Featured Products</h2>
          <div className="w-20 h-1 bg-primary mx-auto mb-12 rounded-full"></div>
          <div className="flex flex-wrap gap-4">
            {featuredProducts.map(product => (
              <ProductCard key={product.id} {...product} />
            ))}
          </div>
        </div>
      </section>

      {/* Latest Products */}
      <section className="py-20">
        <div className="container text-center">
          <h2 className="text-3xl font-black mb-2 uppercase tracking-tighter">Latest Products</h2>
          <div className="w-20 h-1 bg-primary mx-auto mb-12 rounded-full"></div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {latestProducts.map(product => (
              <ProductCard key={product.id} {...product} />
            ))}
          </div>
        </div>
      </section>

      {/* Offer */}
      <section className="bg-gradient-to-r from-primary to-[#ff8a7a] py-20 my-20 overflow-hidden">
        <div className="container">
          <div className="flex flex-wrap items-center">
            <div className="flex-1 min-w-[300px]">
              <Image src="/img/exclusive.png" alt="Exclusive Offer" width={600} height={600} className="w-full h-auto drop-shadow-2xl" />
            </div>
            <div className="flex-1 min-w-[300px] text-white pl-0 md:pl-20">
              <p className="uppercase tracking-[0.3em] font-bold text-sm mb-4">Exclusively Available on VogueVault</p>
              <h2 className="text-5xl font-black mb-6 leading-tight">Smart Band 4</h2>
              <p className="mb-8 opacity-90 leading-relaxed max-w-md text-lg">
                The Mi Smart Band 4 features a 39.9% larger (than Mi Band 3) AMOLED color full-touch display with adjustable brightness.
              </p>
              <Link href="/products" className="px-10 py-4 bg-white text-primary font-bold rounded-full hover:scale-105 transition-transform shadow-2xl">
                Buy Now &#8594;
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {[1, 2, 3].map(i => (
              <div key={i} className="text-center p-10 shadow-2xl rounded-3xl hover:-translate-y-3 transition-transform bg-white border border-gray-50">
                <p className="text-5xl text-primary font-serif mb-6 opacity-30">"</p>
                <p className="text-gray-600 mb-8 italic leading-relaxed">
                  "The quality of products at VogueVault is unmatched. From the packaging to the actual product, everything screams luxury and care."
                </p>
                <div className="flex justify-center text-primary mb-6">
                  {[...Array(5)].map((_, j) => <span key={j}>★</span>)}
                </div>
                <Image src={`/img/user-${i}.png`} alt="User" width={60} height={60} className="mx-auto rounded-full border-4 border-primary/20 p-1 mb-4" />
                <h3 className="font-bold text-gray-900 uppercase tracking-widest text-sm">Customer Review</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Brands */}
      <section className="py-20 opacity-40 grayscale hover:grayscale-0 transition-all">
        <div className="container">
          <div className="flex flex-wrap justify-between items-center gap-10">
            <Image src="/img/logo-godrej.png" alt="Godrej" width={160} height={60} />
            <Image src="/img/logo-oppo.png" alt="Oppo" width={160} height={60} />
            <Image src="/img/logo-coca-cola.png" alt="Coca Cola" width={160} height={60} />
            <Image src="/img/logo-paypal.png" alt="Paypal" width={160} height={60} />
            <Image src="/img/logo-philips.png" alt="Philips" width={160} height={60} />
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
