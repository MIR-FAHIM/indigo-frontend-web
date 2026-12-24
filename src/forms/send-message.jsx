import { savesMessages } from '../api/messages.js'
import { Button } from '../components/button.jsx'
import { site, whatsappLink } from '../config/site.js'

// The end of every form: the message as we will receive it, and the button that sends it.
export function SendMessage({ text, isOpened, isSaved }) {
  const [phone] = site.phones
  return (
    <div>
      <h3 className="text-xl font-semibold">Your message</h3>
      <p className="mt-3 rounded-sm bg-sky px-5 pt-5 pb-4 text-lg leading-normal wrap-anywhere whitespace-pre-line">
        {text}
      </p>
      <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
        <Button type="submit" look="leaf" icon="chat">
          Send on WhatsApp
        </Button>
        <p className="text-muted">
          or call{' '}
          <a
            href={`tel:${phone.number}`}
            className="inline-block py-1 font-semibold whitespace-nowrap text-indigo underline-offset-4 hover:underline"
          >
            {phone.display}
          </a>
        </p>
      </div>
      {savesMessages && !isOpened && (
        <p className="mt-4 text-muted">
          We also keep a copy, so we can call you back.{' '}
          {/* On a new tab, so that nothing you have typed is lost. */}
          <a
            href="/privacy"
            target="_blank"
            className="inline-block py-1 text-indigo underline underline-offset-4 hover:no-underline"
          >
            What we do with your details<span className="sr-only"> (opens a new tab)</span>
          </a>
        </p>
      )}
      <output className="block">
        {isOpened && (
          <p className="mt-6 border-l-4 border-leaf pl-4 text-lg leading-normal">
            <strong className="block font-semibold">One more step: press send in WhatsApp.</strong>
            Your message is waiting there.{isSaved && ' We have saved a copy with your number too.'} If WhatsApp did not
            open,{' '}
            <a
              href={whatsappLink(text)}
              target="_blank"
              rel="noreferrer"
              className="font-semibold text-indigo underline underline-offset-4"
            >
              open it here
            </a>
            .
          </p>
        )}
      </output>
    </div>
  )
}
