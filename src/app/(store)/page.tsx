import prisma from '@/lib/prisma'
import Link from 'next/link'
import ProductCard from '@/components/store/ProductCard'
import { ArrowRight } from 'lucide-react'

export default async function HomePage() {
  const newArrivals = await prisma.product.findMany({
    orderBy: {
      createdAt: 'desc',
    },
    take: 4,
  })

  return (
    <div>
      {/* 1. Hero Carousel Section - Now Responsive */}
      <section className="w-full h-[80vh] lg:h-[60vh] bg-gray-300 bg-[url('/hero-bg.jpg')] bg-cover bg-center flex items-center justify-center text-center">
        {/* We'll use a background image here later. For now, a placeholder. */}
        <div className="bg-black bg-opacity-50 p-6 md:p-8 rounded-lg">
          <h1 className="text-3xl md:text-5xl font-bold text-white tracking-wider">Exclusive Handwoven Sarees</h1>
          <p className="text-lg md:text-xl text-gray-200 mt-4">Discover the timeless art of Odisha's weavers.</p>
          <Link href="/category/all">
            <button className="mt-8 px-8 py-3 bg-brand-maroon text-white font-semibold rounded-lg hover:bg-opacity-90 transition-colors">
              Shop Now
            </button>
          </Link>
        </div>
      </section>

      {/* 2. New Arrivals Section - Now Responsive */}
      <section className="py-12 md:py-16">
        <div className="container mx-auto px-6">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-2xl md:text-3xl font-bold text-brand-maroon">New Arrivals</h2>
            <Link href="/category/new-arrivals" className="flex items-center text-brand-maroon hover:underline">
              <span>View All</span>
              <ArrowRight className="ml-2" size={20} />
            </Link>
          </div>
          {/* RESPONSIVE GRID: 1 col on mobile, 2 on tablet, 4 on desktop */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {newArrivals.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* 3. Welcome to APA Section */}
      <section className="bg-gray-50 py-12 md:py-16">
         <div className="container mx-auto px-6 text-center max-w-4xl">
           <h2 className="text-2xl md:text-3xl font-bold text-gray-800">Welcome to APA Saree House</h2>
           <p className="mt-4 text-base md:text-lg text-gray-600">
             Our mission is to preserve Odisha’s weaving legacy while offering modern women elegant drapes that blend tradition with style. By choosing us, you’re not just wearing a saree—you’re wearing a piece of Odisha’s heritage.
           </p>
           <p className="mt-4 font-semibold text-lg md:text-xl">✨ Authentic. Handcrafted. Timeless. ✨</p>
         </div>
      </section>
    </div>
  )
}