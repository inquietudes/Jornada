import React from 'react'
import { Lesson } from '@/types'
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from '@/components/ui/accordion'
import { cn } from '@/lib/cn'

interface SidebarProps {
  lessons: Lesson[]
  currentLessonId?: string
  onSelectLesson: (lessonId: string) => void
}

export function Sidebar({ lessons, currentLessonId, onSelectLesson }: SidebarProps) {
  // Group lessons by a reasonable chunk size for accordion organization
  // In a real app, you might group by module/chapter
  const groupedLessons = lessons.reduce(
    (groups, lesson) => {
      const groupIndex = Math.floor(lesson.order / 5)
      if (!groups[groupIndex]) {
        groups[groupIndex] = []
      }
      groups[groupIndex].push(lesson)
      return groups
    },
    {} as Record<number, Lesson[]>
  )

  return (
    <aside className="w-full lg:w-64 bg-white dark:bg-slate-900 border-b lg:border-b-0 lg:border-r border-slate-200 dark:border-slate-700">
      <div className="p-4 lg:h-screen lg:overflow-y-auto">
        <h2 className="text-sm font-semibold text-slate-600 dark:text-slate-400 uppercase tracking-wide mb-4">
          Aulas
        </h2>

        <Accordion type="single" collapsible defaultValue="group-0">
          {Object.entries(groupedLessons).map(([groupIndex, groupLessons]) => {
            const groupNum = parseInt(groupIndex)
            const groupTitle = `Aulas ${groupNum * 5 + 1}-${Math.min((groupNum + 1) * 5, lessons.length)}`

            return (
              <AccordionItem key={groupIndex} value={`group-${groupIndex}`}>
                <AccordionTrigger className="text-left">
                  <span className="font-medium text-slate-900 dark:text-slate-100">
                    {groupTitle}
                  </span>
                </AccordionTrigger>
                <AccordionContent>
                  <nav className="space-y-1">
                    {groupLessons.map((lesson) => (
                      <button
                        key={lesson.id}
                        onClick={() => onSelectLesson(lesson.id)}
                        className={cn(
                          'block w-full text-left px-3 py-2 rounded-lg text-sm transition-colors duration-200',
                          currentLessonId === lesson.id
                            ? 'bg-primary-100 dark:bg-primary-900/30 text-primary-900 dark:text-primary-100 font-medium'
                            : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                        )}
                      >
                        <span className="block truncate">{lesson.title}</span>
                      </button>
                    ))}
                  </nav>
                </AccordionContent>
              </AccordionItem>
            )
          })}
        </Accordion>
      </div>
    </aside>
  )
}
