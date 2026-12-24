import { Button } from '../components/button.jsx'
import { UnsavedGuard } from './unsaved.jsx'

export const SignInAgain = () => (
  <a href="/admin/login" target="_blank" rel="noreferrer" className="ml-1.5 text-indigo underline underline-offset-4">
    Sign in on a new tab, then save again
  </a>
)

// A form with one Save button, which stays in sight while there is something to save.
export function PartForm({ draft, isPublished, onSave, children }) {
  const { isChanged, isSaving, isSaved, isSignedOut, problem } = draft
  return (
    <>
      {/* Its question is a form too, so it cannot be inside this one. */}
      <UnsavedGuard isChanged={isChanged} />
      <form
        onSubmit={(event) => {
          event.preventDefault()
          onSave()
        }}
      >
        <fieldset disabled={isSaving} className="grid min-w-0 gap-8">
          {children}
        </fieldset>
        <div
          className={`mt-8 -mx-5 flex min-h-19 items-center gap-4 border-t border-line bg-white px-5 py-3 sm:mx-0 sm:px-0 ${isChanged || isSaving ? 'sticky bottom-16 z-10 lg:bottom-0' : ''}`}
        >
          <Button type="submit" disabled={isSaving || !isChanged} className="shrink-0">
            Save
          </Button>
          <p aria-live="polite" className={`leading-snug ${problem ? 'font-semibold text-brick' : 'text-muted'}`}>
            {isSaving && 'Saving…'}
            {problem}
            {isSignedOut && <SignInAgain />}
            {isSaved && (isPublished ? 'Saved. The website shows it now.' : 'Saved.')}
          </p>
        </div>
      </form>
    </>
  )
}
