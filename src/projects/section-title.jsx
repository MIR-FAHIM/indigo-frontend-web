import { SampleTag } from '../components/notes.jsx'

export function SectionTitle({ children, sample, tone = 'light', className = '' }) {
  return (
    <div className={className}>
      <h2 className={`display text-4xl lg:text-5xl ${tone === 'night' ? '' : 'text-indigo'}`}>{children}</h2>
      {sample && (
        <SampleTag tone={tone} className="mt-4">
          {sample === true ? 'Sample' : sample}
        </SampleTag>
      )}
    </div>
  )
}
