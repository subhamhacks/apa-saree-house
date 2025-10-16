import Link from 'next/link'
import Image from 'next/image'
import { Heart, ShoppingCart } from 'lucide-react'

// Define the type for our product prop to ensure type safety
type ProductCardProps = {
  product: {
    id: string;
    name: string;
    price: number;
    images: any; // Allow 'any' for now since Prisma JSON can be complex
  }
}

const ProductCard = ({ product }: ProductCardProps) => {
  // Ensure images is an array before trying to access an index
  const imageUrl = Array.isArray(product.images) && product.images.length > 0 
    ? product.images[0] 
    : '/placeholder.png'; // A fallback image

  return (
    <div className="group border rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300">
      <Link href={`/product/${product.id}`}>
        <div className="relative w-full h-80 overflow-hidden">
          <Image
            src={imageUrl}
            alt={product.name}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-110"
          />
        </div>
      </Link>
      <div className="p-4 bg-white">
        <h3 className="text-lg font-semibold truncate text-gray-800">{product.name}</h3>
        <p className="text-xl font-bold text-brand-maroon mt-2">₹{product.price.toLocaleString('en-IN')}</p>
        <div className="flex justify-between items-center mt-4">
          <button className="flex items-center justify-center w-10 h-10 border rounded-full text-gray-600 hover:bg-brand-maroon hover:text-white transition-colors" aria-label="Add to Wishlist">
            <Heart size={20} />
          </button>
          <button className="flex items-center justify-center flex-grow ml-4 px-4 py-2 bg-gray-800 text-white rounded-lg hover:bg-gray-900 transition-colors">
            <ShoppingCart size={20} className="mr-2" />
            <span>Add to Cart</span>
          </button>
        </div>
      </div>
    </div>
  )
}

export default ProductCard