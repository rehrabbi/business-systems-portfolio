import { type ReactNode, useEffect, useRef, useState } from 'react'
import { usePrefersReducedMotion } from '../shared/usePrefersReducedMotion'
import { CLOCK, type HandedTo, RUN } from './data'
import { StatusBar } from './icons'
import { NextStop } from './NextStop'
import { ProofOfDelivery } from './ProofOfDelivery'
import { RestOfRun } from './RestOfRun'

/** How long the finished stop stays on screen while it slides away. */
const LEAVE_MS = 420

function Phone({
  caption,
  lead,
  children,
}: {
  caption: string
  lead: string
  children: ReactNode
}) {
  return (
    <div className="sb-col">
      <div className="sb-phone">
        <StatusBar time={CLOCK} />
        {children}
      </div>
      <p className="sb-cap">
        <b>{lead}</b> {caption}
      </p>
    </div>
  )
}

/**
 * Tomas's run on three phones: the next stop, proof at the door, and the rest of the run. Marking a
 * stop delivered (on the first phone or the second) slides it away, scales the next one in, and
 * takes it off the top of the run list.
 */
export function RiderRun() {
  const reduce = usePrefersReducedMotion()
  const [cur, setCur] = useState(0)
  const [handed, setHanded] = useState<HandedTo>('recipient')
  const [leaving, setLeaving] = useState<{ key: number; index: number } | null>(null)
  const [said, setSaid] = useState('')
  const [moves, setMoves] = useState(0)
  /** Set to the move number when the stop was finished from the card's own button. */
  const [refocus, setRefocus] = useState(0)
  const goRef = useRef<HTMLButtonElement>(null)
  const headRef = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    if (!leaving) return
    const t = window.setTimeout(() => setLeaving(null), LEAVE_MS)
    return () => window.clearTimeout(t)
  }, [leaving])

  // The card is redrawn for each stop; keep keyboard focus on its main button.
  useEffect(() => {
    if (refocus) (goRef.current ?? headRef.current)?.focus()
  }, [refocus])

  const advance = (fromCard: boolean) => {
    const stop = RUN[cur]
    if (!stop) return
    const move = moves + 1
    setMoves(move)
    if (fromCard) setRefocus(move)
    if (!reduce) setLeaving({ key: move, index: cur })
    setCur(cur + 1)
    setHanded('recipient')
    const next = RUN[cur + 1]
    setSaid(
      `Stop ${stop.n} ${stop.ret ? 'collected' : 'delivered'}. ${
        next ? `Next stop ${next.n}, ${next.addr}.` : 'Run finished, back to the hub.'
      }`,
    )
  }

  const stop = RUN[cur]
  return (
    <div className="sb">
      <Phone lead="Next stop." caption="The only thing on screen while riding.">
        <NextStop
          run={RUN}
          cur={cur}
          leaving={leaving}
          animate={moves > 0 && !reduce}
          onDone={() => advance(true)}
          goRef={goRef}
          headRef={headRef}
        />
      </Phone>
      <Phone lead="Proof at the door." caption="Photo, who took it, signature.">
        <ProofOfDelivery
          stop={stop}
          handed={handed}
          onHand={setHanded}
          onConfirm={() => advance(false)}
        />
      </Phone>
      <Phone lead="The rest of the run." caption="In order, with times.">
        <RestOfRun run={RUN} cur={cur} leaving={leaving} />
      </Phone>
      <p className="sb-sr" role="status">
        {said}
      </p>
    </div>
  )
}
