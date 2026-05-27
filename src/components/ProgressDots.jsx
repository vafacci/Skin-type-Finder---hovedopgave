export default function ProgressDots({
  total = 10,
  current = 1,
  showLabel = true,
  onStepClick,
  maxClickableStep = 1,
}) {
  return (
    <div className="progress-dots-wrapper">
      <div className="progress-dots">
        {Array.from({ length: total }, (_, i) => {
          const step = i + 1
          const isActive = step === current
          const isClickable = Boolean(onStepClick) && step <= maxClickableStep

          const className = [
            'progress-dots__dot',
            isActive && 'progress-dots__dot--active',
            isClickable && 'progress-dots__dot--clickable',
          ]
            .filter(Boolean)
            .join(' ')

          if (isClickable) {
            return (
              <button
                key={i}
                type="button"
                className={className}
                aria-label={`Go to question ${step}`}
                aria-current={isActive ? 'step' : undefined}
                onClick={() => onStepClick(step)}
              />
            )
          }

          return <span key={i} className={className} aria-hidden="true" />
        })}
      </div>
      {showLabel && (
        <p className="progress-dots__label">
          {current} of {total}
        </p>
      )}
    </div>
  )
}
