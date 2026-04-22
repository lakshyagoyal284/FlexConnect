'use client'

import Link from 'next/link'
import { useState, useEffect } from 'react'
import { Menu, X, Search, User, LogIn } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useRouter } from 'next/navigation'

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const router = useRouter()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }

    // Check if user is logged in (you can replace this with your actual auth logic)
    const checkAuthStatus = () => {
      const user = localStorage.getItem('user') || sessionStorage.getItem('user')
      setIsLoggedIn(!!user)
    }

    window.addEventListener('scroll', handleScroll)
    checkAuthStatus()
    
    // Listen for storage changes (for login/logout)
    const handleStorageChange = () => checkAuthStatus()
    window.addEventListener('storage', handleStorageChange)
    
    return () => {
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('storage', handleStorageChange)
    }
  }, [])

  const handleFindTrainersClick = (e: React.MouseEvent) => {
    e.preventDefault()
    if (isLoggedIn) {
      router.push('/trainers')
    } else {
      // Redirect to login page with return URL
      router.push('/login?returnTo=/trainers')
    }
  }

  return (
    <header className={`sticky top-0 z-50 w-full transition-all duration-300 ${
      isScrolled 
        ? 'border-b border-slate-200 bg-white/95 backdrop-blur-lg shadow-lg' 
        : 'border-b border-white/10 bg-white/10 backdrop-blur-lg'
    }`}>
      <div className="container flex h-16 items-center justify-between">
        <div className="flex items-center space-x-8">
          <Link href="/" className="flex items-center space-x-3 group">
            <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-white via-gray-50 to-slate-100 flex items-center justify-center shadow-lg transform transition-all duration-300 group-hover:scale-110 group-hover:rotate-3 group-hover:shadow-2xl p-1 border border-gray-200">
              <img 
                src="/logo.png" 
                alt="FlexConnect Logo" 
                className="w-full h-full object-contain"
              />
            </div>
            <span className={`text-2xl font-black transition-all duration-300 tracking-tight ${
              isScrolled 
                ? 'bg-gradient-to-r from-emerald-600 via-blue-600 to-indigo-600 bg-clip-text text-transparent' 
                : 'bg-gradient-to-r from-white via-blue-100 to-emerald-100 bg-clip-text text-transparent'
            } group-hover:scale-105`}>
              Flex<span className="font-black bg-gradient-to-r from-emerald-400 to-blue-400 bg-clip-text text-transparent">Connect</span>
            </span>
          </Link>
          
          <nav className="hidden md:flex items-center space-x-6">
            <a 
              href="/trainers" 
              onClick={handleFindTrainersClick}
              className={`transition-colors duration-300 cursor-pointer ${
                isScrolled ? 'text-slate-600 hover:text-slate-900' : 'text-white/80 hover:text-white'
              }`}
            >
              Find Trainers
            </a>
            <Link href="/how-it-works" className={`transition-colors duration-300 ${
              isScrolled ? 'text-slate-600 hover:text-slate-900' : 'text-white/80 hover:text-white'
            }`}>
              How It Works
            </Link>
            <Link href="/pricing" className={`transition-colors duration-300 ${
              isScrolled ? 'text-slate-600 hover:text-slate-900' : 'text-white/80 hover:text-white'
            }`}>
              Pricing
            </Link>
          </nav>
        </div>

        <div className="flex items-center space-x-4">
          <Button 
            variant="ghost" 
            size="sm" 
            className={`hidden md:flex items-center space-x-2 transition-colors duration-300 ${
              isScrolled 
                ? 'text-slate-600 hover:text-slate-900 hover:bg-slate-100' 
                : 'text-white/80 hover:text-white hover:bg-white/10'
            }`}
          >
            <Search className="h-4 w-4" />
            <span>Search</span>
          </Button>
          
          <Button 
            variant="outline" 
            size="sm" 
            className={`hidden md:flex items-center space-x-2 transition-colors duration-300 ${
              isScrolled 
                ? 'border-slate-300 text-slate-900 hover:bg-slate-50' 
                : 'border-emerald-400/50 text-white hover:bg-white/10 hover:border-emerald-400'
            }`}
          >
            <LogIn className="h-4 w-4" />
            <span style={{ color: 'inherit', opacity: 1 }}>Sign In</span>
          </Button>
          
          <Button 
            size="sm" 
            className="hidden md bg-gradient-to-r from-emerald-500 to-blue-500 hover:from-emerald-600 hover:to-blue-600 text-white border-0"
          >
            Get Started
          </Button>

          <Button
            variant="ghost"
            size="sm"
            className={`md:hidden transition-colors duration-300 ${
              isScrolled ? 'text-slate-600 hover:text-slate-900' : 'text-white/80 hover:text-white'
            }`}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
      </div>

      {isMenuOpen && (
        <div className={`md:hidden border-t backdrop-blur-lg transition-colors duration-300 ${
          isScrolled 
            ? 'border-slate-200 bg-white/95' 
            : 'border-white/10 bg-white/10'
        }`}>
          <div className="container py-4 space-y-4">
            <a 
              href="/trainers" 
              onClick={handleFindTrainersClick}
              className={`block transition-colors duration-300 cursor-pointer ${
                isScrolled ? 'text-slate-600 hover:text-slate-900' : 'text-white/80 hover:text-white'
              }`}
            >
              Find Trainers
            </a>
            <Link href="/how-it-works" className={`block transition-colors duration-300 ${
              isScrolled ? 'text-slate-600 hover:text-slate-900' : 'text-white/80 hover:text-white'
            }`}>
              How It Works
            </Link>
            <Link href="/pricing" className={`block transition-colors duration-300 ${
              isScrolled ? 'text-slate-600 hover:text-slate-900' : 'text-white/80 hover:text-white'
            }`}>
              Pricing
            </Link>
            <div className={`flex flex-col space-y-2 pt-4 border-t transition-colors duration-300 ${
              isScrolled ? 'border-slate-200' : 'border-white/10'
            }`}>
              <Button 
                variant="outline" 
                size="sm" 
                className={`w-full transition-colors duration-300 ${
                  isScrolled 
                    ? 'border-slate-300 text-slate-900 hover:bg-slate-50' 
                    : 'border-emerald-400/50 text-white hover:bg-white/10'
                }`}
              >
                <span style={{ color: 'inherit !important', opacity: 1 }}>Sign In</span>
              </Button>
              <Button 
                size="sm" 
                className="w-full bg-gradient-to-r from-emerald-500 to-blue-500 hover:from-emerald-600 hover:to-blue-600 text-white border-0"
              >
                Get Started
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
