import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { AlertCircle, CheckCircle2, Info } from 'lucide-react'
import { useAppStore } from '@/stores/useAppStore'

interface ClassificationItem {
  id: string
  text: string
  correctCategory: 'cause' | 'mechanism' | 'manner'
  explanation: string
}

const items: ClassificationItem[] = [
  {
    id: 'item-1',
    text: 'Atherosclerotic cardiovascular disease',
    correctCategory: 'cause',
    explanation: 'This is the disease process that initiated the lethal sequence of events'
  },
  {
    id: 'item-2',
    text: 'Exsanguination',
    correctCategory: 'mechanism',
    explanation: 'This is the physiological derangement (blood loss) that is incompatible with life. Should NOT be listed on death certificates.'
  },
  {
    id: 'item-3',
    text: 'Natural',
    correctCategory: 'manner',
    explanation: 'This describes the circumstances: death from disease processes'
  },
  {
    id: 'item-4',
    text: 'Gunshot wound to chest',
    correctCategory: 'cause',
    explanation: 'This is the injury that initiated the lethal sequence'
  },
  {
    id: 'item-5',
    text: 'Cardiac arrhythmia',
    correctCategory: 'mechanism',
    explanation: 'This is the terminal physiological disturbance. The underlying disease causing the arrhythmia should be the cause.'
  },
  {
    id: 'item-6',
    text: 'Homicide',
    correctCategory: 'manner',
    explanation: 'This describes the circumstances: death at the hands of another'
  },
  {
    id: 'item-7',
    text: 'Blunt force head trauma',
    correctCategory: 'cause',
    explanation: 'This is the injury that initiated the lethal sequence'
  },
  {
    id: 'item-8',
    text: 'Respiratory failure',
    correctCategory: 'mechanism',
    explanation: 'This is the terminal physiological disturbance, not the cause'
  },
  {
    id: 'item-9',
    text: 'Accident',
    correctCategory: 'manner',
    explanation: 'This describes the circumstances: unintentional injury'
  }
]

export function CauseMechanismManner() {
  const { completeModule } = useAppStore()
  const [classifications, setClassifications] = useState<Record<string, 'cause' | 'mechanism' | 'manner' | null>>({})
  const [showFeedback, setShowFeedback] = useState(false)
  const [showEducation, setShowEducation] = useState(true)

  const handleClassify = (itemId: string, category: 'cause' | 'mechanism' | 'manner') => {
    setClassifications({
      ...classifications,
      [itemId]: classifications[itemId] === category ? null : category
    })
  }

  const checkAnswers = () => {
    setShowFeedback(true)
    const allCorrect = items.every(item => classifications[item.id] === item.correctCategory)
    if (allCorrect) {
      completeModule('cause-mechanism-manner')
    }
  }

  const resetExercise = () => {
    setClassifications({})
    setShowFeedback(false)
  }

  const getItemStatus = (item: ClassificationItem) => {
    if (!showFeedback) return null
    const userAnswer = classifications[item.id]
    return userAnswer === item.correctCategory ? 'correct' : 'incorrect'
  }

  const allClassified = items.every(item => classifications[item.id] !== undefined && classifications[item.id] !== null)
  const correctCount = items.filter(item => classifications[item.id] === item.correctCategory).length

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h1 className="text-3xl font-bold mb-2">Cause vs Mechanism vs Manner of Death</h1>
        <p className="text-muted-foreground">
          Master the critical distinctions between cause, mechanism, and manner of death
        </p>
      </div>

      {/* Educational Content */}
      {showEducation && (
        <Card className="border-primary/20">
          <CardHeader>
            <CardTitle>Critical Definitions</CardTitle>
            <CardDescription>
              These distinctions are fundamental to accurate death certification and medicolegal practice
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-4">
              <div className="p-4 border rounded-lg bg-card">
                <div className="flex items-start gap-3">
                  <Badge>Cause</Badge>
                  <div className="flex-1">
                    <h3 className="font-semibold mb-1">Cause of Death</h3>
                    <p className="text-sm text-muted-foreground mb-2">
                      The disease or injury that initiated the sequence of events leading directly to death.
                    </p>
                    <p className="text-sm font-medium">Examples:</p>
                    <ul className="text-sm text-muted-foreground list-disc list-inside mt-1">
                      <li>Atherosclerotic cardiovascular disease</li>
                      <li>Gunshot wound to the head</li>
                      <li>Blunt force trauma</li>
                      <li>Community-acquired pneumonia</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="p-4 border rounded-lg bg-card">
                <div className="flex items-start gap-3">
                  <Badge variant="secondary">Mechanism</Badge>
                  <div className="flex-1">
                    <h3 className="font-semibold mb-1">Mechanism of Death</h3>
                    <p className="text-sm text-muted-foreground mb-2">
                      The physiological derangement or biochemical disturbance produced by the cause
                      of death that is incompatible with life. Should NOT be listed on death certificates.
                    </p>
                    <p className="text-sm font-medium">Examples:</p>
                    <ul className="text-sm text-muted-foreground list-disc list-inside mt-1">
                      <li>Exsanguination (bleeding to death)</li>
                      <li>Cardiac arrhythmia</li>
                      <li>Respiratory failure</li>
                      <li>Increased intracranial pressure</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="p-4 border rounded-lg bg-card">
                <div className="flex items-start gap-3">
                  <Badge variant="destructive">Manner</Badge>
                  <div className="flex-1">
                    <h3 className="font-semibold mb-1">Manner of Death</h3>
                    <p className="text-sm text-muted-foreground mb-2">
                      The circumstances under which the death occurred. A medicolegal classification,
                      not a medical diagnosis.
                    </p>
                    <p className="text-sm font-medium">Five Categories:</p>
                    <ul className="text-sm text-muted-foreground list-disc list-inside mt-1">
                      <li><strong>Natural:</strong> Death from disease processes</li>
                      <li><strong>Accident:</strong> Unintentional injury</li>
                      <li><strong>Suicide:</strong> Self-inflicted with intent to die</li>
                      <li><strong>Homicide:</strong> Death at the hands of another</li>
                      <li><strong>Undetermined:</strong> Insufficient information to classify</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            <Card className="bg-muted/50 border-0">
              <CardContent className="pt-6">
                <div className="flex gap-3">
                  <Info className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                  <div className="text-sm space-y-2">
                    <p className="font-semibold">Common Mistake:</p>
                    <p className="text-muted-foreground">
                      Listing mechanism instead of cause on death certificates is a frequent error.
                      For example, "cardiac arrest" or "respiratory failure" are mechanisms - the
                      underlying cause (disease or injury) should be documented instead.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Button onClick={() => setShowEducation(false)} className="w-full">
              Start Classification Exercise
            </Button>
          </CardContent>
        </Card>
      )}

      {/* Interactive Classification Exercise */}
      {!showEducation && (
        <>
          <Card>
            <CardHeader>
              <CardTitle>Classification Exercise</CardTitle>
              <CardDescription>
                Classify each term as Cause, Mechanism, or Manner of death
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                {items.map((item) => {
                  const status = getItemStatus(item)
                  const userAnswer = classifications[item.id]

                  return (
                    <div
                      key={item.id}
                      className={`p-4 border rounded-lg ${
                        status === 'correct' ? 'border-green-500 bg-green-500/5' :
                        status === 'incorrect' ? 'border-destructive bg-destructive/5' :
                        'border-border'
                      }`}
                    >
                      <div className="space-y-3">
                        <div className="flex items-start justify-between gap-4">
                          <p className="font-medium flex-1">{item.text}</p>
                          {showFeedback && (
                            <div>
                              {status === 'correct' ? (
                                <CheckCircle2 className="h-5 w-5 text-green-500" />
                              ) : (
                                <AlertCircle className="h-5 w-5 text-destructive" />
                              )}
                            </div>
                          )}
                        </div>

                        <div className="flex gap-2">
                          <Button
                            size="sm"
                            variant={userAnswer === 'cause' ? 'default' : 'outline'}
                            onClick={() => handleClassify(item.id, 'cause')}
                            disabled={showFeedback}
                          >
                            Cause
                          </Button>
                          <Button
                            size="sm"
                            variant={userAnswer === 'mechanism' ? 'default' : 'outline'}
                            onClick={() => handleClassify(item.id, 'mechanism')}
                            disabled={showFeedback}
                          >
                            Mechanism
                          </Button>
                          <Button
                            size="sm"
                            variant={userAnswer === 'manner' ? 'default' : 'outline'}
                            onClick={() => handleClassify(item.id, 'manner')}
                            disabled={showFeedback}
                          >
                            Manner
                          </Button>
                        </div>

                        {showFeedback && (
                          <div className="pt-2 border-t">
                            <p className="text-sm text-muted-foreground">
                              <span className="font-semibold">Explanation: </span>
                              {item.explanation}
                            </p>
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
                    onClick={checkAnswers}
                    disabled={!allClassified}
                    className="flex-1"
                  >
                    Check Answers
                  </Button>
                ) : (
                  <Button onClick={resetExercise} variant="outline" className="flex-1">
                    Try Again
                  </Button>
                )}
              </div>

              {showFeedback && (
                <Card className={correctCount === items.length ? 'border-green-500' : 'border-primary'}>
                  <CardContent className="pt-6">
                    <div className="flex gap-3">
                      {correctCount === items.length ? (
                        <>
                          <CheckCircle2 className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                          <div>
                            <p className="font-semibold text-green-500">Perfect Score!</p>
                            <p className="text-sm text-muted-foreground">
                              You correctly classified all {items.length} terms. You understand the critical
                              distinctions between cause, mechanism, and manner of death.
                            </p>
                          </div>
                        </>
                      ) : (
                        <>
                          <Info className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                          <div>
                            <p className="font-semibold">Score: {correctCount}/{items.length}</p>
                            <p className="text-sm text-muted-foreground">
                              Review the explanations for incorrect answers and try again.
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

          <Card>
            <CardHeader>
              <CardTitle>Key Principles</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm">
                <li className="flex gap-2">
                  <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                  <span>Cause = What disease or injury started the lethal process</span>
                </li>
                <li className="flex gap-2">
                  <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                  <span>Mechanism = How the cause killed (physiological pathway) - NOT for death certificates</span>
                </li>
                <li className="flex gap-2">
                  <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                  <span>Manner = Circumstances under which death occurred (5 categories)</span>
                </li>
                <li className="flex gap-2">
                  <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                  <span>Never list mechanism as cause on death certificates</span>
                </li>
                <li className="flex gap-2">
                  <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                  <span>Manner is a medicolegal determination, not a medical diagnosis</span>
                </li>
              </ul>
            </CardContent>
          </Card>
        </>
      )}
    </div>
  )
}
