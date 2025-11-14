import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { AlertCircle, CheckCircle2, RotateCcw } from 'lucide-react'
import assessmentsData from '@/data/assessments.json'
import { useAppStore } from '@/stores/useAppStore'
import { calculateScore } from '@/lib/utils'
import type { AssessmentQuestion } from '@/types'

const questions = assessmentsData as AssessmentQuestion[]

export function Assessment() {
  const { recordAssessmentScore } = useAppStore()
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [answers, setAnswers] = useState<Record<string, string>>({})
  const [showResults, setShowResults] = useState(false)

  const currentQuestion = questions[currentQuestionIndex]
  const userAnswer = answers[currentQuestion.id]

  const handleAnswer = (answer: string) => {
    setAnswers({
      ...answers,
      [currentQuestion.id]: answer
    })
  }

  const nextQuestion = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1)
    } else {
      // Calculate and save score
      const correctAnswers = questions.filter(
        q => answers[q.id] === q.correctAnswer
      ).length
      const score = calculateScore(correctAnswers, questions.length)
      recordAssessmentScore('comprehensive', score)
      setShowResults(true)
    }
  }

  const previousQuestion = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1)
    }
  }

  const resetAssessment = () => {
    setCurrentQuestionIndex(0)
    setAnswers({})
    setShowResults(false)
  }

  const correctAnswers = questions.filter(
    q => answers[q.id] === q.correctAnswer
  ).length
  const score = calculateScore(correctAnswers, questions.length)

  const difficultyColors: Record<string, "default" | "secondary" | "destructive"> = {
    basic: 'secondary',
    intermediate: 'default',
    advanced: 'destructive'
  }

  if (showResults) {
    return (
      <div className="space-y-6 max-w-4xl">
        <div>
          <h1 className="text-3xl font-bold mb-2">Assessment Results</h1>
          <p className="text-muted-foreground">
            Review your performance and learn from explanations
          </p>
        </div>

        <Card className={score >= 80 ? 'border-green-500' : score >= 60 ? 'border-primary' : 'border-destructive'}>
          <CardHeader>
            <CardTitle className="text-2xl">
              Score: {score}% ({correctAnswers}/{questions.length})
            </CardTitle>
            <CardDescription>
              {score >= 80 && 'Excellent work! You have a strong understanding of the material.'}
              {score >= 60 && score < 80 && 'Good job! Review the explanations to strengthen your knowledge.'}
              {score < 60 && 'Review the material and try again. Focus on the explanations provided.'}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button onClick={resetAssessment} className="w-full">
              <RotateCcw className="h-4 w-4 mr-2" />
              Retake Assessment
            </Button>
          </CardContent>
        </Card>

        <div className="space-y-4">
          {questions.map((question, index) => {
            const isCorrect = answers[question.id] === question.correctAnswer
            return (
              <Card key={question.id} className={isCorrect ? 'border-green-500' : 'border-destructive'}>
                <CardHeader>
                  <div className="flex items-start gap-3">
                    {isCorrect ? (
                      <CheckCircle2 className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                    ) : (
                      <AlertCircle className="h-5 w-5 text-destructive flex-shrink-0 mt-0.5" />
                    )}
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="font-semibold">Question {index + 1}</span>
                        <Badge variant={difficultyColors[question.difficulty]}>
                          {question.difficulty}
                        </Badge>
                      </div>
                      <CardTitle className="text-lg">{question.question}</CardTitle>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  {question.options && (
                    <div className="space-y-2">
                      {question.options.map((option, idx) => {
                        const isUserAnswer = answers[question.id] === option
                        const isCorrectAnswer = option === question.correctAnswer
                        return (
                          <div
                            key={idx}
                            className={`p-3 border rounded-lg ${
                              isCorrectAnswer
                                ? 'border-green-500 bg-green-500/5'
                                : isUserAnswer
                                ? 'border-destructive bg-destructive/5'
                                : 'border-border'
                            }`}
                          >
                            <div className="flex items-center gap-2">
                              {isCorrectAnswer && (
                                <CheckCircle2 className="h-4 w-4 text-green-500" />
                              )}
                              {isUserAnswer && !isCorrectAnswer && (
                                <AlertCircle className="h-4 w-4 text-destructive" />
                              )}
                              <span className="text-sm">{option}</span>
                            </div>
                          </div>
                        )
                      })}
                    </div>
                  )}

                  <div className="pt-4 border-t">
                    <h4 className="font-semibold text-sm mb-2">Explanation:</h4>
                    <p className="text-sm text-muted-foreground">{question.rationale}</p>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h1 className="text-3xl font-bold mb-2">Knowledge Assessment</h1>
        <p className="text-muted-foreground">
          Test your understanding with scenario-based questions
        </p>
      </div>

      {/* Progress */}
      <Card>
        <CardContent className="pt-6">
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span>Progress</span>
              <span className="font-semibold">
                {currentQuestionIndex + 1} / {questions.length}
              </span>
            </div>
            <div className="w-full bg-secondary rounded-full h-2">
              <div
                className="bg-primary h-2 rounded-full transition-all"
                style={{
                  width: `${((currentQuestionIndex + 1) / questions.length) * 100}%`
                }}
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Question */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2 mb-2">
            <span className="text-sm text-muted-foreground">
              Question {currentQuestionIndex + 1} of {questions.length}
            </span>
            <Badge variant={difficultyColors[currentQuestion.difficulty]}>
              {currentQuestion.difficulty}
            </Badge>
          </div>
          <CardTitle>{currentQuestion.question}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {currentQuestion.options && (
            <div className="space-y-2">
              {currentQuestion.options.map((option, index) => (
                <button
                  key={index}
                  onClick={() => handleAnswer(option)}
                  className={`w-full p-4 text-left border rounded-lg transition-all ${
                    userAnswer === option
                      ? 'border-primary bg-primary/5'
                      : 'hover:border-primary/50'
                  }`}
                >
                  {option}
                </button>
              ))}
            </div>
          )}

          <div className="flex gap-2 pt-4">
            <Button
              onClick={previousQuestion}
              variant="outline"
              disabled={currentQuestionIndex === 0}
            >
              Previous
            </Button>
            <Button
              onClick={nextQuestion}
              disabled={!userAnswer}
              className="flex-1"
            >
              {currentQuestionIndex === questions.length - 1 ? 'Finish' : 'Next'}
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Topics */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Topics Covered</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-2">
            {currentQuestion.topics.map((topic, index) => (
              <Badge key={index} variant="outline">
                {topic}
              </Badge>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
