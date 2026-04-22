import Link from 'next/link'
import { ArrowRight, Play, CheckCircle, Star, Users, Calendar } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>
        <div className="absolute top-40 right-10 w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse animation-delay-2000"></div>
        <div className="absolute -bottom-8 left-20 w-80 h-80 bg-indigo-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse animation-delay-4000"></div>
      </div>
      
      {/* Grid pattern overlay */}
      <div className="absolute inset-0 opacity-30" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.05'%3E%3Ccircle cx='7' cy='7' r='1'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
      }}></div>
      
      <div className="relative container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8 text-white">
            <div className="space-y-6">
              {/* Badge with glow effect */}
              <div className="inline-flex items-center px-4 py-2 rounded-full bg-gradient-to-r from-emerald-400/20 to-blue-400/20 border border-emerald-400/30 backdrop-blur-sm text-sm font-medium">
                <div className="w-2 h-2 bg-emerald-400 rounded-full mr-2 animate-pulse"></div>
                <span className="bg-gradient-to-r from-emerald-400 to-blue-400 bg-clip-text text-transparent">
                  4.9/5 Average Rating from 2,000+ Reviews
                </span>
              </div>
              
              {/* Modern heading with gradient */}
              <h1 className="text-5xl lg:text-7xl font-bold leading-tight">
                <span className="block text-white">Transform Your</span>
                <span className="block bg-gradient-to-r from-emerald-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
                  Fitness Journey
                </span>
                <span className="block text-white text-3xl lg:text-5xl mt-2 font-light">
                  with Expert Trainers
                </span>
              </h1>
              
              {/* Enhanced description */}
              <p className="text-xl lg:text-2xl text-blue-100 leading-relaxed max-w-2xl">
                Connect with world-class personal trainers and yoga instructors. 
                <span className="block text-emerald-400 font-semibold mt-2">Your transformation starts here.</span>
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="text-lg px-8 py-4 bg-gradient-to-r from-emerald-500 to-blue-500 hover:from-emerald-600 hover:to-blue-600 text-white border-0 shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-200" asChild>
                <Link href="/trainers">
                  Find Your Trainer
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              
              <Button variant="outline" size="lg" className="text-lg px-8 py-4 border-white/20 text-white hover:bg-white/10 hover:border-white/30 backdrop-blur-sm transition-all duration-200">
                <Play className="mr-2 h-5 w-5" />
                Watch How It Works
              </Button>
            </div>
            
            <div className="grid grid-cols-3 gap-8 pt-12">
              <div className="text-center">
                <div className="text-4xl lg:text-5xl font-bold bg-gradient-to-r from-emerald-400 to-blue-400 bg-clip-text text-transparent animate-pulse">Launch</div>
                <div className="text-blue-200 text-sm lg:text-base mt-1">Very Soon</div>
              </div>
              <div className="text-center">
                <div className="text-4xl lg:text-5xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent animate-pulse animation-delay-1000">Be First</div>
                <div className="text-blue-200 text-sm lg:text-base mt-1">Join Waitlist</div>
              </div>
              <div className="text-center">
                <div className="text-4xl lg:text-5xl font-bold bg-gradient-to-r from-purple-400 to-emerald-400 bg-clip-text text-transparent animate-pulse animation-delay-2000">2026</div>
                <div className="text-blue-200 text-sm lg:text-base mt-1">The Future</div>
              </div>
            </div>
          </div>
          
          <div className="relative lg:block hidden">
            {/* Modern visual elements */}
            <div className="relative">
              {/* Floating cards with glassmorphism effect */}
              <div className="absolute top-0 left-0 w-64 h-64 bg-gradient-to-br from-emerald-400/20 to-blue-400/20 backdrop-blur-lg rounded-3xl border border-white/10 shadow-2xl transform rotate-6 hover:rotate-3 transition-transform duration-300">
                <div className="p-6 text-white">
                  <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mb-4">
                    <Users className="h-6 w-6 text-white" />
                  </div>
                  <div className="font-semibold text-lg">Sarah J.</div>
                  <div className="text-blue-200 text-sm">Yoga Instructor</div>
                  <div className="flex items-center space-x-1 mt-3">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 text-yellow-400 fill-current" />
                    ))}
                  </div>
                  <p className="text-sm text-blue-100 mt-3">"Transformed my practice!"</p>
                </div>
              </div>
              
              <div className="absolute top-32 right-0 w-56 h-56 bg-gradient-to-br from-purple-400/20 to-indigo-400/20 backdrop-blur-lg rounded-3xl border border-white/10 shadow-2xl transform -rotate-6 hover:-rotate-3 transition-transform duration-300">
                <div className="p-6 text-white">
                  <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mb-4">
                    <Calendar className="h-6 w-6 text-white" />
                  </div>
                  <div className="font-semibold text-lg">Easy Booking</div>
                  <div className="text-blue-200 text-sm">Schedule in seconds</div>
                  <div className="mt-4">
                    <div className="w-full bg-white/20 rounded-full h-2">
                      <div className="bg-gradient-to-r from-emerald-400 to-blue-400 h-2 rounded-full w-3/4"></div>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="absolute bottom-0 left-20 w-48 h-48 bg-gradient-to-br from-blue-400/20 to-purple-400/20 backdrop-blur-lg rounded-3xl border border-white/10 shadow-2xl transform rotate-12 hover:rotate-6 transition-transform duration-300">
                <div className="p-6 text-white">
                  <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mb-4">
                    <div className="text-2xl font-bold">$</div>
                  </div>
                  <div className="font-semibold">Fair Pricing</div>
                  <div className="text-2xl font-bold bg-gradient-to-r from-emerald-400 to-blue-400 bg-clip-text text-transparent">$65-120</div>
                  <div className="text-blue-200 text-sm">per session</div>
                </div>
              </div>
              
              {/* Decorative elements */}
              <div className="absolute top-10 right-10 w-4 h-4 bg-emerald-400 rounded-full animate-pulse"></div>
              <div className="absolute bottom-20 right-20 w-3 h-3 bg-blue-400 rounded-full animate-pulse animation-delay-1000"></div>
              <div className="absolute top-40 left-10 w-2 h-2 bg-purple-400 rounded-full animate-pulse animation-delay-2000"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
