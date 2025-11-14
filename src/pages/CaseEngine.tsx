import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { ChevronDown, ChevronUp, CheckCircle2, Briefcase } from 'lucide-react'
import casesData from '@/data/cases.json'
import { useAppStore } from '@/stores/useAppStore'
import type { AutopsyCase } from '@/types'

const cases = casesData as AutopsyCase[]

export function CaseEngine() {
  const { userProgress, completeCase } = useAppStore()
  const [selectedCase, setSelectedCase] = useState<AutopsyCase | null>(null)
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({
    clinical: true,
    scene: false,
    external: false,
    internal: false,
    histology: false,
    toxicology: false,
    conclusion: false
  })

  const toggleSection = (section: string) => {
    setExpandedSections({
      ...expandedSections,
      [section]: !expandedSections[section]
    })
  }

  const handleCaseComplete = (caseId: string) => {
    completeCase(caseId)
  }

  const mannerColors: Record<string, "default" | "secondary" | "destructive"> = {
    natural: 'secondary',
    accident: 'default',
    suicide: 'destructive',
    homicide: 'destructive',
    undetermined: 'outline' as any
  }

  if (selectedCase) {
    return (
      <div className="space-y-6 max-w-4xl">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold mb-2">{selectedCase.title}</h1>
            <p className="text-muted-foreground">{selectedCase.scenario}</p>
          </div>
          <Button variant="outline" onClick={() => setSelectedCase(null)}>
            Back to Cases
          </Button>
        </div>

        {/* Clinical History */}
        <Card>
          <CardHeader
            className="cursor-pointer"
            onClick={() => toggleSection('clinical')}
          >
            <div className="flex items-center justify-between">
              <CardTitle>Clinical History</CardTitle>
              {expandedSections.clinical ? <ChevronUp /> : <ChevronDown />}
            </div>
          </CardHeader>
          {expandedSections.clinical && (
            <CardContent>
              <div className="space-y-2">
                <div className="flex gap-2">
                  <span className="font-semibold text-sm">Age Range:</span>
                  <span className="text-sm text-muted-foreground">{selectedCase.ageRange}</span>
                </div>
                <p className="text-sm text-muted-foreground">{selectedCase.clinicalHistory}</p>
              </div>
            </CardContent>
          )}
        </Card>

        {/* Scene Findings */}
        <Card>
          <CardHeader
            className="cursor-pointer"
            onClick={() => toggleSection('scene')}
          >
            <div className="flex items-center justify-between">
              <CardTitle>Scene Findings</CardTitle>
              {expandedSections.scene ? <ChevronUp /> : <ChevronDown />}
            </div>
          </CardHeader>
          {expandedSections.scene && (
            <CardContent>
              <ul className="text-sm text-muted-foreground space-y-2">
                {selectedCase.sceneFindings.map((finding, idx) => (
                  <li key={idx} className="flex gap-2">
                    <span>•</span>
                    <span>{finding}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          )}
        </Card>

        {/* External Exam */}
        <Card>
          <CardHeader
            className="cursor-pointer"
            onClick={() => toggleSection('external')}
          >
            <div className="flex items-center justify-between">
              <CardTitle>External Examination</CardTitle>
              {expandedSections.external ? <ChevronUp /> : <ChevronDown />}
            </div>
          </CardHeader>
          {expandedSections.external && (
            <CardContent>
              <ul className="text-sm text-muted-foreground space-y-2">
                {selectedCase.externalExamFindings.map((finding, idx) => (
                  <li key={idx} className="flex gap-2">
                    <span>•</span>
                    <span>{finding}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          )}
        </Card>

        {/* Internal Exam */}
        <Card>
          <CardHeader
            className="cursor-pointer"
            onClick={() => toggleSection('internal')}
          >
            <div className="flex items-center justify-between">
              <CardTitle>Internal Examination</CardTitle>
              {expandedSections.internal ? <ChevronUp /> : <ChevronDown />}
            </div>
          </CardHeader>
          {expandedSections.internal && (
            <CardContent>
              <ul className="text-sm text-muted-foreground space-y-2">
                {selectedCase.internalExamFindings.map((finding, idx) => (
                  <li key={idx} className="flex gap-2">
                    <span>•</span>
                    <span>{finding}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          )}
        </Card>

        {/* Histology */}
        <Card>
          <CardHeader
            className="cursor-pointer"
            onClick={() => toggleSection('histology')}
          >
            <div className="flex items-center justify-between">
              <CardTitle>Histology Findings</CardTitle>
              {expandedSections.histology ? <ChevronUp /> : <ChevronDown />}
            </div>
          </CardHeader>
          {expandedSections.histology && (
            <CardContent>
              <div className="space-y-4">
                {selectedCase.histologyFindings.map((finding) => (
                  <div key={finding.id} className="p-3 border rounded-lg">
                    <h4 className="font-semibold text-sm mb-1">{finding.organ}</h4>
                    <p className="text-sm text-muted-foreground mb-2">{finding.finding}</p>
                    <p className="text-sm">
                      <span className="font-semibold">Significance: </span>
                      {finding.significance}
                    </p>
                  </div>
                ))}
              </div>
            </CardContent>
          )}
        </Card>

        {/* Toxicology */}
        <Card>
          <CardHeader
            className="cursor-pointer"
            onClick={() => toggleSection('toxicology')}
          >
            <div className="flex items-center justify-between">
              <CardTitle>Toxicology Results</CardTitle>
              {expandedSections.toxicology ? <ChevronUp /> : <ChevronDown />}
            </div>
          </CardHeader>
          {expandedSections.toxicology && (
            <CardContent>
              <div className="space-y-4">
                {selectedCase.toxicologyResults.map((result) => (
                  <div key={result.id} className="p-3 border rounded-lg">
                    <div className="flex items-center gap-2 mb-2">
                      <h4 className="font-semibold text-sm">{result.substance}</h4>
                      <Badge variant="outline">{result.level}</Badge>
                      <Badge variant="secondary">{result.testMethod.toUpperCase()}</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground mb-2">{result.interpretation}</p>
                    <p className="text-sm">{result.clinicalContext}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          )}
        </Card>

        {/* Conclusion */}
        <Card>
          <CardHeader
            className="cursor-pointer"
            onClick={() => toggleSection('conclusion')}
          >
            <div className="flex items-center justify-between">
              <CardTitle>Final Diagnosis & Learning Points</CardTitle>
              {expandedSections.conclusion ? <ChevronUp /> : <ChevronDown />}
            </div>
          </CardHeader>
          {expandedSections.conclusion && (
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div className="p-3 border rounded-lg bg-card">
                  <h4 className="font-semibold text-sm mb-1">Cause of Death</h4>
                  <p className="text-sm text-muted-foreground">{selectedCase.causeOfDeath}</p>
                </div>

                <div className="p-3 border rounded-lg bg-card">
                  <h4 className="font-semibold text-sm mb-1">Manner of Death</h4>
                  <Badge variant={mannerColors[selectedCase.mannerOfDeath]}>
                    {selectedCase.mannerOfDeath.toUpperCase()}
                  </Badge>
                </div>

                {selectedCase.contributingFactors.length > 0 && (
                  <div className="p-3 border rounded-lg bg-card">
                    <h4 className="font-semibold text-sm mb-2">Contributing Factors</h4>
                    <ul className="text-sm text-muted-foreground space-y-1">
                      {selectedCase.contributingFactors.map((factor, idx) => (
                        <li key={idx}>• {factor}</li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="p-3 border rounded-lg bg-primary/5">
                  <h4 className="font-semibold text-sm mb-2">Rationale</h4>
                  <p className="text-sm text-muted-foreground">{selectedCase.rationale}</p>
                </div>

                <div className="p-3 border rounded-lg bg-card">
                  <h4 className="font-semibold text-sm mb-2">Learning Points</h4>
                  <ul className="text-sm text-muted-foreground space-y-2">
                    {selectedCase.learningPoints.map((point, idx) => (
                      <li key={idx} className="flex gap-2">
                        <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <Button
                onClick={() => handleCaseComplete(selectedCase.id)}
                className="w-full"
                disabled={userProgress.completedCases.includes(selectedCase.id)}
              >
                {userProgress.completedCases.includes(selectedCase.id) ? (
                  <>
                    <CheckCircle2 className="h-4 w-4 mr-2" />
                    Case Completed
                  </>
                ) : (
                  'Mark as Complete'
                )}
              </Button>
            </CardContent>
          )}
        </Card>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold mb-2">Integrated Case Studies</h1>
        <p className="text-muted-foreground">
          Apply your knowledge to complete synthetic autopsy scenarios
        </p>
      </div>

      <Card className="border-primary/20 bg-primary/5">
        <CardContent className="pt-6">
          <div className="flex gap-3">
            <Briefcase className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
            <div className="space-y-1">
              <p className="text-sm font-medium">Synthetic Educational Cases</p>
              <p className="text-sm text-muted-foreground">
                All cases are synthetic and created for educational purposes only.
                These do not represent real individuals or actual forensic cases.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-4 md:grid-cols-2">
        {cases.map((caseItem) => {
          const isCompleted = userProgress.completedCases.includes(caseItem.id)
          return (
            <Card key={caseItem.id} className="flex flex-col">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <CardTitle className="text-lg">{caseItem.title}</CardTitle>
                  {isCompleted && (
                    <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0" />
                  )}
                </div>
                <CardDescription>{caseItem.scenario}</CardDescription>
              </CardHeader>
              <CardContent className="flex-1 flex flex-col justify-between gap-4">
                <div className="space-y-2">
                  <div className="flex gap-2 flex-wrap">
                    <Badge variant={mannerColors[caseItem.mannerOfDeath]}>
                      {caseItem.mannerOfDeath}
                    </Badge>
                    <Badge variant="outline">{caseItem.ageRange}</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground line-clamp-2">
                    Integrates scene findings, autopsy results, histology, and toxicology
                  </p>
                </div>
                <Button onClick={() => setSelectedCase(caseItem)} className="w-full">
                  {isCompleted ? 'Review Case' : 'Start Case'}
                </Button>
              </CardContent>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
