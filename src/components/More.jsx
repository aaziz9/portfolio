import { ScrollTrigger } from '../lib/motion'

export default function More({ open, onToggle, controls, more, less = 'Show less', className = '' }) {
  return (
    <button
      type="button"
      aria-expanded={open}
      aria-controls={controls}
      onClick={() => {
        onToggle()
        requestAnimationFrame(() => ScrollTrigger.refresh())
      }}
      className={`group mt-4 inline-flex items-center gap-2 py-1.5 text-sm font-semibold text-red-ink ${className}`}
    >
      <svg viewBox="0 0 12 12" width="12" height="12" aria-hidden className="transition-transform duration-300 ease-out" style={{ transform: open ? 'rotate(45deg)' : 'none' }}>
        <path d="M6 1v10M1 6h10" stroke="currentColor" strokeWidth="1.8" />
      </svg>
      <span className="underline decoration-red/40 underline-offset-4 group-hover:decoration-red">{open ? less : more}</span>
    </button>
  )
}
