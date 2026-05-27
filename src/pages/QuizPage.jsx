import { useState } from 'react'
import PageContainer from '../components/PageContainer'
import Button from '../components/Button'
import QuizOption from '../components/QuizOption'
import ProgressDots from '../components/ProgressDots'
import { QUIZ_QUESTIONS } from '../data/quizQuestions'
import './QuizPage.css'

export default function QuizPage({ onNext }) {
  const [questionIndex, setQuestionIndex] = useState(0)
  const [answers, setAnswers] = useState(() =>
    Array(QUIZ_QUESTIONS.length).fill(null),
  )
  const [furthestIndex, setFurthestIndex] = useState(0)

  const current = QUIZ_QUESTIONS[questionIndex]
  const stepNumber = questionIndex + 1
  const isLastQuestion = questionIndex >= QUIZ_QUESTIONS.length - 1
  const selectedOption = answers[questionIndex]

  const selectOption = (index) => {
    setAnswers((prev) => {
      const next = [...prev]
      next[questionIndex] = index
      return next
    })
  }

  const goToQuestion = (index) => {
    if (index < 0 || index > furthestIndex) return
    setQuestionIndex(index)
  }

  const handleStepClick = (step) => {
    goToQuestion(step - 1)
  }

  const handleContinue = () => {
    if (selectedOption === null) return

    if (isLastQuestion) {
      onNext()
      return
    }

    const nextIndex = questionIndex + 1
    setFurthestIndex((prev) => Math.max(prev, nextIndex))
    setQuestionIndex(nextIndex)
  }

  return (
    <PageContainer className="quiz-page">
      <header className="quiz-page__header">
        <h1 className="quiz-page__question">{current.question}</h1>
        <p className="quiz-page__subtitle">{current.subtitle}</p>
      </header>

      <div
        className="quiz-page__options"
        role="listbox"
        aria-label={current.question}
      >
        {current.options.map((option, index) => (
          <QuizOption
            key={option}
            label={option}
            selected={selectedOption === index}
            onClick={() => selectOption(index)}
          />
        ))}
      </div>

      <div className="quiz-page__footer">
        <ProgressDots
          total={QUIZ_QUESTIONS.length}
          current={stepNumber}
          maxClickableStep={furthestIndex + 1}
          onStepClick={handleStepClick}
        />
        <Button
          variant="outline"
          className="quiz-page__continue"
          disabled={selectedOption === null}
          onClick={handleContinue}
        >
          Continue
        </Button>
      </div>
    </PageContainer>
  )
}
