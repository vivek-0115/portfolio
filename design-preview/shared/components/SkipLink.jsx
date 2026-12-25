export function SkipLink({ href = '#main-content' }) {
  return (
    <a href={href} className="dp-skip-link">
      Skip to main content
    </a>
  )
}
