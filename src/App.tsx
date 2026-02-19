import React from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate, useParams } from 'react-router-dom'
import { mockCourses, mockLessons, mockQuestions } from '@/lib/mockData'
import { useLesson } from '@/hooks/useLesson'
import { LessonLayout } from '@/components/lesson/LessonLayout'

function LessonPage() {
  const { courseId, lessonId } = useParams<{
    courseId: string
    lessonId?: string
  }>()

  const course = mockCourses.find((c) => c.id === courseId)
  const courseLessons = mockLessons.filter((l) => l.courseId === courseId)
  const { currentLesson, currentLessonId, selectLesson } = useLesson(
    courseLessons,
    lessonId
  )

  if (!course || !currentLesson) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-slate-50 dark:bg-slate-950">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100 mb-2">
            Aula não encontrada
          </h1>
          <p className="text-slate-600 dark:text-slate-400">
            Verifique o ID da aula e tente novamente.
          </p>
        </div>
      </div>
    )
  }

  return (
    <LessonLayout
      lessons={courseLessons}
      currentLesson={currentLesson}
      questions={mockQuestions}
      courseTitle={course.title}
      onSelectLesson={selectLesson}
      onQuizComplete={() => {
        console.log('Quiz completed!')
      }}
    />
  )
}

function CoursesPage() {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-4xl font-bold text-slate-900 dark:text-slate-100 mb-12">
          Cursos Disponíveis
        </h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {mockCourses.map((course) => {
            const courseLesson = mockLessons.find((l) => l.courseId === course.id)
            return (
              <a
                key={course.id}
                href={`/course/${course.id}/lesson/${courseLesson?.id}`}
                className="group rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 overflow-hidden hover:shadow-medium transition-shadow"
              >
                <div className="aspect-video bg-slate-200 dark:bg-slate-800 flex items-center justify-center">
                  <div className="text-4xl">📚</div>
                </div>
                <div className="p-6">
                  <h2 className="font-semibold text-slate-900 dark:text-slate-100 line-clamp-2 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                    {course.title}
                  </h2>
                  <p className="text-sm text-slate-600 dark:text-slate-400 mt-2 line-clamp-2">
                    {course.description}
                  </p>
                  <div className="mt-4">
                    <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      {mockLessons.filter((l) => l.courseId === course.id).length} aula
                      {mockLessons.filter((l) => l.courseId === course.id).length !== 1
                        ? 's'
                        : ''}
                    </span>
                  </div>
                </div>
              </a>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<CoursesPage />} />
        <Route path="/course/:courseId/lesson/:lessonId" element={<LessonPage />} />
        <Route path="/course/:courseId" element={<Navigate to="/" replace />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  )
}

export default App
