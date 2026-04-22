'use client'

import Link from 'next/link'
import { useState } from 'react'
import { Star, MapPin, Clock, DollarSign, Video, Users } from 'lucide-react'
import { Card, CardContent, CardFooter } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { BookingModal } from '@/components/booking/booking-modal'
import { Trainer } from '@/lib/data'

interface TrainerCardProps {
  trainer: Trainer
}

export function TrainerCard({ trainer }: TrainerCardProps) {
  const [isBookingOpen, setIsBookingOpen] = useState(false)

  return (
    <>
      <Card className="group hover:shadow-lg transition-shadow duration-300">
        <CardContent className="p-0">
        <div className="relative">
          <div className="h-48 bg-gradient-to-br from-emerald-100 to-indigo-100 flex items-center justify-center">
            <div className="w-20 h-20 rounded-full bg-emerald-600 flex items-center justify-center text-white text-2xl font-bold">
              {trainer.name.split(' ').map(n => n[0]).join('')}
            </div>
          </div>
          <div className="absolute top-3 right-3 bg-white/90 backdrop-blur px-2 py-1 rounded-full text-sm font-medium flex items-center space-x-1">
            <Star className="h-4 w-4 text-yellow-500 fill-current" />
            <span>{trainer.rating}</span>
            <span className="text-slate-500">({trainer.reviewCount})</span>
          </div>
        </div>
        
        <div className="p-6">
          <h3 className="text-xl font-semibold text-slate-900 mb-2">{trainer.name}</h3>
          <div className="flex flex-wrap gap-2 mb-3">
            {trainer.specialty.slice(0, 2).map((spec) => (
              <span
                key={spec}
                className="px-2 py-1 bg-emerald-100 text-emerald-700 text-xs font-medium rounded-full"
              >
                {spec}
              </span>
            ))}
            {trainer.specialty.length > 2 && (
              <span className="px-2 py-1 bg-slate-100 text-slate-600 text-xs font-medium rounded-full">
                +{trainer.specialty.length - 2}
              </span>
            )}
          </div>
          
          <p className="text-slate-600 text-sm mb-4 line-clamp-2">{trainer.bio}</p>
          
          <div className="space-y-2 text-sm text-slate-600">
            <div className="flex items-center space-x-2">
              <MapPin className="h-4 w-4" />
              <span>{trainer.location}</span>
            </div>
            <div className="flex items-center space-x-2">
              <Clock className="h-4 w-4" />
              <span>{trainer.experience}</span>
            </div>
          </div>
          
          <div className="mt-4 pt-4 border-t border-slate-200">
            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center space-x-1">
                <Video className="h-4 w-4 text-emerald-600" />
                <span className="font-medium text-emerald-600">${trainer.hourlyRate.online}</span>
                <span className="text-slate-500">online</span>
              </div>
              <div className="flex items-center space-x-1">
                <Users className="h-4 w-4 text-indigo-600" />
                <span className="font-medium text-indigo-600">${trainer.hourlyRate.offline}</span>
                <span className="text-slate-500">in-person</span>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
      
      <CardFooter className="p-6 pt-0">
          <div className="flex space-x-3 w-full">
            <Button variant="outline" size="sm" className="flex-1" asChild>
              <Link href={`/trainers/${trainer.id}`}>View Profile</Link>
            </Button>
            <Button size="sm" className="flex-1" onClick={() => setIsBookingOpen(true)}>
              Book Session
            </Button>
          </div>
        </CardFooter>
      </Card>
      
      <BookingModal
        trainer={trainer}
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
      />
    </>
  )
}
