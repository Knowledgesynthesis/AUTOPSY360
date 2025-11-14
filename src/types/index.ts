// Core domain types for Autopsy360

export type MannerOfDeath = 'natural' | 'accident' | 'suicide' | 'homicide' | 'undetermined' | 'pending'

export type InjuryType = 'blunt' | 'sharp' | 'firearm' | 'asphyxial' | 'thermal' | 'chemical' | 'other'

export type ToxicologyLevel = 'therapeutic' | 'elevated' | 'concerning' | 'potentially-lethal' | 'not-detected'

export interface SceneInvestigation {
  id: string
  title: string
  description: string
  location: string
  evidenceCollected: string[]
  timelineEvents: TimelineEvent[]
  initialFindings: string[]
}

export interface TimelineEvent {
  id: string
  timestamp: string
  description: string
  significance: string
}

export interface InjuryPattern {
  id: string
  type: InjuryType
  name: string
  description: string
  characteristics: string[]
  differentialFeatures: string[]
  clinicalSignificance: string
}

export interface ToxicologyResult {
  id: string
  substance: string
  level: ToxicologyLevel
  sampleType: 'blood' | 'urine' | 'vitreous' | 'tissue' | 'gastric'
  testMethod: 'immunoassay' | 'gc-ms' | 'lc-ms' | 'other'
  interpretation: string
  clinicalContext: string
}

export interface HistologyFinding {
  id: string
  organ: string
  finding: string
  significance: string
  differentials: string[]
}

export interface AutopsyCase {
  id: string
  title: string
  scenario: string
  ageRange: string
  clinicalHistory: string
  sceneFindings: string[]
  externalExamFindings: string[]
  internalExamFindings: string[]
  histologyFindings: HistologyFinding[]
  toxicologyResults: ToxicologyResult[]
  causeOfDeath: string
  mechanismOfDeath: string
  mannerOfDeath: MannerOfDeath
  contributingFactors: string[]
  rationale: string
  learningPoints: string[]
}

export interface AssessmentQuestion {
  id: string
  type: 'multiple-choice' | 'classification' | 'scenario' | 'ordering'
  question: string
  options?: string[]
  correctAnswer: string | string[]
  rationale: string
  difficulty: 'basic' | 'intermediate' | 'advanced'
  topics: string[]
}

export interface GlossaryTerm {
  id: string
  term: string
  definition: string
  category: 'anatomy' | 'pathology' | 'toxicology' | 'legal' | 'procedure' | 'documentation'
  relatedTerms: string[]
  examples?: string[]
}

export interface Module {
  id: string
  title: string
  description: string
  icon: string
  path: string
  estimatedTime: string
  difficulty: 'beginner' | 'intermediate' | 'advanced'
  prerequisites: string[]
  learningObjectives: string[]
}

export interface UserProgress {
  completedModules: string[]
  assessmentScores: Record<string, number>
  completedCases: string[]
  bookmarkedTerms: string[]
  lastAccessed: string
}
