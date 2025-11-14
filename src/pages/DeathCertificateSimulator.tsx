import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { AlertCircle, CheckCircle2, ScrollText } from 'lucide-react'
import { useAppStore } from '@/stores/useAppStore'

export function DeathCertificateSimulator() {
  const { completeModule } = useAppStore()
  const [certificate, setCertificate] = useState({
    partI_a: '',
    partI_b: '',
    partI_c: '',
    partI_d: '',
    partII: '',
    manner: 'natural'
  })
  const [showGuidance, setShowGuidance] = useState(true)

  const handleChange = (field: string, value: string) => {
    setCertificate({
      ...certificate,
      [field]: value
    })
  }

  const handleSubmit = () => {
    completeModule('death-certificate')
    alert('Certificate completed! In practice, this would be reviewed and submitted to vital statistics.')
  }

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h1 className="text-3xl font-bold mb-2">Death Certificate Simulator</h1>
        <p className="text-muted-foreground">
          Learn to complete death certificates accurately and legally
        </p>
      </div>

      {showGuidance && (
        <Card className="border-primary/20 bg-primary/5">
          <CardHeader>
            <div className="flex items-start justify-between gap-4">
              <div className="flex gap-3">
                <ScrollText className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                <div>
                  <CardTitle className="text-lg mb-2">Death Certificate Guidance</CardTitle>
                  <div className="space-y-2 text-sm">
                    <p><strong>Part I:</strong> Causal sequence leading to death (immediate → underlying)</p>
                    <ul className="list-disc list-inside space-y-1 text-muted-foreground ml-4">
                      <li>Line (a): Immediate cause (final disease/condition)</li>
                      <li>Line (b): Due to (or as consequence of)</li>
                      <li>Line (c): Due to (or as consequence of)</li>
                      <li>Line (d): Underlying cause (disease/injury that started the sequence)</li>
                    </ul>
                    <p className="mt-2"><strong>Part II:</strong> Other significant conditions contributing but not directly causing death</p>
                  </div>
                </div>
              </div>
              <Button variant="ghost" size="sm" onClick={() => setShowGuidance(false)}>
                Dismiss
              </Button>
            </div>
          </CardHeader>
        </Card>
      )}

      <Card>
        <CardHeader>
          <CardTitle>Death Certificate - Cause of Death Section</CardTitle>
          <CardDescription>
            Complete the certificate following proper sequencing
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="border-2 border-primary/20 rounded-lg p-6 space-y-4">
            <div>
              <h3 className="font-semibold mb-4">PART I. Enter the chain of events leading directly to death</h3>

              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium flex items-center gap-2">
                    <span className="font-mono bg-muted px-2 py-1 rounded">a.</span>
                    Immediate cause (final disease or condition)
                  </label>
                  <input
                    type="text"
                    className="w-full p-3 border rounded-md bg-background focus:outline-none focus:ring-2 focus:ring-primary"
                    placeholder="e.g., Acute myocardial infarction"
                    value={certificate.partI_a}
                    onChange={(e) => handleChange('partI_a', e.target.value)}
                  />
                </div>

                <div className="pl-8 space-y-2">
                  <label className="text-sm font-medium flex items-center gap-2">
                    <span className="font-mono bg-muted px-2 py-1 rounded">b.</span>
                    Due to (or as a consequence of)
                  </label>
                  <input
                    type="text"
                    className="w-full p-3 border rounded-md bg-background focus:outline-none focus:ring-2 focus:ring-primary"
                    placeholder="e.g., Atherosclerotic coronary artery disease (optional)"
                    value={certificate.partI_b}
                    onChange={(e) => handleChange('partI_b', e.target.value)}
                  />
                </div>

                <div className="pl-16 space-y-2">
                  <label className="text-sm font-medium flex items-center gap-2">
                    <span className="font-mono bg-muted px-2 py-1 rounded">c.</span>
                    Due to (or as a consequence of)
                  </label>
                  <input
                    type="text"
                    className="w-full p-3 border rounded-md bg-background focus:outline-none focus:ring-2 focus:ring-primary"
                    placeholder="(optional)"
                    value={certificate.partI_c}
                    onChange={(e) => handleChange('partI_c', e.target.value)}
                  />
                </div>

                <div className="pl-24 space-y-2">
                  <label className="text-sm font-medium flex items-center gap-2">
                    <span className="font-mono bg-muted px-2 py-1 rounded">d.</span>
                    Underlying cause (disease or injury that initiated the sequence)
                  </label>
                  <input
                    type="text"
                    className="w-full p-3 border rounded-md bg-background focus:outline-none focus:ring-2 focus:ring-primary"
                    placeholder="(optional)"
                    value={certificate.partI_d}
                    onChange={(e) => handleChange('partI_d', e.target.value)}
                  />
                </div>
              </div>
            </div>

            <div className="pt-6 border-t">
              <h3 className="font-semibold mb-4">PART II. Other significant conditions</h3>
              <div className="space-y-2">
                <label className="text-sm text-muted-foreground">
                  Conditions contributing to death but not part of the direct causal sequence
                </label>
                <textarea
                  className="w-full min-h-[80px] p-3 border rounded-md bg-background focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="e.g., Hypertension, Diabetes mellitus"
                  value={certificate.partII}
                  onChange={(e) => handleChange('partII', e.target.value)}
                />
              </div>
            </div>

            <div className="pt-6 border-t">
              <h3 className="font-semibold mb-4">Manner of Death</h3>
              <select
                className="w-full p-3 border rounded-md bg-background focus:outline-none focus:ring-2 focus:ring-primary"
                value={certificate.manner}
                onChange={(e) => handleChange('manner', e.target.value)}
              >
                <option value="natural">Natural</option>
                <option value="accident">Accident</option>
                <option value="suicide">Suicide</option>
                <option value="homicide">Homicide</option>
                <option value="pending">Pending Investigation</option>
                <option value="undetermined">Could not be determined</option>
              </select>
            </div>
          </div>

          <Button onClick={handleSubmit} className="w-full">
            Complete Certificate
          </Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Common Errors to Avoid</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="flex gap-3 p-3 border border-destructive/20 rounded-lg bg-destructive/5">
              <AlertCircle className="h-5 w-5 text-destructive flex-shrink-0 mt-0.5" />
              <div className="text-sm">
                <strong>DO NOT</strong> list mechanism of death (e.g., "cardiac arrest," "respiratory failure")
                as cause. These are how someone died, not why.
              </div>
            </div>

            <div className="flex gap-3 p-3 border border-destructive/20 rounded-lg bg-destructive/5">
              <AlertCircle className="h-5 w-5 text-destructive flex-shrink-0 mt-0.5" />
              <div className="text-sm">
                <strong>DO NOT</strong> use abbreviations or unclear terminology. Write out full
                disease names clearly.
              </div>
            </div>

            <div className="flex gap-3 p-3 border border-green-500/20 rounded-lg bg-green-500/5">
              <CheckCircle2 className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
              <div className="text-sm">
                <strong>DO</strong> sequence from immediate (top) to underlying (bottom) in Part I
              </div>
            </div>

            <div className="flex gap-3 p-3 border border-green-500/20 rounded-lg bg-green-500/5">
              <CheckCircle2 className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
              <div className="text-sm">
                <strong>DO</strong> include time intervals if known (e.g., "minutes," "3 days")
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
