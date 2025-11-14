import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { UserProgress } from '../types'

interface AppState {
  // User progress tracking
  userProgress: UserProgress

  // Assessment state
  currentAssessment: string | null
  assessmentAnswers: Record<string, string | string[]>

  // Actions
  completeModule: (moduleId: string) => void
  recordAssessmentScore: (assessmentId: string, score: number) => void
  completeCase: (caseId: string) => void
  bookmarkTerm: (termId: string) => void
  unbookmarkTerm: (termId: string) => void
  setCurrentAssessment: (assessmentId: string | null) => void
  recordAnswer: (questionId: string, answer: string | string[]) => void
  clearAssessmentAnswers: () => void
  resetProgress: () => void
}

const initialProgress: UserProgress = {
  completedModules: [],
  assessmentScores: {},
  completedCases: [],
  bookmarkedTerms: [],
  lastAccessed: new Date().toISOString()
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      userProgress: initialProgress,
      currentAssessment: null,
      assessmentAnswers: {},

      completeModule: (moduleId) =>
        set((state) => ({
          userProgress: {
            ...state.userProgress,
            completedModules: state.userProgress.completedModules.includes(moduleId)
              ? state.userProgress.completedModules
              : [...state.userProgress.completedModules, moduleId],
            lastAccessed: new Date().toISOString()
          }
        })),

      recordAssessmentScore: (assessmentId, score) =>
        set((state) => ({
          userProgress: {
            ...state.userProgress,
            assessmentScores: {
              ...state.userProgress.assessmentScores,
              [assessmentId]: score
            },
            lastAccessed: new Date().toISOString()
          }
        })),

      completeCase: (caseId) =>
        set((state) => ({
          userProgress: {
            ...state.userProgress,
            completedCases: state.userProgress.completedCases.includes(caseId)
              ? state.userProgress.completedCases
              : [...state.userProgress.completedCases, caseId],
            lastAccessed: new Date().toISOString()
          }
        })),

      bookmarkTerm: (termId) =>
        set((state) => ({
          userProgress: {
            ...state.userProgress,
            bookmarkedTerms: state.userProgress.bookmarkedTerms.includes(termId)
              ? state.userProgress.bookmarkedTerms
              : [...state.userProgress.bookmarkedTerms, termId],
            lastAccessed: new Date().toISOString()
          }
        })),

      unbookmarkTerm: (termId) =>
        set((state) => ({
          userProgress: {
            ...state.userProgress,
            bookmarkedTerms: state.userProgress.bookmarkedTerms.filter(id => id !== termId),
            lastAccessed: new Date().toISOString()
          }
        })),

      setCurrentAssessment: (assessmentId) =>
        set({ currentAssessment: assessmentId }),

      recordAnswer: (questionId, answer) =>
        set((state) => ({
          assessmentAnswers: {
            ...state.assessmentAnswers,
            [questionId]: answer
          }
        })),

      clearAssessmentAnswers: () =>
        set({ assessmentAnswers: {} }),

      resetProgress: () =>
        set({
          userProgress: initialProgress,
          currentAssessment: null,
          assessmentAnswers: {}
        })
    }),
    {
      name: 'autopsy360-storage'
    }
  )
)
