import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { CheckCircle2, FileText } from 'lucide-react'
import { useAppStore } from '@/stores/useAppStore'

export function AutopsyReportBuilder() {
  const { completeModule } = useAppStore()
  const [reportData, setReportData] = useState({
    externalExam: '',
    internalExam: '',
    causeOfDeath: '',
    mannerOfDeath: 'natural'
  })

  const handleChange = (field: string, value: string) => {
    setReportData({
      ...reportData,
      [field]: value
    })
  }

  const handleSubmit = () => {
    completeModule('report-builder')
    alert('Report saved! In a production system, this would be validated and stored.')
  }

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h1 className="text-3xl font-bold mb-2">Autopsy Report Builder</h1>
        <p className="text-muted-foreground">
          Practice creating structured, comprehensive autopsy reports
        </p>
      </div>

      <Card className="border-primary/20 bg-primary/5">
        <CardContent className="pt-6">
          <div className="flex gap-3">
            <FileText className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-medium mb-1">NAME Standards</p>
              <p className="text-sm text-muted-foreground">
                Autopsy reports should follow National Association of Medical Examiners (NAME)
                standards for completeness, accuracy, and medicolegal documentation.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Report Template</CardTitle>
          <CardDescription>
            Complete each section of the autopsy report
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <label className="text-sm font-semibold">External Examination</label>
            <textarea
              className="w-full min-h-[100px] p-3 border rounded-md bg-background focus:outline-none focus:ring-2 focus:ring-primary"
              placeholder="Describe external findings systematically..."
              value={reportData.externalExam}
              onChange={(e) => handleChange('externalExam', e.target.value)}
            />
            <p className="text-xs text-muted-foreground">
              Include: body measurements, identifying features, external injuries, rigor/lividity
            </p>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold">Internal Examination</label>
            <textarea
              className="w-full min-h-[150px] p-3 border rounded-md bg-background focus:outline-none focus:ring-2 focus:ring-primary"
              placeholder="Describe internal organ findings systematically..."
              value={reportData.internalExam}
              onChange={(e) => handleChange('internalExam', e.target.value)}
            />
            <p className="text-xs text-muted-foreground">
              Include: organ weights, pathological findings, internal injuries, organ-by-organ description
            </p>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold">Cause of Death</label>
            <input
              type="text"
              className="w-full p-3 border rounded-md bg-background focus:outline-none focus:ring-2 focus:ring-primary"
              placeholder="State the cause of death..."
              value={reportData.causeOfDeath}
              onChange={(e) => handleChange('causeOfDeath', e.target.value)}
            />
            <p className="text-xs text-muted-foreground">
              The disease or injury that initiated the lethal sequence (not mechanism)
            </p>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold">Manner of Death</label>
            <select
              className="w-full p-3 border rounded-md bg-background focus:outline-none focus:ring-2 focus:ring-primary"
              value={reportData.mannerOfDeath}
              onChange={(e) => handleChange('mannerOfDeath', e.target.value)}
            >
              <option value="natural">Natural</option>
              <option value="accident">Accident</option>
              <option value="suicide">Suicide</option>
              <option value="homicide">Homicide</option>
              <option value="undetermined">Undetermined</option>
            </select>
          </div>

          <Button onClick={handleSubmit} className="w-full">
            Save Report
          </Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Report Components (NAME Standards)</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-2 text-sm">
            <li className="flex gap-2">
              <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
              <span>Demographics and identification</span>
            </li>
            <li className="flex gap-2">
              <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
              <span>Circumstances of death (scene findings)</span>
            </li>
            <li className="flex gap-2">
              <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
              <span>External examination (systematic head-to-toe)</span>
            </li>
            <li className="flex gap-2">
              <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
              <span>Internal examination (organ-by-organ with weights)</span>
            </li>
            <li className="flex gap-2">
              <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
              <span>Ancillary studies (toxicology, histology, etc.)</span>
            </li>
            <li className="flex gap-2">
              <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
              <span>Cause and manner of death determination</span>
            </li>
            <li className="flex gap-2">
              <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
              <span>Opinion/interpretation section</span>
            </li>
          </ul>
        </CardContent>
      </Card>
    </div>
  )
}
