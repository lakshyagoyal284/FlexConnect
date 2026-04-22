export interface Trainer {
  id: string
  name: string
  specialty: string[]
  bio: string
  certifications: string[]
  rating: number
  reviewCount: number
  hourlyRate: {
    online: number
    offline: number
  }
  image: string
  location: string
  experience: string
  languages: string[]
  availability: string[]
}

export const mockTrainers: Trainer[] = [
  {
    id: '1',
    name: 'Sarah Johnson',
    specialty: ['Yoga', 'Meditation', 'Pilates'],
    bio: 'Certified yoga instructor with 8+ years of experience helping clients find balance and strength through mindful movement.',
    certifications: ['RYT-500', 'Pilates Certified', 'Meditation Teacher'],
    rating: 4.9,
    reviewCount: 127,
    hourlyRate: {
      online: 65,
      offline: 95
    },
    image: '/api/placeholder/300/300',
    location: 'San Francisco, CA',
    experience: '8+ years',
    languages: ['English', 'Spanish'],
    availability: ['Mon-Fri', 'Weekends']
  },
  {
    id: '2',
    name: 'Mike Chen',
    specialty: ['HIIT', 'Strength Training', 'CrossFit'],
    bio: 'Former college athlete turned fitness coach specializing in high-intensity workouts and strength conditioning.',
    certifications: ['NASM-CPT', 'CrossFit L-2', 'Precision Nutrition'],
    rating: 4.8,
    reviewCount: 89,
    hourlyRate: {
      online: 75,
      offline: 110
    },
    image: '/api/placeholder/300/300',
    location: 'Los Angeles, CA',
    experience: '6+ years',
    languages: ['English', 'Mandarin'],
    availability: ['Mon-Fri', 'Sat']
  },
  {
    id: '3',
    name: 'Emma Rodriguez',
    specialty: ['Yoga', 'Pre/Postnatal', 'Gentle Flow'],
    bio: 'Specializing in therapeutic yoga and helping clients maintain wellness through all life stages.',
    certifications: ['RYT-500', 'Pre/Postnatal Certified', 'Yoga Therapy'],
    rating: 5.0,
    reviewCount: 203,
    hourlyRate: {
      online: 70,
      offline: 100
    },
    image: '/api/placeholder/300/300',
    location: 'Austin, TX',
    experience: '10+ years',
    languages: ['English', 'Spanish'],
    availability: ['Mon-Wed', 'Fri-Sun']
  },
  {
    id: '4',
    name: 'David Kim',
    specialty: ['Strength Training', 'Olympic Lifting', 'Rehabilitation'],
    bio: 'Physical therapist turned strength coach helping clients build strength safely and effectively.',
    certifications: ['DPT', 'CSCS', 'Olympic Lifting Coach'],
    rating: 4.9,
    reviewCount: 156,
    hourlyRate: {
      online: 80,
      offline: 120
    },
    image: '/api/placeholder/300/300',
    location: 'Seattle, WA',
    experience: '7+ years',
    languages: ['English', 'Korean'],
    availability: ['Tue-Thu', 'Weekends']
  },
  {
    id: '5',
    name: 'Lisa Thompson',
    specialty: ['HIIT', 'Bootcamp', 'Cardio'],
    bio: 'Energetic fitness instructor passionate about making workouts fun and effective for all fitness levels.',
    certifications: ['ACE-CPT', 'HIIT Certified', 'Group Fitness'],
    rating: 4.7,
    reviewCount: 94,
    hourlyRate: {
      online: 60,
      offline: 85
    },
    image: '/api/placeholder/300/300',
    location: 'Miami, FL',
    experience: '5+ years',
    languages: ['English'],
    availability: ['Mon-Fri', 'Sat']
  },
  {
    id: '6',
    name: 'James Wilson',
    specialty: ['Yoga', 'Mindfulness', 'Stress Relief'],
    bio: 'Helping professionals manage stress and find inner peace through yoga and mindfulness practices.',
    certifications: ['RYT-500', 'Mindfulness-Based Stress Reduction'],
    rating: 4.8,
    reviewCount: 178,
    hourlyRate: {
      online: 68,
      offline: 98
    },
    image: '/api/placeholder/300/300',
    location: 'Denver, CO',
    experience: '9+ years',
    languages: ['English', 'French'],
    availability: ['Mon-Thu', 'Weekends']
  }
]

export const specialties = [
  'Yoga',
  'HIIT',
  'Strength Training',
  'Pilates',
  'CrossFit',
  'Meditation',
  'Pre/Postnatal',
  'Rehabilitation',
  'Olympic Lifting',
  'Bootcamp',
  'Cardio',
  'Mindfulness'
]
