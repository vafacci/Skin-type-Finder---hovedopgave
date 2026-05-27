export default function QuizOption({ label, selected = false, onClick }) {
  return (
    <button
      type="button"
      role="option"
      aria-selected={selected}
      className={`quiz-option ${selected ? 'quiz-option--selected' : ''}`.trim()}
      onClick={onClick}
    >
      {label}
    </button>
  )
}
