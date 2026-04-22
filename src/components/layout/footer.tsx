import Link from 'next/link'
import { Mail, Phone, MapPin, MessageCircle, Share2, Heart } from 'lucide-react'

export function Footer() {
  return (
    <footer className="bg-slate-900 text-white">
      <div className="container py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <div className="flex items-center space-x-3 group">
              <div className="h-8 w-8 rounded-xl bg-gradient-to-br from-white via-gray-50 to-slate-100 flex items-center justify-center shadow-lg transform transition-all duration-300 group-hover:scale-110 group-hover:rotate-3 group-hover:shadow-2xl p-1 border border-gray-200">
                <img 
                  src="/logo.png" 
                  alt="FlexConnect Logo" 
                  className="w-full h-full object-contain"
                />
              </div>
              <span className="text-2xl font-black transition-all duration-300 tracking-tight bg-gradient-to-r from-white via-blue-100 to-emerald-100 bg-clip-text text-transparent group-hover:scale-105">
                Flex<span className="font-black bg-gradient-to-r from-emerald-400 to-blue-400 bg-clip-text text-transparent">Connect</span>
              </span>
            </div>
            <p className="text-slate-400 text-sm">
              Connect with certified personal trainers and yoga instructors for online and in-person sessions.
            </p>
            <div className="flex space-x-4">
              <MessageCircle className="h-5 w-5 text-slate-400 hover:text-emerald-400 cursor-pointer transition-colors" />
              <Share2 className="h-5 w-5 text-slate-400 hover:text-emerald-400 cursor-pointer transition-colors" />
              <Heart className="h-5 w-5 text-slate-400 hover:text-emerald-400 cursor-pointer transition-colors" />
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="font-semibold text-lg">For Clients</h3>
            <ul className="space-y-2 text-slate-400 text-sm">
              <li>
                <Link href="/trainers" className="hover:text-emerald-400 transition-colors">
                  Find Trainers
                </Link>
              </li>
              <li>
                <Link href="/how-it-works" className="hover:text-emerald-400 transition-colors">
                  How It Works
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="hover:text-emerald-400 transition-colors">
                  Pricing
                </Link>
              </li>
              <li>
                <Link href="/success-stories" className="hover:text-emerald-400 transition-colors">
                  Success Stories
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-4">
            <h3 className="font-semibold text-lg">For Trainers</h3>
            <ul className="space-y-2 text-slate-400 text-sm">
              <li>
                <Link href="/trainer-signup" className="hover:text-emerald-400 transition-colors">
                  Join as Trainer
                </Link>
              </li>
              <li>
                <Link href="/trainer-resources" className="hover:text-emerald-400 transition-colors">
                  Resources
                </Link>
              </li>
              <li>
                <Link href="/trainer-support" className="hover:text-emerald-400 transition-colors">
                  Support
                </Link>
              </li>
              <li>
                <Link href="/community" className="hover:text-emerald-400 transition-colors">
                  Community
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-4">
            <h3 className="font-semibold text-lg">Contact</h3>
            <ul className="space-y-2 text-slate-400 text-sm">
              <li className="flex items-center space-x-2">
                <Mail className="h-4 w-4" />
                <span>lakshya.goyal2106206@gmail.com</span>
              </li>
              <li className="flex items-center space-x-2">
                <Phone className="h-4 w-4" />
                <span>6207880543</span>
              </li>
              <li className="flex items-center space-x-2">
                <MapPin className="h-4 w-4" />
                <span>Based in Pune, India</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 mt-8 pt-8 text-center text-slate-400 text-sm">
          <p>&copy; 2026 FlexConnect. All rights reserved.</p>
          <div className="flex justify-center space-x-6 mt-4">
            <Link href="/privacy" className="hover:text-emerald-400 transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-emerald-400 transition-colors">
              Terms of Service
            </Link>
            <Link href="/cookies" className="hover:text-emerald-400 transition-colors">
              Cookie Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
