import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { Search, Bookmark, BookmarkCheck } from 'lucide-react'
import glossaryData from '@/data/glossary.json'
import { useAppStore } from '@/stores/useAppStore'
import type { GlossaryTerm } from '@/types'

const terms = glossaryData as GlossaryTerm[]

export function Glossary() {
  const { userProgress, bookmarkTerm, unbookmarkTerm } = useAppStore()
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)
  const [showBookmarked, setShowBookmarked] = useState(false)

  const categories = Array.from(new Set(terms.map(t => t.category)))

  const filteredTerms = terms.filter(term => {
    const matchesSearch = term.term.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         term.definition.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = !selectedCategory || term.category === selectedCategory
    const matchesBookmark = !showBookmarked || userProgress.bookmarkedTerms.includes(term.id)

    return matchesSearch && matchesCategory && matchesBookmark
  })

  const toggleBookmark = (termId: string) => {
    if (userProgress.bookmarkedTerms.includes(termId)) {
      unbookmarkTerm(termId)
    } else {
      bookmarkTerm(termId)
    }
  }

  const categoryColors: Record<string, "default" | "secondary" | "destructive" | "outline"> = {
    anatomy: 'default',
    pathology: 'secondary',
    toxicology: 'destructive',
    legal: 'outline',
    procedure: 'default',
    documentation: 'secondary'
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold mb-2">Glossary</h1>
        <p className="text-muted-foreground">
          Forensic pathology terminology and definitions
        </p>
      </div>

      {/* Search and Filters */}
      <Card>
        <CardContent className="pt-6 space-y-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search terms..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border rounded-md bg-background focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            <Button
              size="sm"
              variant={selectedCategory === null ? 'default' : 'outline'}
              onClick={() => setSelectedCategory(null)}
            >
              All Categories
            </Button>
            {categories.map(category => (
              <Button
                key={category}
                size="sm"
                variant={selectedCategory === category ? 'default' : 'outline'}
                onClick={() => setSelectedCategory(category)}
              >
                {category.charAt(0).toUpperCase() + category.slice(1)}
              </Button>
            ))}
            <Button
              size="sm"
              variant={showBookmarked ? 'default' : 'outline'}
              onClick={() => setShowBookmarked(!showBookmarked)}
            >
              <Bookmark className="h-4 w-4 mr-1" />
              Bookmarked
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Results Count */}
      <div className="text-sm text-muted-foreground">
        Showing {filteredTerms.length} of {terms.length} terms
      </div>

      {/* Terms List */}
      <div className="space-y-4">
        {filteredTerms.map(term => (
          <Card key={term.id}>
            <CardHeader>
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <CardTitle>{term.term}</CardTitle>
                    <Badge variant={categoryColors[term.category]}>
                      {term.category}
                    </Badge>
                  </div>
                </div>
                <Button
                  size="icon"
                  variant="ghost"
                  onClick={() => toggleBookmark(term.id)}
                >
                  {userProgress.bookmarkedTerms.includes(term.id) ? (
                    <BookmarkCheck className="h-5 w-5 text-primary" />
                  ) : (
                    <Bookmark className="h-5 w-5" />
                  )}
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground">{term.definition}</p>

              {term.examples && term.examples.length > 0 && (
                <div>
                  <h4 className="font-semibold text-sm mb-2">Examples:</h4>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    {term.examples.map((example, idx) => (
                      <li key={idx}>• {example}</li>
                    ))}
                  </ul>
                </div>
              )}

              {term.relatedTerms.length > 0 && (
                <div>
                  <h4 className="font-semibold text-sm mb-2">Related Terms:</h4>
                  <div className="flex flex-wrap gap-2">
                    {term.relatedTerms.map(relatedId => {
                      const relatedTerm = terms.find(t => t.id === relatedId)
                      return relatedTerm ? (
                        <Badge key={relatedId} variant="outline">
                          {relatedTerm.term}
                        </Badge>
                      ) : null
                    })}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredTerms.length === 0 && (
        <Card>
          <CardContent className="pt-6 text-center text-muted-foreground">
            No terms found matching your search criteria
          </CardContent>
        </Card>
      )}
    </div>
  )
}
