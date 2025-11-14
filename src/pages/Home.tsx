import { Link } from 'react-router-dom'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import {
  MapPin,
  ActivitySquare,
  Syringe,
  FlaskConical,
  FileText,
  ScrollText,
  Briefcase,
  ClipboardCheck,
  BookOpen,
  CheckCircle2,
  Clock,
  GraduationCap
} from 'lucide-react'
import { useAppStore } from '@/stores/useAppStore'
import modules from '@/data/modules.json'

const iconMap: Record<string, React.ElementType> = {
  MapPin,
  ActivitySquare,
  Syringe,
  FlaskConical,
  FileText,
  ScrollText,
  Briefcase,
  ClipboardCheck,
  BookOpen
}

export function Home() {
  const { userProgress } = useAppStore()

  const difficultyColors: Record<string, "default" | "secondary" | "destructive"> = {
    beginner: 'secondary',
    intermediate: 'default',
    advanced: 'destructive'
  }

  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
          Autopsy<span className="text-primary">360</span>
        </h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          From Death Scene to Final Diagnosis
        </p>
        <p className="text-muted-foreground max-w-3xl mx-auto">
          A comprehensive educational platform for learning forensic pathology,
          autopsy procedures, and medicolegal death investigation. Master the complete
          workflow from scene investigation to final diagnosis.
        </p>
      </div>

      {/* Educational Disclaimer */}
      <Card className="border-primary/20 bg-primary/5">
        <CardContent className="pt-6">
          <div className="flex gap-3">
            <GraduationCap className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
            <div className="space-y-1">
              <p className="text-sm font-medium">Educational Platform</p>
              <p className="text-sm text-muted-foreground">
                All cases and scenarios are synthetic educational examples.
                This platform provides conceptual learning only and does not
                provide legal advice or real forensic guidance. For educational purposes only.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Progress Overview */}
      {userProgress.completedModules.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CheckCircle2 className="h-5 w-5 text-primary" />
              Your Progress
            </CardTitle>
            <CardDescription>
              You've completed {userProgress.completedModules.length} of {modules.length} modules
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="w-full bg-secondary rounded-full h-2">
              <div
                className="bg-primary h-2 rounded-full transition-all"
                style={{
                  width: `${(userProgress.completedModules.length / modules.length) * 100}%`
                }}
              />
            </div>
          </CardContent>
        </Card>
      )}

      {/* Learning Modules Grid */}
      <div>
        <h2 className="text-2xl font-bold mb-4">Learning Modules</h2>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {modules.map((module) => {
            const Icon = iconMap[module.icon]
            const isCompleted = userProgress.completedModules.includes(module.id)

            return (
              <Card key={module.id} className="flex flex-col">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-2">
                      {Icon && <Icon className="h-5 w-5" />}
                      <CardTitle className="text-lg">{module.title}</CardTitle>
                    </div>
                    {isCompleted && (
                      <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0" />
                    )}
                  </div>
                  <CardDescription className="line-clamp-2">
                    {module.description}
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex-1 flex flex-col justify-between gap-4">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Clock className="h-4 w-4" />
                      {module.estimatedTime}
                    </div>
                    <div className="flex gap-2 flex-wrap">
                      <Badge variant={difficultyColors[module.difficulty]}>
                        {module.difficulty}
                      </Badge>
                      {module.prerequisites.length > 0 && (
                        <Badge variant="outline">
                          {module.prerequisites.length} prerequisite(s)
                        </Badge>
                      )}
                    </div>
                  </div>
                  <Link to={module.path}>
                    <Button className="w-full">
                      {isCompleted ? 'Review' : 'Start Module'}
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>

      {/* Quick Access Section */}
      <div>
        <h2 className="text-2xl font-bold mb-4">Quick Access</h2>
        <div className="grid gap-4 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BookOpen className="h-5 w-5" />
                Glossary
              </CardTitle>
              <CardDescription>
                Browse forensic pathology terminology and definitions
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Link to="/glossary">
                <Button variant="outline" className="w-full">
                  Open Glossary
                </Button>
              </Link>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <ClipboardCheck className="h-5 w-5" />
                Assessment
              </CardTitle>
              <CardDescription>
                Test your knowledge with scenario-based questions
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Link to="/assessment">
                <Button variant="outline" className="w-full">
                  Start Assessment
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
