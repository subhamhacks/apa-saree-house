"use client"; // This is required because we are using a hook (useState)

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Home, Info, LayoutGrid, HelpCircle, User, ShoppingCart, Heart, Menu, X } from 'lucide-react';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="bg-brand-white shadow-md sticky top-0 z-50">
      <nav className="container mx-auto px-6 flex justify-between items-center relative h-20">
        {/* Left side: Desktop Navigation Links (hidden on mobile) */}
        <div className="hidden lg:flex items-center space-x-8">
          <Link href="/" className="flex items-center space-x-2 text-brand-maroon hover:text-opacity-80 transition-colors">
            <Home size={20} /> <span>Home</span>
          </Link>
          <Link href="/about" className="flex items-center space-x-2 text-brand-maroon hover:text-opacity-80 transition-colors">
            <Info size={20} /> <span>About</span>
          </Link>
          <Link href="/category" className="flex items-center space-x-2 text-brand-maroon hover:text-opacity-80 transition-colors">
            <LayoutGrid size={20} /> <span>Categories</span>
          </Link>
          <Link href="/faq" className="flex items-center space-x-2 text-brand-maroon hover:text-opacity-80 transition-colors">
            <HelpCircle size={20} /> <span>FAQ</span>
          </Link>
        </div>

        {/* Mobile menu button (Hamburger Icon) - only shows on screens smaller than lg */}
        <div className="lg:hidden">
          <button onClick={() => setIsMenuOpen(!isMenuOpen)} aria-label="Toggle menu">
            {isMenuOpen ? <X size={28} className="text-brand-maroon"/> : <Menu size={28} className="text-brand-maroon"/>}
          </button>
        </div>

        {/* Center: Logo */}
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
          <Link href="/">
            <Image src="/logo.png" alt="APA SAREE HOUSE Logo" width={80} height={80} priority />
          </Link>
        </div>

        {/* Right side: Icons */}
        <div className="flex items-center space-x-4 md:space-x-6">
          <Link href="/wishlist" aria-label="Wishlist">
            <Heart className="text-brand-maroon hover:text-opacity-80 transition-colors" />
          </Link>
          <Link href="/cart" aria-label="Cart">
            <ShoppingCart className="text-brand-maroon hover:text-opacity-80 transition-colors" />
          </Link>
          <Link href="/login" aria-label="Login or Sign Up">
            <User className="text-brand-maroon hover:text-opacity-80 transition-colors" />
          </Link>
        </div>
      </nav>

      {/* Mobile Dropdown Menu */}
      {isMenuOpen && (
        <div className="lg:hidden bg-white shadow-lg absolute w-full">
          <div className="flex flex-col items-start p-4 space-y-4">
            <Link href="/" className="flex items-center space-x-3" onClick={() => setIsMenuOpen(false)}>
              <Home size={20} /> <span>Home</span>
            </Link>
            <Link href="/about" className="flex items-center space-x-3" onClick={() => setIsMenuOpen(false)}>
              <Info size={20} /> <span>About</span>
            </Link>
            <Link href="/category" className="flex items-center space-x-3" onClick={() => setIsMenuOpen(false)}>
              <LayoutGrid size={20} /> <span>Categories</span>
            </Link>
            <Link href="/faq" className="flex items-center space-x-3" onClick={() => setIsMenuOpen(false)}>
              <HelpCircle size={20} /> <span>FAQ</span>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;