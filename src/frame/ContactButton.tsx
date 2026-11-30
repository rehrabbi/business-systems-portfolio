import { EnvelopeSimple } from '@phosphor-icons/react/dist/csr/EnvelopeSimple'

export const CONTACT_EMAIL = 'bernardojirehrabbi@gmail.com'

export function ContactButton() {
  return (
    <a className="frame-button" href={`mailto:${CONTACT_EMAIL}`} aria-label="Email">
      <EnvelopeSimple size={18} weight="bold" aria-hidden="true" />
      <span>Email</span>
    </a>
  )
}
