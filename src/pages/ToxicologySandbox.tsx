import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { AlertTriangle, CheckCircle2, FlaskConical } from 'lucide-react'
import { useAppStore } from '@/stores/useAppStore'

type SubstanceLevel = 'not-detected' | 'therapeutic' | 'elevated' | 'concerning' | 'potentially-lethal'

interface Substance {
  id: string
  name: string
  value: number
  unit: string
  ranges: {
    therapeutic: [number, number]
    elevated: [number, number]
    concerning: [number, number]
    lethal: number
  }
}

const substances: Substance[] = [
  {
    id: 'ethanol',
    name: 'Ethanol',
    value: 0,
    unit: 'g/dL',
    ranges: {
      therapeutic: [0, 0.08],
      elevated: [0.08, 0.2],
      concerning: [0.2, 0.35],
      lethal: 0.35
    }
  },
  {
    id: 'opioid',
    name: 'Opioid (conceptual)',
    value: 0,
    unit: 'ng/mL',
    ranges: {
      therapeutic: [10, 80],
      elevated: [80, 200],
      concerning: [200, 500],
      lethal: 500
    }
  }
]

export function ToxicologySandbox() {
  const { completeModule } = useAppStore()
  const [levels, setLevels] = useState<Record<string, number>>({
    ethanol: 0,
    opioid: 0
  })

  const handleLevelChange = (substanceId: string, value: number) => {
    setLevels({
      ...levels,
      [substanceId]: value
    })
    completeModule('toxicology')
  }

  const getClassification = (substance: Substance, value: number): SubstanceLevel => {
    if (value === 0) return 'not-detected'
    if (value >= substance.ranges.lethal) return 'potentially-lethal'
    if (value >= substance.ranges.concerning[0]) return 'concerning'
    if (value >= substance.ranges.elevated[0]) return 'elevated'
    return 'therapeutic'
  }

  const classificationColors: Record<SubstanceLevel, string> = {
    'not-detected': 'text-muted-foreground',
    'therapeutic': 'text-green-500',
    'elevated': 'text-yellow-500',
    'concerning': 'text-orange-500',
    'potentially-lethal': 'text-destructive'
  }

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h1 className="text-3xl font-bold mb-2">Toxicology Interpretation Sandbox</h1>
        <p className="text-muted-foreground">
          Understand toxicology testing methods and interpretation principles
        </p>
      </div>

      <Card className="border-destructive/20 bg-destructive/5">
        <CardContent className="pt-6">
          <div className="flex gap-3">
            <AlertTriangle className="h-5 w-5 text-destructive flex-shrink-0 mt-0.5" />
            <div className="space-y-1">
              <p className="text-sm font-medium">Conceptual Simulator Only</p>
              <p className="text-sm text-muted-foreground">
                This sandbox uses simplified, conceptual ranges for educational purposes only.
                Real toxicology interpretation requires comprehensive clinical context, postmortem
                redistribution considerations, and expert analysis. Never use for clinical decisions.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Educational Content */}
      <Card>
        <CardHeader>
          <CardTitle>Key Concepts in Forensic Toxicology</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="p-4 border rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <FlaskConical className="h-4 w-4 text-primary" />
                <h4 className="font-semibold text-sm">Screening vs Confirmatory</h4>
              </div>
              <p className="text-sm text-muted-foreground">
                Immunoassays provide presumptive screening. Confirmatory testing using GC-MS or
                LC-MS is required for definitive identification and quantification.
              </p>
            </div>

            <div className="p-4 border rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <FlaskConical className="h-4 w-4 text-primary" />
                <h4 className="font-semibold text-sm">Postmortem Redistribution</h4>
              </div>
              <p className="text-sm text-muted-foreground">
                Drug movement from tissues into blood after death can alter concentrations.
                Peripheral blood is preferred over cardiac blood for most substances.
              </p>
            </div>

            <div className="p-4 border rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <FlaskConical className="h-4 w-4 text-primary" />
                <h4 className="font-semibold text-sm">Clinical Context</h4>
              </div>
              <p className="text-sm text-muted-foreground">
                Toxicology levels must be interpreted with clinical history, tolerance, and
                polypharmacy. Therapeutic levels can be lethal when combined.
              </p>
            </div>

            <div className="p-4 border rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <FlaskConical className="h-4 w-4 text-primary" />
                <h4 className="font-semibold text-sm">Sample Selection</h4>
              </div>
              <p className="text-sm text-muted-foreground">
                Different specimens (blood, urine, vitreous, tissue) provide different
                information and have different interpretation considerations.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Interactive Sandbox */}
      <div className="space-y-4">
        {substances.map((substance) => {
          const currentValue = levels[substance.id]
          const classification = getClassification(substance, currentValue)

          return (
            <Card key={substance.id}>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg">{substance.name}</CardTitle>
                  <Badge className={classificationColors[classification]}>
                    {classification.replace('-', ' ').toUpperCase()}
                  </Badge>
                </div>
                <CardDescription>
                  Adjust the concentration and observe the interpretation
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Current Value:</span>
                    <span className="font-semibold">
                      {currentValue} {substance.unit}
                    </span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max={substance.ranges.lethal * 1.5}
                    step={substance.id === 'ethanol' ? 0.01 : 10}
                    value={currentValue}
                    onChange={(e) => handleLevelChange(substance.id, parseFloat(e.target.value))}
                    className="w-full"
                  />
                </div>

                <div className="grid grid-cols-4 gap-2 text-xs">
                  <div className="p-2 border rounded text-center">
                    <div className="font-semibold">Therapeutic</div>
                    <div className="text-muted-foreground">
                      {substance.ranges.therapeutic[0]}-{substance.ranges.therapeutic[1]}
                    </div>
                  </div>
                  <div className="p-2 border rounded text-center">
                    <div className="font-semibold">Elevated</div>
                    <div className="text-muted-foreground">
                      {substance.ranges.elevated[0]}-{substance.ranges.elevated[1]}
                    </div>
                  </div>
                  <div className="p-2 border rounded text-center">
                    <div className="font-semibold">Concerning</div>
                    <div className="text-muted-foreground">
                      {substance.ranges.concerning[0]}-{substance.ranges.concerning[1]}
                    </div>
                  </div>
                  <div className="p-2 border rounded text-center">
                    <div className="font-semibold">Lethal</div>
                    <div className="text-muted-foreground">
                      &gt;{substance.ranges.lethal}
                    </div>
                  </div>
                </div>

                {classification === 'potentially-lethal' && (
                  <Card className="border-destructive bg-destructive/5">
                    <CardContent className="pt-4">
                      <p className="text-sm">
                        <strong>Interpretation:</strong> This level is potentially lethal and
                        could contribute to death. Consider clinical context, tolerance, and
                        other substances present.
                      </p>
                    </CardContent>
                  </Card>
                )}
              </CardContent>
            </Card>
          )
        })}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Key Takeaways</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-2 text-sm">
            <li className="flex gap-2">
              <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
              <span>Screening tests require confirmatory testing for legal purposes</span>
            </li>
            <li className="flex gap-2">
              <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
              <span>Postmortem redistribution must be considered when interpreting levels</span>
            </li>
            <li className="flex gap-2">
              <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
              <span>Polypharmacy creates synergistic effects - individual levels may be misleading</span>
            </li>
            <li className="flex gap-2">
              <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
              <span>Clinical context and tolerance are critical for interpretation</span>
            </li>
          </ul>
        </CardContent>
      </Card>
    </div>
  )
}
