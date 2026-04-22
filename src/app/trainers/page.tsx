'use client'

import { useState, useMemo } from 'react'
import { Search, Filter, X, ChevronDown } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { TrainerCard } from '@/components/trainer/trainer-card'
import { mockTrainers, specialties, Trainer } from '@/lib/data'

export default function TrainersPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedSpecialties, setSelectedSpecialties] = useState<string[]>([])
  const [priceRange, setPriceRange] = useState({ min: 0, max: 200 })
  const [sessionType, setSessionType] = useState<'all' | 'online' | 'offline'>('all')
  const [showFilters, setShowFilters] = useState(false)

  const filteredTrainers = useMemo(() => {
    return mockTrainers.filter(trainer => {
      const matchesSearch = trainer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           trainer.bio.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           trainer.specialty.some(spec => spec.toLowerCase().includes(searchQuery.toLowerCase()))
      
      const matchesSpecialties = selectedSpecialties.length === 0 ||
                                selectedSpecialties.some(spec => trainer.specialty.includes(spec))
      
      const matchesPrice = (sessionType === 'all' || sessionType === 'online') && 
                          trainer.hourlyRate.online >= priceRange.min && 
                          trainer.hourlyRate.online <= priceRange.max ||
                          (sessionType === 'all' || sessionType === 'offline') && 
                          trainer.hourlyRate.offline >= priceRange.min && 
                          trainer.hourlyRate.offline <= priceRange.max
      
      return matchesSearch && matchesSpecialties && matchesPrice
    })
  }, [searchQuery, selectedSpecialties, priceRange, sessionType])

  const toggleSpecialty = (specialty: string) => {
    setSelectedSpecialties(prev => 
      prev.includes(specialty) 
        ? prev.filter(s => s !== specialty)
        : [...prev, specialty]
    )
  }

  const clearFilters = () => {
    setSelectedSpecialties([])
    setPriceRange({ min: 0, max: 200 })
    setSessionType('all')
    setSearchQuery('')
  }

  const activeFiltersCount = selectedSpecialties.length + 
    (priceRange.min > 0 || priceRange.max < 200 ? 1 : 0) + 
    (sessionType !== 'all' ? 1 : 0)

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="container py-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">
            Find Your Perfect Trainer
          </h1>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            Browse through our certified trainers and find the perfect match for your fitness goals
          </p>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-6 mb-8">
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search by name, specialty, or keywords..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                />
              </div>
            </div>
            
            <div className="flex gap-3">
              <Button
                variant="outline"
                onClick={() => setShowFilters(!showFilters)}
                className="flex items-center space-x-2"
              >
                <Filter className="h-4 w-4" />
                <span>Filters</span>
                {activeFiltersCount > 0 && (
                  <span className="bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded-full text-xs font-medium">
                    {activeFiltersCount}
                  </span>
                )}
              </Button>
              
              {activeFiltersCount > 0 && (
                <Button variant="ghost" onClick={clearFilters} className="flex items-center space-x-2">
                  <X className="h-4 w-4" />
                  <span>Clear</span>
                </Button>
              )}
            </div>
          </div>

          {showFilters && (
            <div className="mt-6 pt-6 border-t border-slate-200">
              <div className="grid lg:grid-cols-3 gap-6">
                <div>
                  <h3 className="font-semibold text-slate-900 mb-3">Specialties</h3>
                  <div className="flex flex-wrap gap-2">
                    {specialties.map(specialty => (
                      <button
                        key={specialty}
                        onClick={() => toggleSpecialty(specialty)}
                        className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${
                          selectedSpecialties.includes(specialty)
                            ? 'bg-emerald-100 text-emerald-700 border border-emerald-200'
                            : 'bg-slate-100 text-slate-600 border border-slate-200 hover:bg-slate-200'
                        }`}
                      >
                        {specialty}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="font-semibold text-slate-900 mb-3">Session Type</h3>
                  <div className="space-y-2">
                    {[
                      { value: 'all', label: 'All Sessions' },
                      { value: 'online', label: 'Online Only' },
                      { value: 'offline', label: 'In-Person Only' }
                    ].map(option => (
                      <label key={option.value} className="flex items-center space-x-2 cursor-pointer">
                        <input
                          type="radio"
                          name="sessionType"
                          value={option.value}
                          checked={sessionType === option.value}
                          onChange={(e) => setSessionType(e.target.value as any)}
                          className="text-emerald-600 focus:ring-emerald-500"
                        />
                        <span className="text-slate-700">{option.label}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="font-semibold text-slate-900 mb-3">Price Range (per hour)</h3>
                  <div className="space-y-3">
                    <div className="flex items-center space-x-3">
                      <input
                        type="number"
                        placeholder="Min"
                        value={priceRange.min}
                        onChange={(e) => setPriceRange(prev => ({ ...prev, min: parseInt(e.target.value) || 0 }))}
                        className="w-20 px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-500"
                      />
                      <span className="text-slate-500">to</span>
                      <input
                        type="number"
                        placeholder="Max"
                        value={priceRange.max}
                        onChange={(e) => setPriceRange(prev => ({ ...prev, max: parseInt(e.target.value) || 200 }))}
                        className="w-20 px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-500"
                      />
                    </div>
                    <div className="text-sm text-slate-600">
                      ${priceRange.min} - ${priceRange.max}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="mb-6 flex items-center justify-between">
          <div className="text-slate-600">
            {filteredTrainers.length} trainer{filteredTrainers.length !== 1 ? 's' : ''} found
          </div>
          
          <div className="flex items-center space-x-2">
            <span className="text-sm text-slate-600">Sort by:</span>
            <select className="px-3 py-1.5 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-500">
              <option>Relevance</option>
              <option>Rating</option>
              <option>Price (Low to High)</option>
              <option>Price (High to Low)</option>
            </select>
          </div>
        </div>

        {filteredTrainers.length === 0 ? (
          <div className="text-center py-12">
            <div className="text-slate-400 mb-4">
              <Search className="h-12 w-12 mx-auto" />
            </div>
            <h3 className="text-xl font-semibold text-slate-900 mb-2">No trainers found</h3>
            <p className="text-slate-600 mb-4">Try adjusting your filters or search terms</p>
            <Button onClick={clearFilters}>Clear Filters</Button>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredTrainers.map(trainer => (
              <TrainerCard key={trainer.id} trainer={trainer} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
