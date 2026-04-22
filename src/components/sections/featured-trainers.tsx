import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { TrainerCard } from '@/components/trainer/trainer-card'
import { mockTrainers } from '@/lib/data'

export function FeaturedTrainers() {
  const featuredTrainers = mockTrainers.slice(0, 6)

  return (
    <section className="py-20 bg-slate-50">
      <div className="container">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">
            Featured Trainers
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto mb-8">
            Meet our top-rated personal trainers and yoga instructors
          </p>
          <Button variant="outline" size="lg" asChild>
            <Link href="/trainers">
              View All Trainers
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredTrainers.map((trainer) => (
            <TrainerCard key={trainer.id} trainer={trainer} />
          ))}
        </div>
        
        <div className="text-center mt-12">
          <div className="inline-flex items-center px-6 py-3 bg-white rounded-full shadow-lg">
            <div className="flex items-center space-x-4 text-sm">
              <div className="flex items-center space-x-1">
                <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
                <span className="text-slate-600">500+ Trainers Available</span>
              </div>
              <div className="w-px h-4 bg-slate-300"></div>
              <div className="flex items-center space-x-1">
                <div className="w-2 h-2 bg-indigo-500 rounded-full"></div>
                <span className="text-slate-600">All Specialties Covered</span>
              </div>
              <div className="w-px h-4 bg-slate-300"></div>
              <div className="flex items-center space-x-1">
                <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                <span className="text-slate-600">4.8+ Average Rating</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
