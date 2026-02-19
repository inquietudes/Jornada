import { useState } from 'react'
import { Lesson } from '@/types'

export function useLesson(initialLessons: Lesson[], initialLessonId?: string) {
  const [currentLessonId, setCurrentLessonId] = useState<string>(
    initialLessonId || (initialLessons[0]?.id ?? '')
  )

  const currentLesson = initialLessons.find((l) => l.id === currentLessonId)

  return {
    currentLessonId,
    currentLesson,
    selectLesson: (lessonId: string) => setCurrentLessonId(lessonId),
  }
}
