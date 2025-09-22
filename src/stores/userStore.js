import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export const useUserStore = create(
  persist(
    (set, get) => ({
      user: null,
      isOnboarded: false,
      subscriptionTier: 'basic',

      setUser: (userData) => set({ user: userData }),
      
      completeOnboarding: (userData) => set({ 
        user: userData, 
        isOnboarded: true 
      }),

      updateRiskProfile: (riskProfile) => set((state) => ({
        user: { ...state.user, riskProfile }
      })),

      updateSubscription: (tier) => set({ subscriptionTier: tier }),
    }),
    {
      name: 'hedgeflow-user',
    }
  )
)