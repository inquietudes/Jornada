import React from 'react'
import { Lesson } from '@/types'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { PlayCircle } from 'lucide-react'

interface NextLessonsProps {
  lessons: Lesson[]
  currentLessonId?: string
  onSelectLesson: (lessonId: string) => void
}

export function NextLessons({ lessons, currentLessonId, onSelectLesson }: NextLessonsProps) {
  // Find current lesson index
  const currentIndex = lessons.findIndex((l) => l.id === currentLessonId)
  // Get next 3 lessons
  const nextLessons = lessons.slice(
    Math.max(0, currentIndex + 1),
    Math.min(lessons.length, currentIndex + 4)
  )

  if (nextLessons.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Próximas Aulas</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Você completou todas as aulas deste curso!
          </p>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Próximas Aulas</CardTitle>
        <CardDescription>
          {nextLessons.length} aula{nextLessons.length !== 1 ? 's' : ''} disponível
          {nextLessons.length !== 1 ? 's' : ''}
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
        {nextLessons.map((lesson) => (
          <button
            key={lesson.id}
            onClick={() => onSelectLesson(lesson.id)}
            className="w-full text-left p-3 rounded-lg border border-slate-200 dark:border-slate-700 hover:border-primary-400 dark:hover:border-primary-500 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors group"
          >
            <div className="flex items-start gap-3">
              <PlayCircle className="w-4 h-4 text-primary-600 dark:text-primary-400 flex-shrink-0 mt-0.5 group-hover:scale-110 transition-transform" />
              <div className="flex-1 min-w-0">
                <h4 className="font-medium text-slate-900 dark:text-slate-100 text-sm line-clamp-2">
                  {lesson.title}
                </h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  Aula {lesson.order + 1}
                </p>
              </div>
            </div>
          </button>
        ))}
      </CardContent>
    </Card>
  )
}
