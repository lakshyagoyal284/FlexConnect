'use client'

import { useState } from 'react'
import { useParams } from 'next/navigation'
import { 
  Star, 
  MapPin, 
  Clock, 
  Calendar, 
  Phone, 
  Mail, 
  Globe, 
  Award,
  Video,
  Users,
  CheckCircle,
  ArrowLeft
} from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { mockTrainers } from '@/lib/data'

export default function TrainerProfilePage() {
  const params = useParams()
  const trainerId = params.id as string
  
  const trainer = mockTrainers.find(t => t.id === trainerId)
  
  if (!trainer) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-slate-900 mb-4">Trainer Not Found</h1>
          <p className="text-slate-600 mb-6">The trainer you're looking for doesn't exist.</p>
          <Button asChild>
            <Link href="/trainers">Back to Trainers</Link>
          </Button>
        </div>
      </div>
    )
  }

  const [selectedSessionType, setSelectedSessionType] = useState<'online' | 'offline'>('online')

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="container py-8">
        <Link href="/trainers" className="inline-flex items-center space-x-2 text-slate-600 hover:text-emerald-600 mb-6">
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Trainers</span>
        </Link>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <Card>
              <CardContent className="p-0">
                <div className="relative">
                  <div className="h-64 bg-gradient-to-br from-emerald-100 to-indigo-100 flex items-center justify-center">
                    <div className="w-32 h-32 rounded-full bg-emerald-600 flex items-center justify-center text-white text-4xl font-bold">
                      {trainer.name.split(' ').map(n => n[0]).join('')}
                    </div>
                  </div>
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-3 py-2 rounded-full text-sm font-medium flex items-center space-x-1">
                    <Star className="h-4 w-4 text-yellow-500 fill-current" />
                    <span>{trainer.rating}</span>
                    <span className="text-slate-500">({trainer.reviewCount} reviews)</span>
                  </div>
                </div>
                
                <div className="p-8">
                  <h1 className="text-3xl font-bold text-slate-900 mb-4">{trainer.name}</h1>
                  
                  <div className="flex flex-wrap gap-2 mb-6">
                    {trainer.specialty.map((spec) => (
                      <span
                        key={spec}
                        className="px-3 py-1 bg-emerald-100 text-emerald-700 text-sm font-medium rounded-full"
                      >
                        {spec}
                      </span>
                    ))}
                  </div>
                  
                  <p className="text-lg text-slate-600 leading-relaxed mb-8">
                    {trainer.bio}
                  </p>
                  
                  <div className="grid md:grid-cols-2 gap-6 mb-8">
                    <div className="space-y-4">
                      <div className="flex items-center space-x-3">
                        <MapPin className="h-5 w-5 text-slate-400" />
                        <span className="text-slate-700">{trainer.location}</span>
                      </div>
                      <div className="flex items-center space-x-3">
                        <Clock className="h-5 w-5 text-slate-400" />
                        <span className="text-slate-700">{trainer.experience}</span>
                      </div>
                      <div className="flex items-center space-x-3">
                        <Globe className="h-5 w-5 text-slate-400" />
                        <span className="text-slate-700">{trainer.languages.join(', ')}</span>
                      </div>
                    </div>
                    
                    <div className="space-y-4">
                      <div className="flex items-center space-x-3">
                        <Calendar className="h-5 w-5 text-slate-400" />
                        <span className="text-slate-700">{trainer.availability.join(', ')}</span>
                      </div>
                      <div className="flex items-center space-x-3">
                        <Phone className="h-5 w-5 text-slate-400" />
                        <span className="text-slate-700">Available for calls</span>
                      </div>
                      <div className="flex items-center space-x-3">
                        <Mail className="h-5 w-5 text-slate-400" />
                        <span className="text-slate-700">Quick response time</span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Award className="h-5 w-5 text-emerald-600" />
                  <span>Certifications & Qualifications</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-4">
                  {trainer.certifications.map((cert) => (
                    <div key={cert} className="flex items-center space-x-3 p-3 bg-slate-50 rounded-lg">
                      <CheckCircle className="h-5 w-5 text-emerald-600" />
                      <span className="text-slate-700">{cert}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>What My Clients Say</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {[
                    {
                      name: 'Alex Johnson',
                      rating: 5,
                      comment: 'Amazing trainer! Really helped me achieve my fitness goals with personalized workouts.',
                      date: '2 weeks ago'
                    },
                    {
                      name: 'Sarah Miller',
                      rating: 5,
                      comment: 'Professional, knowledgeable, and motivating. The best investment in my health!',
                      date: '1 month ago'
                    },
                    {
                      name: 'David Chen',
                      rating: 4,
                      comment: 'Great sessions and very flexible with scheduling. Highly recommend!',
                      date: '2 months ago'
                    }
                  ].map((review, index) => (
                    <div key={index} className="border-b border-slate-200 pb-6 last:border-0">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center space-x-3">
                          <div className="w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center">
                            <span className="text-slate-600 font-medium">
                              {review.name.split(' ').map(n => n[0]).join('')}
                            </span>
                          </div>
                          <div>
                            <div className="font-medium text-slate-900">{review.name}</div>
                            <div className="text-sm text-slate-500">{review.date}</div>
                          </div>
                        </div>
                        <div className="flex items-center space-x-1">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className={`h-4 w-4 ${
                                i < review.rating ? 'text-yellow-500 fill-current' : 'text-slate-300'
                              }`}
                            />
                          ))}
                        </div>
                      </div>
                      <p className="text-slate-600">{review.comment}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
            <Card className="sticky top-8">
              <CardHeader>
                <CardTitle>Pricing & Booking</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <h3 className="font-semibold text-slate-900 mb-4">Session Type</h3>
                  <div className="space-y-3">
                    <button
                      onClick={() => setSelectedSessionType('online')}
                      className={`w-full p-4 rounded-lg border-2 transition-colors ${
                        selectedSessionType === 'online'
                          ? 'border-emerald-500 bg-emerald-50'
                          : 'border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <Video className="h-5 w-5 text-emerald-600" />
                          <div className="text-left">
                            <div className="font-medium text-slate-900">Online Session</div>
                            <div className="text-sm text-slate-600">Video call training</div>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-xl font-bold text-emerald-600">${trainer.hourlyRate.online}</div>
                          <div className="text-sm text-slate-600">per hour</div>
                        </div>
                      </div>
                    </button>

                    <button
                      onClick={() => setSelectedSessionType('offline')}
                      className={`w-full p-4 rounded-lg border-2 transition-colors ${
                        selectedSessionType === 'offline'
                          ? 'border-indigo-500 bg-indigo-50'
                          : 'border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <Users className="h-5 w-5 text-indigo-600" />
                          <div className="text-left">
                            <div className="font-medium text-slate-900">In-Person Session</div>
                            <div className="text-sm text-slate-600">Face-to-face training</div>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-xl font-bold text-indigo-600">${trainer.hourlyRate.offline}</div>
                          <div className="text-sm text-slate-600">per hour</div>
                        </div>
                      </div>
                    </button>
                  </div>
                </div>

                <div className="border-t border-slate-200 pt-6">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-slate-600">Selected Rate:</span>
                    <span className="text-2xl font-bold text-slate-900">
                      ${selectedSessionType === 'online' ? trainer.hourlyRate.online : trainer.hourlyRate.offline}
                    </span>
                  </div>
                  
                  <Button size="lg" className="w-full">
                    Book Session
                  </Button>
                  
                  <Button variant="outline" size="lg" className="w-full mt-3">
                    Send Message
                  </Button>
                </div>

                <div className="border-t border-slate-200 pt-6">
                  <h4 className="font-semibold text-slate-900 mb-3">What's Included:</h4>
                  <ul className="space-y-2 text-sm text-slate-600">
                    <li className="flex items-center space-x-2">
                      <CheckCircle className="h-4 w-4 text-emerald-600" />
                      <span>Personalized workout plan</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <CheckCircle className="h-4 w-4 text-emerald-600" />
                      <span>Nutritional guidance</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <CheckCircle className="h-4 w-4 text-emerald-600" />
                      <span>Progress tracking</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <CheckCircle className="h-4 w-4 text-emerald-600" />
                      <span>24/7 support via chat</span>
                    </li>
                  </ul>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
