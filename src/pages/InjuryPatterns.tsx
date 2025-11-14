import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import injuryPatternsData from '@/data/injuryPatterns.json'
import { useAppStore } from '@/stores/useAppStore'
import type { InjuryPattern } from '@/types'

const patterns = injuryPatternsData as InjuryPattern[]

export function InjuryPatterns() {
  const { completeModule } = useAppStore()
  const [selectedType, setSelectedType] = useState<string | null>(null)
  const [selectedPattern, setSelectedPattern] = useState<InjuryPattern | null>(null)

  const types = Array.from(new Set(patterns.map(p => p.type)))

  const filteredPatterns = selectedType
    ? patterns.filter(p => p.type === selectedType)
    : patterns

  const handlePatternSelect = (pattern: InjuryPattern) => {
    setSelectedPattern(pattern)
    completeModule('injury-patterns')
  }

  const typeColors: Record<string, "default" | "secondary" | "destructive"> = {
    blunt: 'default',
    sharp: 'destructive',
    firearm: 'secondary',
    asphyxial: 'default',
    thermal: 'destructive'
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold mb-2">Injury Pattern Recognition</h1>
        <p className="text-muted-foreground">
          Learn to identify and characterize different types of traumatic injuries
        </p>
      </div>

      {/* Educational Note */}
      <Card className="border-primary/20 bg-primary/5">
        <CardContent className="pt-6">
          <p className="text-sm">
            <strong>Educational Note:</strong> This module uses text-based descriptors only.
            No graphic imagery is included. All examples are synthetic for educational purposes.
          </p>
        </CardContent>
      </Card>

      {/* Filter by Type */}
      <Card>
        <CardHeader>
          <CardTitle>Filter by Injury Type</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-2">
            <Button
              variant={selectedType === null ? 'default' : 'outline'}
              onClick={() => setSelectedType(null)}
            >
              All Types
            </Button>
            {types.map(type => (
              <Button
                key={type}
                variant={selectedType === type ? 'default' : 'outline'}
                onClick={() => setSelectedType(type)}
              >
                {type.charAt(0).toUpperCase() + type.slice(1)} Force
              </Button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Injury Patterns Grid */}
      <div className="grid gap-4 md:grid-cols-2">
        {filteredPatterns.map(pattern => (
          <Card
            key={pattern.id}
            className={`cursor-pointer transition-all ${
              selectedPattern?.id === pattern.id ? 'border-primary' : 'hover:border-primary/50'
            }`}
            onClick={() => handlePatternSelect(pattern)}
          >
            <CardHeader>
              <div className="flex items-start justify-between gap-2">
                <CardTitle className="text-lg">{pattern.name}</CardTitle>
                <Badge variant={typeColors[pattern.type]}>
                  {pattern.type}
                </Badge>
              </div>
              <CardDescription>
                {pattern.description}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h4 className="font-semibold text-sm mb-2">Characteristics:</h4>
                <ul className="text-sm text-muted-foreground space-y-1">
                  {pattern.characteristics.map((char, idx) => (
                    <li key={idx}>• {char}</li>
                  ))}
                </ul>
              </div>

              {selectedPattern?.id === pattern.id && (
                <>
                  <div className="pt-4 border-t">
                    <h4 className="font-semibold text-sm mb-2">Differential Features:</h4>
                    <ul className="text-sm text-muted-foreground space-y-1">
                      {pattern.differentialFeatures.map((feature, idx) => (
                        <li key={idx}>• {feature}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-4 border-t">
                    <h4 className="font-semibold text-sm mb-2">Clinical Significance:</h4>
                    <p className="text-sm text-muted-foreground">
                      {pattern.clinicalSignificance}
                    </p>
                  </div>
                </>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Key Concepts */}
      <Card>
        <CardHeader>
          <CardTitle>Key Concepts in Injury Pattern Recognition</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="p-4 border rounded-lg">
              <h4 className="font-semibold mb-2">Blunt vs Sharp Force</h4>
              <p className="text-sm text-muted-foreground">
                Blunt force injuries (abrasions, contusions, lacerations) show irregular edges,
                tissue bridging, and abraded margins. Sharp force injuries (incised and stab wounds)
                have clean edges without tissue bridging.
              </p>
            </div>

            <div className="p-4 border rounded-lg">
              <h4 className="font-semibold mb-2">Pattern Recognition</h4>
              <p className="text-sm text-muted-foreground">
                Injuries may show the pattern of the causative object. Pattern contusions can
                suggest specific weapons or implements. Careful documentation is essential.
              </p>
            </div>

            <div className="p-4 border rounded-lg">
              <h4 className="font-semibold mb-2">Context is Critical</h4>
              <p className="text-sm text-muted-foreground">
                Injury interpretation requires integration with scene findings, history, and
                overall autopsy results. Isolated findings must be interpreted cautiously.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
