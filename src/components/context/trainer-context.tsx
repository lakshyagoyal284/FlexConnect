'use client'

import React, { createContext, useContext, useReducer, ReactNode } from 'react'
import { Trainer } from '@/lib/data'

interface BookingState {
  selectedTrainer: Trainer | null
  sessionType: 'online' | 'offline'
  selectedDate: string
  selectedTime: string
  clientInfo: {
    name: string
    email: string
    phone: string
    goals: string
    experience: string
  }
  currentStep: number
  isCompleted: boolean
}

type BookingAction =
  | { type: 'SELECT_TRAINER'; payload: Trainer }
  | { type: 'SET_SESSION_TYPE'; payload: 'online' | 'offline' }
  | { type: 'SET_DATE'; payload: string }
  | { type: 'SET_TIME'; payload: string }
  | { type: 'UPDATE_CLIENT_INFO'; payload: Partial<BookingState['clientInfo']> }
  | { type: 'NEXT_STEP' }
  | { type: 'PREVIOUS_STEP' }
  | { type: 'RESET_BOOKING' }
  | { type: 'COMPLETE_BOOKING' }

const initialState: BookingState = {
  selectedTrainer: null,
  sessionType: 'online',
  selectedDate: '',
  selectedTime: '',
  clientInfo: {
    name: '',
    email: '',
    phone: '',
    goals: '',
    experience: ''
  },
  currentStep: 1,
  isCompleted: false
}

function bookingReducer(state: BookingState, action: BookingAction): BookingState {
  switch (action.type) {
    case 'SELECT_TRAINER':
      return {
        ...state,
        selectedTrainer: action.payload,
        currentStep: 1
      }
    case 'SET_SESSION_TYPE':
      return {
        ...state,
        sessionType: action.payload
      }
    case 'SET_DATE':
      return {
        ...state,
        selectedDate: action.payload
      }
    case 'SET_TIME':
      return {
        ...state,
        selectedTime: action.payload
      }
    case 'UPDATE_CLIENT_INFO':
      return {
        ...state,
        clientInfo: {
          ...state.clientInfo,
          ...action.payload
        }
      }
    case 'NEXT_STEP':
      return {
        ...state,
        currentStep: Math.min(state.currentStep + 1, 3)
      }
    case 'PREVIOUS_STEP':
      return {
        ...state,
        currentStep: Math.max(state.currentStep - 1, 1)
      }
    case 'RESET_BOOKING':
      return initialState
    case 'COMPLETE_BOOKING':
      return {
        ...state,
        isCompleted: true
      }
    default:
      return state
  }
}

interface BookingContextType {
  state: BookingState
  dispatch: React.Dispatch<BookingAction>
  selectTrainer: (trainer: Trainer) => void
  setSessionType: (type: 'online' | 'offline') => void
  setDate: (date: string) => void
  setTime: (time: string) => void
  updateClientInfo: (info: Partial<BookingState['clientInfo']>) => void
  nextStep: () => void
  previousStep: () => void
  resetBooking: () => void
  completeBooking: () => void
  canProceedToNext: () => boolean
  getTotalPrice: () => number
}

const BookingContext = createContext<BookingContextType | undefined>(undefined)

export function BookingProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(bookingReducer, initialState)

  const selectTrainer = (trainer: Trainer) => {
    dispatch({ type: 'SELECT_TRAINER', payload: trainer })
  }

  const setSessionType = (type: 'online' | 'offline') => {
    dispatch({ type: 'SET_SESSION_TYPE', payload: type })
  }

  const setDate = (date: string) => {
    dispatch({ type: 'SET_DATE', payload: date })
  }

  const setTime = (time: string) => {
    dispatch({ type: 'SET_TIME', payload: time })
  }

  const updateClientInfo = (info: Partial<BookingState['clientInfo']>) => {
    dispatch({ type: 'UPDATE_CLIENT_INFO', payload: info })
  }

  const nextStep = () => {
    dispatch({ type: 'NEXT_STEP' })
  }

  const previousStep = () => {
    dispatch({ type: 'PREVIOUS_STEP' })
  }

  const resetBooking = () => {
    dispatch({ type: 'RESET_BOOKING' })
  }

  const completeBooking = () => {
    dispatch({ type: 'COMPLETE_BOOKING' })
  }

  const canProceedToNext = (): boolean => {
    switch (state.currentStep) {
      case 1:
        return !!(state.selectedTrainer && state.selectedDate && state.selectedTime)
      case 2:
        return !!(state.clientInfo.name && state.clientInfo.email && state.clientInfo.phone)
      case 3:
        return true
      default:
        return false
    }
  }

  const getTotalPrice = () => {
    if (!state.selectedTrainer) return 0
    return state.sessionType === 'online' 
      ? state.selectedTrainer.hourlyRate.online 
      : state.selectedTrainer.hourlyRate.offline
  }

  return (
    <BookingContext.Provider
      value={{
        state,
        dispatch,
        selectTrainer,
        setSessionType,
        setDate,
        setTime,
        updateClientInfo,
        nextStep,
        previousStep,
        resetBooking,
        completeBooking,
        canProceedToNext,
        getTotalPrice
      }}
    >
      {children}
    </BookingContext.Provider>
  )
}

export function useBooking() {
  const context = useContext(BookingContext)
  if (context === undefined) {
    throw new Error('useBooking must be used within a BookingProvider')
  }
  return context
}
