import Link from 'next/link'
import { Facebook, Instagram, Twitter } from 'lucide-react'

const Footer = () => {
  return (
    <footer className="bg-brand-maroon text-brand-white">
      <div className="container mx-auto px-6 py-8">
        <div className="flex flex-col items-center text-center">
           <h2 className="text-2xl font-bold">APA SAREE HOUSE</h2>
           <p className="mt-2 text-sm text-gray-300">Authentic. Handcrafted. Timeless.</p>
           
           <div className="flex space-x-6 mt-6">
              <a href="#" target="_blank" rel="noopener noreferrer" className="hover:text-gray-300">
                <Facebook />
              </a>
              <a href="#" target="_blank" rel="noopener noreferrer" className="hover:text-gray-300">
                <Instagram />
              </a>
              <a href="#" target="_blank" rel="noopener noreferrer" className="hover:text-gray-300">
                <Twitter />
              </a>
           </div>

           <div className="mt-6 text-sm text-gray-400">
             © {new Date().getFullYear()} APA SAREE HOUSE. All Rights Reserved.
           </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer