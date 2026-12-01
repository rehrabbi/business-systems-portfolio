import { useEffect, useId, useRef, useState } from 'react'
import { usePrefersReducedMotion } from '../shared/usePrefersReducedMotion'
import {
  dayMonth,
  firstName,
  MEALS,
  type MealId,
  type ReplyState,
  SEED,
  sendLabel,
  summaryParts,
  WEDDING,
} from './data'

/** 0 card out, 1 sliding into the envelope, 2 flap folding shut, 3 sealed and risen. */
type Stage = 0 | 1 | 2 | 3

const STAGE_CLASS = ['', 'rv-posting', 'rv-posting rv-sealed', 'rv-posting rv-sealed rv-sent']

function MealRow({
  person,
  name,
  value,
  onChange,
}: {
  person: string
  name: string
  value: MealId
  onChange: (meal: MealId) => void
}) {
  return (
    <div className="rv-meal" role="radiogroup" aria-label={`${person}'s main course`}>
      <b>{person}</b>
      {MEALS.map((meal) => (
        <label className="rv-opt" key={meal.id}>
          <input
            type="radio"
            name={name}
            value={meal.id}
            checked={value === meal.id}
            onChange={() => onChange(meal.id)}
          />
          <span className="rv-opt-face">
            {meal.label} <small className="rv-opt-dish">{meal.dish}</small>
          </span>
        </label>
      ))}
    </div>
  )
}

function Envelope() {
  return (
    <div className="rv-env" aria-hidden="true">
      <div className="rv-env-part rv-back" />
      <div className="rv-env-part rv-flap">
        <i className="rv-lin" />
        <i className="rv-out" />
      </div>
      <div className="rv-env-part rv-front">
        <svg
          className="rv-front-art"
          aria-hidden="true"
          width="680"
          height="360"
          viewBox="0 0 680 360"
        >
          <path d="M0 0h680v360H0z" fill="#eceef2" />
          <path
            d="M0 0l300 196M680 0L380 196M0 360l300-164h80l300 164"
            fill="none"
            stroke="#c6ccd7"
            strokeWidth="1.2"
          />
          <path d="M0 0h680" stroke="#ffffff" strokeWidth="2" />
        </svg>
        <p className="rv-front-addr">
          <b className="rv-front-name">{WEDDING.shortCouple}</b>
          {WEDDING.returnAddress}
        </p>
      </div>
    </div>
  )
}

/**
 * The reply card and its envelope. Sending slides the card down into the envelope, the flap folds
 * shut, and the sealed envelope rises with a plain summary of what was sent.
 */
export function ReplyCard() {
  const id = useId()
  const reduce = usePrefersReducedMotion()
  const [reply, setReply] = useState<ReplyState>({
    attending: SEED.attending,
    guest: SEED.guest,
    hostMeal: SEED.hostMeal,
    guestMeal: SEED.guestMeal,
    note: SEED.note,
  })
  const [sent, setSent] = useState<ReplyState | null>(null)
  const [stage, setStage] = useState<Stage>(0)
  const timers = useRef<number[]>([])
  const editButton = useRef<HTMLButtonElement>(null)
  const sendButton = useRef<HTMLButtonElement>(null)
  const returning = useRef(false)

  const clearTimers = () => {
    for (const t of timers.current) window.clearTimeout(t)
    timers.current = []
  }

  useEffect(
    () => () => {
      for (const t of timers.current) window.clearTimeout(t)
    },
    [],
  )

  // Focus follows the card: to "Change my reply" once sealed, back to Send once the card is out.
  useEffect(() => {
    if (stage === 3) editButton.current?.focus({ preventScroll: true })
    if (stage === 0 && returning.current) {
      returning.current = false
      sendButton.current?.focus({ preventScroll: true })
    }
  }, [stage])

  const later = (ms: number, fn: () => void) => {
    if (ms <= 0) {
      fn()
      return
    }
    timers.current.push(window.setTimeout(fn, ms))
  }

  const update = (patch: Partial<ReplyState>) => setReply((r) => ({ ...r, ...patch }))

  const send = () => {
    clearTimers()
    setSent(reply)
    if (reduce) {
      setStage(3)
      return
    }
    setStage(1)
    later(700, () => setStage(2))
    later(1180, () => setStage(3))
  }

  const edit = () => {
    clearTimers()
    setSent(null)
    returning.current = true
    if (reduce) {
      setStage(0)
      return
    }
    setStage(1)
    later(640, () => setStage(0))
  }

  const yes = reply.attending
  const guest = reply.guest.trim()
  const summary = sent ? summaryParts(sent) : null
  const shown = sent !== null

  return (
    <div className={`rv-post ${STAGE_CLASS[stage]}`}>
      <form
        className="rv-card"
        aria-label="Reply card"
        inert={shown}
        onSubmit={(e) => {
          e.preventDefault()
          send()
        }}
      >
        <div>
          <h2>Will you be there?</h2>
          <p className="rv-intro">
            {SEED.host}, you are invited with a guest. Tell us who is coming and what they would
            like for dinner.
          </p>
        </div>
        <div className="rv-att" role="radiogroup" aria-label="Attending">
          <label className="rv-choice">
            <input
              type="radio"
              name={`${id}-att`}
              checked={yes}
              onChange={() => update({ attending: true })}
            />
            <span className="rv-choice-face">Yes, I'll be there</span>
          </label>
          <label className="rv-choice">
            <input
              type="radio"
              name={`${id}-att`}
              checked={!yes}
              onChange={() => update({ attending: false })}
            />
            <span className="rv-choice-face">Sorry, I can't come</span>
          </label>
        </div>
        {yes ? (
          <>
            <div className="rv-field">
              <label htmlFor={`${id}-guest`}>
                Your guest <small className="rv-hint">Leave it empty if you are coming alone</small>
              </label>
              <input
                className="rv-in"
                id={`${id}-guest`}
                value={reply.guest}
                autoComplete="off"
                onChange={(e) => update({ guest: e.target.value })}
              />
            </div>
            <div className="rv-field">
              <span className="rv-lab">
                Dinner <small className="rv-hint">Three courses, main course choice</small>
              </span>
              <div className="rv-meals">
                <MealRow
                  person={SEED.host}
                  name={`${id}-m1`}
                  value={reply.hostMeal}
                  onChange={(m) => update({ hostMeal: m })}
                />
                {guest ? (
                  <MealRow
                    person={firstName(guest)}
                    name={`${id}-m2`}
                    value={reply.guestMeal}
                    onChange={(m) => update({ guestMeal: m })}
                  />
                ) : null}
              </div>
            </div>
          </>
        ) : null}
        <div className="rv-field">
          <label htmlFor={`${id}-note`}>
            {yes ? 'Allergies or dietary needs' : `A note for ${WEDDING.shortCouple}`}{' '}
            <small className="rv-hint">
              {yes ? 'The caterer reads this' : `${WEDDING.shortCouple} read this`}
            </small>
          </label>
          <textarea
            className="rv-in"
            id={`${id}-note`}
            value={reply.note}
            onChange={(e) => update({ note: e.target.value })}
          />
        </div>
        <div className="rv-send">
          <button type="submit" className="rv-btn" ref={sendButton}>
            {sendLabel(reply)}
          </button>
          <p className="rv-send-note">
            You can change it until
            <br />
            {dayMonth(WEDDING.replyBy)}.
          </p>
        </div>
      </form>

      <Envelope />
      <div className="rv-seal" aria-hidden="true">
        {WEDDING.monogram}
      </div>
      <div className="rv-done" aria-live="polite" inert={!shown}>
        {summary ? (
          <>
            <h2>Your reply is on its way</h2>
            <p className="rv-summary" data-testid="reply-summary">
              {summary.before}
              {summary.count ? <b>{summary.count}</b> : null}
              {summary.after}
            </p>
            <button type="button" className="rv-btn rv-ghost" ref={editButton} onClick={edit}>
              Change my reply
            </button>
          </>
        ) : null}
      </div>
      <p className="rv-stamp" aria-hidden={!shown}>
        Sent {SEED.sentAt}. You can change it until {dayMonth(WEDDING.replyBy)}.
      </p>
    </div>
  )
}
