import { useId } from 'react'
import { firstName, type HandedTo, type Stop } from './data'
import { BackIcon, DoorPhoto, Scrawl } from './icons'

/** Phone two: the photo at the door, who took the parcel, and the signature. */
export function ProofOfDelivery({
  stop,
  handed,
  onHand,
  onConfirm,
}: {
  stop: Stop | undefined
  handed: HandedTo
  onHand: (h: HandedTo) => void
  onConfirm: () => void
}) {
  const titleId = useId()
  const options: { id: HandedTo; label: string }[] = [
    { id: 'recipient', label: stop ? firstName(stop.who) : 'Recipient' },
    { id: 'neighbour', label: 'Neighbour' },
    { id: 'safe', label: 'Safe place' },
  ]
  const signed =
    handed === 'neighbour'
      ? 'Signed by the neighbour'
      : handed === 'safe'
        ? 'No signature, photo only'
        : (stop?.who ?? '')
  return (
    <section className="sb-pad" aria-labelledby={titleId}>
      <span className="sb-back">
        <BackIcon />
        <span>{stop ? `Stop ${stop.n}` : 'Run finished'}</span>
      </span>
      <h3 className="sb-title" id={titleId}>
        Proof of delivery
      </h3>
      <p className="sb-sub">
        {stop ? `${stop.addr}, ${stop.extra.toLowerCase()}` : 'No stop open'}
      </p>
      <div className="sb-photo">
        <DoorPhoto />
        <span>Photo at the door</span>
        <em>Retake</em>
      </div>
      <fieldset className="sb-handed">
        <legend>Handed to</legend>
        <div className="sb-seg">
          {options.map((o) => (
            <button
              key={o.id}
              type="button"
              aria-pressed={handed === o.id}
              className={handed === o.id ? 'on' : undefined}
              disabled={!stop}
              onClick={() => onHand(o.id)}
            >
              {o.label}
            </button>
          ))}
        </div>
      </fieldset>
      <p className="sb-lbl">Signature</p>
      <div className="sb-sign">
        {stop && handed !== 'safe' ? <Scrawl /> : null}
        <i />
        <span>{signed}</span>
      </div>
      <button type="button" className="sb-btn go" disabled={!stop} onClick={onConfirm}>
        {stop ? (stop.ret ? 'Confirm collection' : 'Confirm delivery') : 'Run finished'}
      </button>
    </section>
  )
}
