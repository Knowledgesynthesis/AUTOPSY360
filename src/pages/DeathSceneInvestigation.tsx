import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { AlertCircle, CheckCircle2, MapPin, Camera, FileText, Users } from 'lucide-react'
import { useAppStore } from '@/stores/useAppStore'

interface SceneStep {
  id: string
  action: string
  importance: 'critical' | 'important' | 'recommended'
  correctOrder: number
  consequence: string
}

const sceneSteps: SceneStep[] = [
  {
    id: 'secure-scene',
    action: 'Secure the scene and establish perimeter',
    importance: 'critical',
    correctOrder: 1,
    consequence: 'Prevents contamination and preserves evidence integrity'
  },
  {
    id: 'photograph-undisturbed',
    action: 'Photograph scene before any disturbance',
    importance: 'critical',
    correctOrder: 2,
    consequence: 'Documents original scene conditions; cannot be recreated later'
  },
  {
    id: 'note-body-position',
    action: 'Document body position and lividity pattern',
    importance: 'critical',
    correctOrder: 3,
    consequence: 'Helps determine if body was moved; establishes postmortem interval markers'
  },
  {
    id: 'witness-interviews',
    action: 'Interview witnesses and first responders',
    importance: 'important',
    correctOrder: 4,
    consequence: 'Provides timeline and context; information may be lost if delayed'
  },
  {
    id: 'collect-evidence',
    action: 'Collect and document physical evidence',
    importance: 'critical',
    correctOrder: 5,
    consequence: 'Maintains chain of custody; evidence critical for investigation'
  },
  {
    id: 'medications-check',
    action: 'Document medications and medical history',
    importance: 'important',
    correctOrder: 6,
    consequence: 'Informs autopsy examination and toxicology interpretation'
  }
]

export function DeathSceneInvestigation() {
  const { completeModule } = useAppStore()
  const [selectedSteps, setSelectedSteps] = useState<string[]>([])
  const [showFeedback, setShowFeedback] = useState(false)
  const [showContent, setShowContent] = useState(true)

  const handleStepClick = (stepId: string) => {
    if (showFeedback) return

    if (selectedSteps.includes(stepId)) {
      setSelectedSteps(selectedSteps.filter(id => id !== stepId))
    } else {
      setSelectedSteps([...selectedSteps, stepId])
    }
  }

  const checkSequence = () => {
    setShowFeedback(true)
    if (selectedSteps.length === sceneSteps.length) {
      completeModule('death-investigation')
    }
  }

  const resetWorkflow = () => {
    setSelectedSteps([])
    setShowFeedback(false)
  }

  const isCorrectSequence = selectedSteps.every((stepId, index) => {
    const step = sceneSteps.find(s => s.id === stepId)
    return step && step.correctOrder === index + 1
  })

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h1 className="text-3xl font-bold mb-2">Death Scene Investigation</h1>
        <p className="text-muted-foreground">
          Learn the systematic approach to death scene investigation and evidence handling
        </p>
      </div>

      {/* Learning Content */}
      {showContent && (
        <Card>
          <CardHeader>
            <CardTitle>Key Principles of Scene Investigation</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              <div className="flex gap-3">
                <MapPin className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-semibold mb-1">Scene Context</h3>
                  <p className="text-sm text-muted-foreground">
                    The scene provides critical context that cannot be obtained from autopsy alone.
                    Scene findings inform the autopsy examination and help determine manner of death.
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <Camera className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-semibold mb-1">Documentation</h3>
                  <p className="text-sm text-muted-foreground">
                    Thorough photographic and written documentation is essential. The scene cannot
                    be recreated, so initial documentation must be comprehensive and systematic.
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <FileText className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-semibold mb-1">Chain of Custody</h3>
                  <p className="text-sm text-muted-foreground">
                    Every piece of evidence must have documented chain of custody from collection
                    to analysis to ensure integrity and legal admissibility.
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <Users className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-semibold mb-1">Multidisciplinary Collaboration</h3>
                  <p className="text-sm text-muted-foreground">
                    Scene investigation involves law enforcement, medicolegal investigators,
                    and forensic pathologists working together to gather comprehensive information.
                  </p>
                </div>
              </div>
            </div>

            <Button onClick={() => setShowContent(false)} className="w-full">
              Continue to Interactive Exercise
            </Button>
          </CardContent>
        </Card>
      )}

      {/* Interactive Workflow Simulator */}
      {!showContent && (
        <>
          <Card>
            <CardHeader>
              <CardTitle>Scene Investigation Workflow Simulator</CardTitle>
              <CardDescription>
                Arrange the scene investigation steps in the correct order. Click steps in sequence.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                {sceneSteps.map((step) => {
                  const isSelected = selectedSteps.includes(step.id)
                  const selectionIndex = selectedSteps.indexOf(step.id)
                  const importanceColor = {
                    critical: 'destructive',
                    important: 'default',
                    recommended: 'secondary'
                  } as const

                  return (
                    <div
                      key={step.id}
                      onClick={() => handleStepClick(step.id)}
                      className={`p-4 border rounded-lg cursor-pointer transition-all ${
                        isSelected
                          ? 'border-primary bg-primary/5'
                          : 'hover:border-primary/50'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            {isSelected && (
                              <span className="flex items-center justify-center w-6 h-6 rounded-full bg-primary text-primary-foreground text-sm font-bold">
                                {selectionIndex + 1}
                              </span>
                            )}
                            <h3 className="font-medium">{step.action}</h3>
                          </div>
                          <Badge variant={importanceColor[step.importance]} className="mb-2">
                            {step.importance}
                          </Badge>
                          {showFeedback && (
                            <p className="text-sm text-muted-foreground mt-2">
                              {step.consequence}
                            </p>
                          )}
                        </div>
                        {showFeedback && isSelected && (
                          <div>
                            {step.correctOrder === selectionIndex + 1 ? (
                              <CheckCircle2 className="h-5 w-5 text-green-500" />
                            ) : (
                              <AlertCircle className="h-5 w-5 text-destructive" />
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  )
                })}
              </div>

              <div className="flex gap-2">
                {!showFeedback ? (
                  <Button
                    onClick={checkSequence}
                    disabled={selectedSteps.length !== sceneSteps.length}
                    className="flex-1"
                  >
                    Check Sequence
                  </Button>
                ) : (
                  <Button onClick={resetWorkflow} variant="outline" className="flex-1">
                    Try Again
                  </Button>
                )}
              </div>

              {showFeedback && (
                <Card className={isCorrectSequence ? 'border-green-500' : 'border-destructive'}>
                  <CardContent className="pt-6">
                    <div className="flex gap-3">
                      {isCorrectSequence ? (
                        <>
                          <CheckCircle2 className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                          <div>
                            <p className="font-semibold text-green-500">Excellent!</p>
                            <p className="text-sm text-muted-foreground">
                              You've correctly ordered the scene investigation workflow. This systematic
                              approach ensures evidence integrity and provides critical context for
                              the autopsy examination.
                            </p>
                          </div>
                        </>
                      ) : (
                        <>
                          <AlertCircle className="h-5 w-5 text-destructive flex-shrink-0 mt-0.5" />
                          <div>
                            <p className="font-semibold text-destructive">Review Your Sequence</p>
                            <p className="text-sm text-muted-foreground">
                              Some steps are out of order. Review the consequences of each step
                              and consider why certain actions must precede others.
                            </p>
                          </div>
                        </>
                      )}
                    </div>
                  </CardContent>
                </Card>
              )}
            </CardContent>
          </Card>

          {/* Key Takeaways */}
          <Card>
            <CardHeader>
              <CardTitle>Key Takeaways</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm">
                <li className="flex gap-2">
                  <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                  <span>Scene security and preservation must come before documentation</span>
                </li>
                <li className="flex gap-2">
                  <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                  <span>Photography before disturbance is irreplaceable</span>
                </li>
                <li className="flex gap-2">
                  <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                  <span>Body position and lividity patterns help determine if body was moved</span>
                </li>
                <li className="flex gap-2">
                  <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                  <span>Chain of custody documentation is essential for legal admissibility</span>
                </li>
                <li className="flex gap-2">
                  <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                  <span>Scene findings directly inform autopsy examination and manner determination</span>
                </li>
              </ul>
            </CardContent>
          </Card>
        </>
      )}
    </div>
  )
}
