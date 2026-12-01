import { useReducer, useRef } from 'react'
import { usePrefersReducedMotion } from '../shared/usePrefersReducedMotion'
import { Conversation } from './Conversation'
import { initialState, reducer } from './inbox'
import { OrderSlip } from './OrderSlip'
import { Stream } from './Stream'
import { TopBar } from './TopBar'

const SCREEN_W = 1440

/**
 * "Make order" lifts a copy of the message out of the stream and drops it onto the slip's source
 * box. The copy lives in its own layer that React never renders into.
 */
function fly(root: HTMLElement, layer: HTMLElement, id: string) {
  const src = root.querySelector<HTMLElement>(`.ka-msg[data-id="${id}"]`)
  const dst = root.querySelector<HTMLElement>('.ka-src')
  if (!src || !dst || typeof src.animate !== 'function') return
  const f = root.getBoundingClientRect()
  const k = f.width / SCREEN_W || 1
  const a = src.getBoundingClientRect()
  const b = dst.getBoundingClientRect()
  const c = src.cloneNode(true) as HTMLElement
  c.classList.add('ka-fly')
  c.classList.remove('on')
  c.removeAttribute('aria-current')
  c.setAttribute('aria-hidden', 'true')
  c.tabIndex = -1
  Object.assign(c.style, {
    left: `${(a.left - f.left) / k}px`,
    top: `${(a.top - f.top) / k}px`,
    width: `${a.width / k}px`,
  })
  layer.append(c)
  const dx = (b.left - a.left) / k + (b.width - a.width) / k / 2
  const dy = (b.top - a.top) / k
  const anim = c.animate(
    [
      { transform: 'translate(0,0) scale(1)', opacity: 1 },
      { transform: 'translate(0,-18px) scale(1.04)', opacity: 1, offset: 0.18 },
      { transform: `translate(${dx}px, ${dy - 10}px) scale(0.86)`, opacity: 1, offset: 0.82 },
      { transform: `translate(${dx}px, ${dy}px) scale(0.84)`, opacity: 0 },
    ],
    { duration: 900, easing: 'cubic-bezier(0.65, 0, 0.35, 1)' },
  )
  anim.onfinish = () => c.remove()
}

/** The whole one-inbox screen, 1440 x 900, with its own state that starts fresh on every mount. */
export function InboxApp() {
  const [state, dispatch] = useReducer(reducer, undefined, initialState)
  const reduce = usePrefersReducedMotion()
  const root = useRef<HTMLDivElement>(null)
  const layer = useRef<HTMLDivElement>(null)

  const make = () => {
    if (!reduce && root.current && layer.current) fly(root.current, layer.current, state.sel)
    dispatch({ type: 'make' })
  }

  return (
    <div className="ka" ref={root}>
      <TopBar state={state} />
      <div className="ka-body">
        <Stream state={state} onOpen={(id) => dispatch({ type: 'select', id })} />
        <Conversation state={state} onReply={() => dispatch({ type: 'reply' })} />
        <div className="ka-side">
          <OrderSlip
            state={state}
            onQty={(delta) => dispatch({ type: 'qty', delta })}
            onMake={make}
            onNext={() => dispatch({ type: 'next' })}
          />
        </div>
      </div>
      <div className="ka-flylayer" ref={layer} />
    </div>
  )
}
