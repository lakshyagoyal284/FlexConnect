'use client'

import { useState, useEffect, useMemo } from 'react'
import { Trainer, mockTrainers, specialties } from '@/lib/data'

interface FilterState {
  searchQuery: string
  selectedSpecialties: string[]
  priceRange: { min: number; max: number }
  sessionType: 'all' | 'online' | 'offline'
  rating: number
  availability: string[]
}

interface SortState {
  by: 'relevance' | 'rating' | 'price-low' | 'price-high' | 'experience'
  order: 'asc' | 'desc'
}

export function useTrainers() {
  const [filters, setFilters] = useState<FilterState>({
    searchQuery: '',
    selectedSpecialties: [],
    priceRange: { min: 0, max: 200 },
    sessionType: 'all',
    rating: 0,
    availability: []
  })

  const [sort, setSort] = useState<SortState>({
    by: 'relevance',
    order: 'desc'
  })

  const [loading, setLoading] = useState(false)

  const filteredAndSortedTrainers = useMemo(() => {
    let filtered = mockTrainers.filter(trainer => {
      const matchesSearch = filters.searchQuery === '' ||
        trainer.name.toLowerCase().includes(filters.searchQuery.toLowerCase()) ||
        trainer.bio.toLowerCase().includes(filters.searchQuery.toLowerCase()) ||
        trainer.specialty.some(spec => spec.toLowerCase().includes(filters.searchQuery.toLowerCase()))

      const matchesSpecialties = filters.selectedSpecialties.length === 0 ||
        filters.selectedSpecialties.some(spec => trainer.specialty.includes(spec))

      const matchesPrice = (filters.sessionType === 'all' || filters.sessionType === 'online') &&
        trainer.hourlyRate.online >= filters.priceRange.min &&
        trainer.hourlyRate.online <= filters.priceRange.max ||
        (filters.sessionType === 'all' || filters.sessionType === 'offline') &&
        trainer.hourlyRate.offline >= filters.priceRange.min &&
        trainer.hourlyRate.offline <= filters.priceRange.max

      const matchesRating = trainer.rating >= filters.rating

      return matchesSearch && matchesSpecialties && matchesPrice && matchesRating
    })

    const sorted = [...filtered].sort((a, b) => {
      switch (sort.by) {
        case 'rating':
          return sort.order === 'desc' ? b.rating - a.rating : a.rating - b.rating
        case 'price-low':
          const minPriceA = Math.min(a.hourlyRate.online, a.hourlyRate.offline)
          const minPriceB = Math.min(b.hourlyRate.online, b.hourlyRate.offline)
          return sort.order === 'asc' ? minPriceA - minPriceB : minPriceB - minPriceA
        case 'price-high':
          const maxPriceA = Math.max(a.hourlyRate.online, a.hourlyRate.offline)
          const maxPriceB = Math.max(b.hourlyRate.online, b.hourlyRate.offline)
          return sort.order === 'asc' ? maxPriceA - maxPriceB : maxPriceB - maxPriceA
        case 'experience':
          const expA = parseInt(a.experience) || 0
          const expB = parseInt(b.experience) || 0
          return sort.order === 'desc' ? expB - expA : expA - expB
        case 'relevance':
        default:
          if (filters.searchQuery) {
            const aScore = getRelevanceScore(a, filters.searchQuery)
            const bScore = getRelevanceScore(b, filters.searchQuery)
            return bScore - aScore
          }
          return b.rating - a.rating
      }
    })

    return sorted
  }, [mockTrainers, filters, sort])

  function getRelevanceScore(trainer: Trainer, query: string): number {
    const lowerQuery = query.toLowerCase()
    let score = 0

    if (trainer.name.toLowerCase().includes(lowerQuery)) score += 10
    if (trainer.specialty.some(spec => spec.toLowerCase().includes(lowerQuery))) score += 8
    if (trainer.bio.toLowerCase().includes(lowerQuery)) score += 5
    if (trainer.certifications.some(cert => cert.toLowerCase().includes(lowerQuery))) score += 3

    score += trainer.rating

    return score
  }

  const updateFilter = (key: keyof FilterState, value: any) => {
    setFilters(prev => ({ ...prev, [key]: value }))
  }

  const clearFilters = () => {
    setFilters({
      searchQuery: '',
      selectedSpecialties: [],
      priceRange: { min: 0, max: 200 },
      sessionType: 'all',
      rating: 0,
      availability: []
    })
  }

  const updateSort = (by: SortState['by']) => {
    setSort(prev => ({
      by,
      order: prev.by === by && prev.order === 'desc' ? 'asc' : 'desc'
    }))
  }

  const getTrainerById = (id: string): Trainer | undefined => {
    return mockTrainers.find(trainer => trainer.id === id)
  }

  const getTrainersBySpecialty = (specialty: string): Trainer[] => {
    return mockTrainers.filter(trainer => 
      trainer.specialty.some(spec => spec.toLowerCase().includes(specialty.toLowerCase()))
    )
  }

  const getFeaturedTrainers = (limit: number = 6): Trainer[] => {
    return mockTrainers
      .sort((a, b) => b.rating - a.rating)
      .slice(0, limit)
  }

  const getActiveFiltersCount = () => {
    let count = 0
    if (filters.searchQuery) count++
    if (filters.selectedSpecialties.length > 0) count++
    if (filters.priceRange.min > 0 || filters.priceRange.max < 200) count++
    if (filters.sessionType !== 'all') count++
    if (filters.rating > 0) count++
    if (filters.availability.length > 0) count++
    return count
  }

  return {
    trainers: filteredAndSortedTrainers,
    allTrainers: mockTrainers,
    specialties,
    filters,
    sort,
    loading,
    updateFilter,
    clearFilters,
    updateSort,
    getTrainerById,
    getTrainersBySpecialty,
    getFeaturedTrainers,
    getActiveFiltersCount,
    totalResults: filteredAndSortedTrainers.length
  }
}
