import React from 'react'
import { Lesson, Question } from '@/types'
import { VideoPlayer } from './VideoPlayer'
import { QuizSection } from './QuizSection'
import { Sidebar } from './Sidebar'
import { NextLessons } from './NextLessons'
import { Header } from '@/components/common/Header'

interface LessonLayoutProps {
  lessons: Lesson[]
  currentLesson: Lesson
  questions: Question[]
  courseTitle: string
  onSelectLesson: (lessonId: string) => void
  onQuizComplete?: () => void
}

export function LessonLayout({
  lessons,
  currentLesson,
  questions,
  courseTitle,
  onSelectLesson,
  onQuizComplete,
}: LessonLayoutProps) {
  const currentLessonQuestions = questions.filter(
    (q) => q.lessonId === currentLesson.id
  )

  return (
    <div className="flex flex-col min-h-screen bg-slate-50 dark:bg-slate-950">
      <Header courseTitle={courseTitle} />

      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar - Hidden on mobile */}
        <div className="hidden lg:block lg:w-64 overflow-y-auto border-r border-slate-200 dark:border-slate-700">
          <Sidebar
            lessons={lessons}
            currentLessonId={currentLesson.id}
            onSelectLesson={onSelectLesson}
          />
        </div>

        {/* Main content */}
        <div className="flex-1 flex flex-col lg:flex-row overflow-hidden">
          {/* Center column - Video + Quiz */}
          <div className="flex-1 overflow-y-auto">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-8">
              <VideoPlayer youtubeId={currentLesson.youtubeId} title={currentLesson.title} />

              <div className="grid grid-cols-1 gap-8">
                {currentLessonQuestions.length > 0 && (
                  <QuizSection
                    questions={currentLessonQuestions}
                    onComplete={onQuizComplete}
                  />
                )}

                {/* Lesson description */}
                {currentLesson.description && (
                  <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-6">
                    <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100 mb-3">
                      Sobre esta aula
                    </h3>
                    <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                      {currentLesson.description}
                    </p>
                    {currentLesson.pdfUrl && (
                      <div className="mt-4">
                        <a
                          href={currentLesson.pdfUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 hover:bg-primary-200 dark:hover:bg-primary-900/50 transition-colors font-medium text-sm"
                        >
                          <span>📄</span>
                          Material de Aula
                        </a>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right sidebar - Next lessons (desktop only) */}
          <div className="hidden xl:block w-80 overflow-y-auto border-l border-slate-200 dark:border-slate-700 p-6">
            <NextLessons
              lessons={lessons}
              currentLessonId={currentLesson.id}
              onSelectLesson={onSelectLesson}
            />
          </div>
        </div>
      </div>

      {/* Mobile sidebar - Visible on mobile */}
      <div className="lg:hidden border-t border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900">
        <div className="overflow-x-auto">
          <div className="flex gap-2 p-4 min-w-min">
            {lessons.slice(0, 5).map((lesson) => (
              <button
                key={lesson.id}
                onClick={() => onSelectLesson(lesson.id)}
                className={`px-3 py-1 rounded-lg text-xs font-medium whitespace-nowrap transition-colors ${
                  currentLesson.id === lesson.id
                    ? 'bg-primary-600 text-white'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                }`}
              >
                Aula {lesson.order + 1}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
