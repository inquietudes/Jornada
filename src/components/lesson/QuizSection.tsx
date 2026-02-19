import React, { useState } from 'react'
import { Question } from '@/types'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { CheckCircle2, XCircle, ChevronRight } from 'lucide-react'

interface QuizSectionProps {
  questions: Question[]
  onComplete?: () => void
}

export function QuizSection({ questions, onComplete }: QuizSectionProps) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [answers, setAnswers] = useState<number[]>([])
  const [showResult, setShowResult] = useState(false)

  if (questions.length === 0) {
    return (
      <Card>
        <CardContent className="pt-6">
          <p className="text-slate-500 dark:text-slate-400">Nenhuma questão disponível para esta aula.</p>
        </CardContent>
      </Card>
    )
  }

  const currentQuestion = questions[currentIndex]
  const isAnswered = answers[currentIndex] !== undefined
  const isCorrect = isAnswered && answers[currentIndex] === currentQuestion.correctOption

  const handleAnswer = (optionIndex: number) => {
    const newAnswers = [...answers]
    newAnswers[currentIndex] = optionIndex
    setAnswers(newAnswers)
    setShowResult(true)
  }

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(currentIndex + 1)
      setShowResult(false)
    } else {
      onComplete?.()
    }
  }

  const handleSkip = () => {
    handleNext()
  }

  const isLastQuestion = currentIndex === questions.length - 1

  return (
    <Card>
      <CardHeader>
        <CardTitle>Quiz</CardTitle>
        <CardDescription>
          Questão {currentIndex + 1} de {questions.length}
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Progress bar */}
        <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2">
          <div
            className="bg-primary-600 dark:bg-primary-500 h-2 rounded-full transition-all duration-300"
            style={{ width: `${((currentIndex + 1) / questions.length) * 100}%` }}
          />
        </div>

        {/* Question */}
        <div className="space-y-4">
          <p className="text-lg font-medium text-slate-900 dark:text-slate-100">
            {currentQuestion.text}
          </p>

          {/* Options */}
          <div className="space-y-2">
            {currentQuestion.options.map((option, index) => {
              const isSelected = answers[currentIndex] === index
              const isCorrectOption = index === currentQuestion.correctOption
              let variant: 'default' | 'secondary' | 'outline' | 'ghost' = 'outline'

              if (showResult) {
                if (isCorrectOption && isCorrect) {
                  variant = 'secondary'
                } else if (isSelected && !isCorrect) {
                  variant = 'ghost'
                }
              }

              return (
                <button
                  key={index}
                  onClick={() => !isAnswered && handleAnswer(index)}
                  disabled={isAnswered}
                  className={`w-full text-left p-4 rounded-lg border-2 transition-all ${
                    isSelected && showResult
                      ? isCorrect
                        ? 'border-green-500 bg-green-50 dark:bg-green-950/20'
                        : 'border-red-500 bg-red-50 dark:bg-red-950/20'
                      : 'border-slate-200 dark:border-slate-700 hover:border-primary-500 dark:hover:border-primary-400'
                  } ${isAnswered ? 'cursor-not-allowed' : 'cursor-pointer'}`}
                >
                  <div className="flex items-start gap-3">
                    <div className="flex-1">
                      <p className="font-medium text-slate-900 dark:text-slate-100">{option}</p>
                    </div>
                    {showResult && (
                      <>
                        {isCorrectOption && isCorrect && (
                          <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                        )}
                        {isSelected && !isCorrect && (
                          <XCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                        )}
                      </>
                    )}
                  </div>
                </button>
              )
            })}
          </div>
        </div>

        {/* Feedback */}
        {showResult && (
          <div
            className={`p-4 rounded-lg ${
              isCorrect
                ? 'bg-green-50 dark:bg-green-950/20 text-green-900 dark:text-green-100 border border-green-200 dark:border-green-800'
                : 'bg-red-50 dark:bg-red-950/20 text-red-900 dark:text-red-100 border border-red-200 dark:border-red-800'
            }`}
          >
            <p className="font-medium">
              {isCorrect ? '🎉 Parabéns! Resposta correta.' : '❌ Resposta incorreta. Tente novamente.'}
            </p>
          </div>
        )}

        {/* Actions */}
        <div className="flex gap-3 pt-4">
          {!showResult && (
            <Button variant="ghost" onClick={handleSkip} className="flex-1">
              Pular
            </Button>
          )}
          <Button
            onClick={isAnswered ? handleNext : () => {}}
            disabled={!isAnswered}
            className="flex-1 gap-2"
          >
            {isLastQuestion ? 'Finalizar' : 'Próxima'}
            <ChevronRight className="w-4 h-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
