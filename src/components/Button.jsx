export default function Button({
  children,
  onClick,
  variant = 'primary', // primary | secondary | outline
  type = 'button',
  className = '',
  disabled = false,
}) {
  return (
    <button
      type={type}
      className={`btn btn--${variant} ${disabled ? 'btn--disabled' : ''} ${className}`.trim()}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  )
}
