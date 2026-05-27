export default function SectionHeader({ children, className = '' }) {
  return (
    <h2 className={`section-header ${className}`.trim()}>{children}</h2>
  )
}
