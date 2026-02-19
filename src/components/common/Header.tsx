import React from 'react'
import { ThemeToggle } from './ThemeToggle'
import { BookOpen } from 'lucide-react'

interface HeaderProps {
  courseTitle?: string
}

export function Header({ courseTitle }: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 w-full bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-700">
      <div className="flex items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-primary-600 dark:bg-primary-500">
            <BookOpen className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="font-semibold text-slate-900 dark:text-slate-100">Jornada</h1>
            {courseTitle && (
              <p className="text-xs text-slate-500 dark:text-slate-400 truncate max-w-xs">
                {courseTitle}
              </p>
            )}
          </div>
        </div>
        <ThemeToggle />
      </div>
    </header>
  )
}
