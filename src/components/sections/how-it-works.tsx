import { Search, Calendar, Video, Dumbbell, CheckCircle } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'

const steps = [
  {
    icon: Search,
    title: 'Find Your Trainer',
    description: 'Browse through our curated selection of certified trainers and yoga instructors. Filter by specialty, location, and availability.'
  },
  {
    icon: Calendar,
    title: 'Book a Session',
    description: 'Choose between online video sessions or in-person training. Select a time that works for you and book instantly.'
  },
  {
    icon: Video,
    title: 'Connect & Train',
    description: 'Join your session via our integrated video platform or meet your trainer in person. Start achieving your fitness goals.'
  },
  {
    icon: Dumbbell,
    title: 'Track Progress',
    description: 'Monitor your fitness journey with progress tracking, session notes, and personalized recommendations from your trainer.'
  }
]

export function HowItWorks() {
  return (
    <section className="py-20 bg-white">
      <div className="container">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">
            How FlexConnect Works
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Get started with personalized fitness training in four simple steps
          </p>
        </div>
        
        <div className="grid lg:grid-cols-4 gap-12" style={{ marginLeft: '114px' }}>
          {steps.map((step, index) => (
            <div key={index} className="relative">
              <Card className="h-full border-0 shadow-lg hover:shadow-xl transition-shadow duration-300">
                <CardContent className="p-8 text-center">
                  <div className="relative mb-6">
                    <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto">
                      <step.icon className="h-8 w-8 text-emerald-600" />
                    </div>
                    {index < steps.length - 1 && (
                      <div className="hidden lg:block absolute top-8 left-full w-full h-0.5 bg-gradient-to-r from-emerald-200 to-transparent -translate-x-8"></div>
                    )}
                    <div className="absolute -top-2 -right-2 w-8 h-8 bg-indigo-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                      {index + 1}
                    </div>
                  </div>
                  
                  <h3 className="text-xl font-semibold text-slate-900 mb-4">
                    {step.title}
                  </h3>
                  
                  <p className="text-slate-600 leading-relaxed">
                    {step.description}
                  </p>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>
        
        <div className="mt-16 bg-gradient-to-r from-emerald-50 to-indigo-50 rounded-2xl p-8" style={{ marginLeft: '151px' }}>
          <div className="text-center">
            <div className="flex items-center justify-center space-x-2 mb-4">
              <CheckCircle className="h-6 w-6 text-emerald-600" />
              <span className="text-lg font-semibold text-slate-900">
                Ready to start your fitness journey?
              </span>
            </div>
            <p className="text-slate-600 mb-6">
              Join thousands of clients who have transformed their lives with FlexConnect trainers
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <div className="flex items-center space-x-2 text-sm text-slate-600">
                <CheckCircle className="h-4 w-4 text-emerald-600" />
                <span>No commitment required</span>
              </div>
              <div className="flex items-center space-x-2 text-sm text-slate-600">
                <CheckCircle className="h-4 w-4 text-emerald-600" />
                <span>Free consultation</span>
              </div>
              <div className="flex items-center space-x-2 text-sm text-slate-600">
                <CheckCircle className="h-4 w-4 text-emerald-600" />
                <span>Satisfaction guaranteed</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
