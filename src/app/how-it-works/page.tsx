import Link from 'next/link'
import { ArrowRight, Search, Calendar, Video, Dumbbell, CheckCircle, Star, Users } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { HowItWorks } from '@/components/sections/how-it-works'
import { mockTrainers } from '@/lib/data'

export default function HowItWorksPage() {
  const featuredTrainers = mockTrainers.slice(0, 3)

  return (
    <div className="min-h-screen bg-white">
      <div className="container py-16">
        <div className="text-center mb-16">
          <h1 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-6">
            How FlexConnect Works
          </h1>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Get started with personalized fitness training in four simple steps. 
            Connect with expert trainers and achieve your fitness goals faster.
          </p>
        </div>

        <HowItWorks />

        <div className="mt-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">
              Why Choose FlexConnect?
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              We make fitness training accessible, personalized, and effective for everyone.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8 mb-16">
            <Card className="text-center border-0 shadow-lg">
              <CardHeader>
                <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="h-8 w-8 text-emerald-600" />
                </div>
                <CardTitle className="text-xl">Expert Trainers</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-slate-600">
                  All our trainers are certified professionals with proven experience in helping clients achieve their fitness goals.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center border-0 shadow-lg">
              <CardHeader>
                <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Calendar className="h-8 w-8 text-indigo-600" />
                </div>
                <CardTitle className="text-xl">Flexible Scheduling</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-slate-600">
                  Book sessions at times that work for you. Choose between online video sessions or in-person training.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center border-0 shadow-lg">
              <CardHeader>
                <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Dumbbell className="h-8 w-8 text-yellow-600" />
                </div>
                <CardTitle className="text-xl">Personalized Plans</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-slate-600">
                  Get customized workout and nutrition plans tailored to your specific goals, fitness level, and preferences.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>

        <div className="bg-gradient-to-r from-emerald-50 to-indigo-50 rounded-2xl p-8 mb-16" style={{ marginLeft: '227px' }}>
          <div className="text-center">
            <h2 className="text-2xl font-bold text-slate-900 mb-6">
              What's Included in Every Session?
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                'Personalized workout plan',
                'Nutritional guidance',
                'Progress tracking',
                '24/7 chat support',
                'Exercise demonstrations',
                'Form correction',
                'Motivation & accountability',
                'Flexible rescheduling'
              ].map((feature, index) => (
                <div key={index} className="flex items-center space-x-2">
                  <CheckCircle className="h-5 w-5 text-emerald-600 flex-shrink-0" />
                  <span className="text-slate-700">{feature}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">
              Meet Our Featured Trainers
            </h2>
            <p className="text-lg text-slate-600">
              Start your journey with one of our top-rated professionals
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-8" style={{ marginLeft: '114px' }}>
            {featuredTrainers.map((trainer) => (
              <Card key={trainer.id} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-center space-x-4 mb-4">
                    <div className="w-16 h-16 rounded-full bg-emerald-100 flex items-center justify-center">
                      <span className="text-emerald-600 font-bold text-xl">
                        {trainer.name.split(' ').map(n => n[0]).join('')}
                      </span>
                    </div>
                    <div>
                      <h3 className="font-semibold text-slate-900">{trainer.name}</h3>
                      <div className="flex items-center space-x-1 text-sm">
                        <Star className="h-4 w-4 text-yellow-500 fill-current" />
                        <span>{trainer.rating}</span>
                        <span className="text-slate-500">({trainer.reviewCount})</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-1 mb-3">
                    {trainer.specialty.slice(0, 2).map((spec) => (
                      <span
                        key={spec}
                        className="px-2 py-1 bg-emerald-100 text-emerald-700 text-xs font-medium rounded-full"
                      >
                        {spec}
                      </span>
                    ))}
                  </div>
                  <p className="text-sm text-slate-600 mb-4 line-clamp-2">{trainer.bio}</p>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-emerald-600 font-medium">${trainer.hourlyRate.online}/hr online</span>
                    <span className="text-indigo-600 font-medium">${trainer.hourlyRate.offline}/hr in-person</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center">
            <Button size="lg" asChild>
              <Link href="/trainers">
                View All Trainers
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>

        <div className="relative">
          {/* Background gradient for this section */}
          <div className="absolute inset-0 bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900"></div>
          
          <div className="relative place-items-center py-24 px-8 w-full min-h-screen">
            <div className="max-w-5xl mx-auto" style={{ marginLeft: '341px' }}>
              {/* Animated icon */}
              <div className="grid place-items-center mb-8">
                <div className="w-20 h-20 bg-gradient-to-r from-emerald-400 to-blue-400 rounded-full flex items-center justify-center animate-pulse-glow">
                  <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7m0 0v7l9-11h-7v-7z" />
                  </svg>
                </div>
              </div>
              
              {/* Modern heading with gradient */}
              <h2 className="text-4xl lg:text-5xl font-bold mb-6">
                <span className="block text-white">Ready to Start Your</span>
                <span className="block bg-gradient-to-r from-emerald-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
                  Fitness Journey?
                </span>
              </h2>
              
              {/* Enhanced description */}
              <p className="text-xl lg:text-2xl text-blue-100 mb-12 max-w-3xl mx-auto leading-relaxed">
                Join <span className="text-emerald-400 font-semibold">thousands of clients</span> who have transformed their lives with FlexConnect trainers. 
                <span className="block text-2xl font-bold text-white mt-4">Your first consultation is <span className="bg-gradient-to-r from-emerald-400 to-blue-400 bg-clip-text text-transparent">FREE!</span></span>
              </p>
              
              {/* Feature highlights */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12 w-full">
                {[
                  { icon: '✓', text: 'No commitment required' },
                  { icon: '✓', text: 'Free consultation' },
                  { icon: '✓', text: 'Expert trainers' }
                ].map((feature, index) => (
                  <div key={index} className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
                    <div className="text-emerald-400 text-2xl font-bold mb-2">{feature.icon}</div>
                    <div className="text-white font-medium">{feature.text}</div>
                  </div>
                ))}
              </div>
              
              {/* Modern CTA buttons */}
              <div className="flex flex-col sm:flex-row gap-6 justify-center">
                <Button 
                  size="lg" 
                  className="text-lg px-12 py-4 bg-gradient-to-r from-emerald-500 to-blue-500 hover:from-emerald-600 hover:to-blue-600 text-white border-0 shadow-2xl hover:shadow-3xl transform hover:-translate-y-2 transition-all duration-300" 
                  asChild
                >
                  <Link href="/trainers" className="flex items-center space-x-3">
                    <span>Find Your Trainer</span>
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5-5m5 5v-6m-5 6h-3a2 2 0 01-2-2V5a2 2 0 012-2h6a2 2 0 012 2v6a2 2 0 01-2 2h-3z" />
                    </svg>
                  </Link>
                </Button>
                
                <Button 
                  variant="outline" 
                  size="lg" 
                  className="text-lg px-12 py-4 border-2 border-white/30 text-white hover:bg-white/10 hover:border-white/50 backdrop-blur-sm transform hover:-translate-y-1 transition-all duration-300"
                >
                  Learn More
                </Button>
              </div>
              
              {/* Trust indicators */}
              <div className="flex flex-wrap items-center justify-center gap-6 mt-12">
                <div className="flex items-center space-x-2 text-blue-200">
                  <div className="w-3 h-3 bg-emerald-400 rounded-full animate-pulse"></div>
                  <span className="text-sm">500+ Expert Trainers</span>
                </div>
                <div className="flex items-center space-x-2 text-blue-200">
                  <div className="w-3 h-3 bg-blue-400 rounded-full animate-pulse animation-delay-1000"></div>
                  <span className="text-sm">10,000+ Happy Clients</span>
                </div>
                <div className="flex items-center space-x-2 text-blue-200">
                  <div className="w-3 h-3 bg-purple-400 rounded-full animate-pulse animation-delay-2000"></div>
                  <span className="text-sm">4.9★ Average Rating</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
