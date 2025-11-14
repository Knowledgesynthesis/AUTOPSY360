import { ReactNode } from 'react'
import { Link, useLocation } from 'react-router-dom'
import {
  Home,
  MapPin,
  ActivitySquare,
  Syringe,
  FlaskConical,
  FileText,
  ScrollText,
  Briefcase,
  ClipboardCheck,
  BookOpen
} from 'lucide-react'
import { cn } from '@/lib/utils'

interface LayoutProps {
  children: ReactNode
}

const navigation = [
  { name: 'Home', path: '/', icon: Home },
  { name: 'Death Scene', path: '/death-scene', icon: MapPin },
  { name: 'Cause/Mechanism/Manner', path: '/cause-mechanism-manner', icon: ActivitySquare },
  { name: 'Injury Patterns', path: '/injury-patterns', icon: Syringe },
  { name: 'Toxicology', path: '/toxicology', icon: FlaskConical },
  { name: 'Report Builder', path: '/report-builder', icon: FileText },
  { name: 'Death Certificate', path: '/death-certificate', icon: ScrollText },
  { name: 'Cases', path: '/cases', icon: Briefcase },
  { name: 'Assessment', path: '/assessment', icon: ClipboardCheck },
  { name: 'Glossary', path: '/glossary', icon: BookOpen },
]

export function Layout({ children }: LayoutProps) {
  const location = useLocation()

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-14 items-center px-4">
          <Link to="/" className="flex items-center space-x-2">
            <div className="font-bold text-xl">Autopsy<span className="text-primary">360</span></div>
          </Link>
          <div className="flex-1" />
          <div className="flex items-center space-x-2">
            <div className="text-sm text-muted-foreground hidden sm:block">
              Educational Platform
            </div>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar Navigation - Hidden on mobile, shown on desktop */}
        <aside className="hidden md:flex w-64 border-r bg-card">
          <nav className="flex flex-col gap-1 p-4 w-full">
            {navigation.map((item) => {
              const Icon = item.icon
              const isActive = location.pathname === item.path
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={cn(
                    'flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors',
                    isActive
                      ? 'bg-primary text-primary-foreground'
                      : 'text-muted-foreground hover:bg-accent hover:text-accent-foreground'
                  )}
                >
                  <Icon className="h-4 w-4" />
                  {item.name}
                </Link>
              )
            })}
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-4 md:p-6 lg:p-8">
          <div className="mx-auto max-w-7xl">
            {children}
          </div>
        </main>
      </div>

      {/* Mobile Bottom Navigation */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 border-t bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="grid grid-cols-5 gap-1 p-2">
          {navigation.slice(0, 5).map((item) => {
            const Icon = item.icon
            const isActive = location.pathname === item.path
            return (
              <Link
                key={item.path}
                to={item.path}
                className={cn(
                  'flex flex-col items-center gap-1 rounded-lg px-2 py-2 text-xs transition-colors',
                  isActive
                    ? 'text-primary'
                    : 'text-muted-foreground'
                )}
              >
                <Icon className="h-5 w-5" />
                <span className="truncate w-full text-center">{item.name.split('/')[0]}</span>
              </Link>
            )
          })}
        </div>
      </nav>
    </div>
  )
}
