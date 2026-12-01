/**
 * The mess: the whiteboard by the cage door in room B04. Names and items in marker, half of it
 * wiped with a sleeve, arrows between rows nobody can follow any more, and two question marks next
 * to the water sampler that left the cage with nobody writing it down.
 */
type Ink = 'black' | 'blue' | 'red' | 'green'

interface Stroke {
  id: string
  text: string
  /** Position on the board, in px from its top left. */
  x: number
  y: number
  size?: number
  ink?: Ink
  rot?: number
  /** Crossed out with a line of marker. */
  struck?: boolean
  /** Rubbed half away: only a grey ghost is left. */
  ghost?: boolean
}

const STROKES: Stroke[] = [
  { id: 'title', text: 'KIT OUT, write it down!!', x: 40, y: 22, size: 50, ink: 'blue', rot: -1.5 },
  { id: 'h-what', text: 'WHAT', x: 52, y: 112, size: 36, rot: -1 },
  { id: 'h-who', text: 'WHO', x: 452, y: 108, size: 36 },
  { id: 'h-back', text: 'BACK?', x: 712, y: 106, size: 36, rot: 1 },

  { id: 'r1a', text: 'Rugged laptop x2', x: 48, y: 170, ink: 'blue', rot: -1 },
  { id: 'r1b', text: 'Kwame + Lena', x: 446, y: 168, ink: 'blue' },
  { id: 'r1c', text: 'Wed? end of June', x: 708, y: 172, ink: 'blue', rot: 1.5 },

  { id: 'r2a', text: 'Field tablet', x: 50, y: 224, rot: -0.5 },
  { id: 'r2b', text: 'Isla', x: 452, y: 222 },
  { id: 'r2c', text: 'Mon', x: 716, y: 226, rot: 2 },

  { id: 'r3a', text: 'Tablet (the good one)', x: 46, y: 278, ink: 'green', rot: -1.2 },
  { id: 'r3b', text: 'Tomasz', x: 450, y: 278, ink: 'green' },
  { id: 'r3c', text: 'Fri', x: 714, y: 280, ink: 'green', struck: true },
  { id: 'r3d', text: 'next week', x: 790, y: 290, size: 32, ink: 'green', rot: -4 },

  { id: 'r4a', text: 'Auger', x: 52, y: 334, rot: 0.8 },
  { id: 'r4b', text: 'Mateo', x: 454, y: 332 },
  { id: 'r4c', text: 'back Mon 8th', x: 712, y: 336, rot: 1 },

  { id: 'r5a', text: 'Water sampler', x: 48, y: 400, size: 46, ink: 'red', rot: -2 },
  { id: 'r5b', text: 'Le', x: 452, y: 396, ghost: true },
  { id: 'r5c', text: '??', x: 470, y: 384, size: 72, ink: 'red', rot: 6 },

  { id: 'r6a', text: 'Air pump', x: 50, y: 472, ink: 'blue', rot: -0.6 },
  { id: 'r6b', text: 'Hana', x: 452, y: 470, ink: 'blue' },
  { id: 'r6c', text: 'today!', x: 714, y: 474, ink: 'blue', rot: 2 },

  { id: 'r7a', text: 'GPS', x: 52, y: 526 },
  { id: 'r7b', text: 'Hana', x: 452, y: 524, struck: true },
  { id: 'r7c', text: 'BACK', x: 712, y: 528, rot: -2 },

  { id: 'r8a', text: 'Flow meter', x: 50, y: 580, ghost: true },
  { id: 'r8b', text: 'Noa', x: 452, y: 578, ghost: true },
  { id: 'r8c', text: 'Thu', x: 716, y: 582, ghost: true },

  { id: 'old1', text: 'drone booked Sat', x: 880, y: 492, size: 34, ghost: true, rot: -3 },
  { id: 'old2', text: 'soil kit SK', x: 850, y: 552, size: 34, ghost: true, rot: 2 },
  { id: 'side', text: 'Lena took it to the river?', x: 716, y: 410, size: 32, ink: 'red', rot: -3 },
]

/** Where the marker was rubbed off with a hand or a sleeve. */
const WIPES = [
  { id: 'w1', x: 380, y: 380, w: 300, h: 80, rot: -6 },
  { id: 'w2', x: 20, y: 560, w: 940, h: 74, rot: 1 },
  { id: 'w3', x: 780, y: 380, w: 300, h: 190, rot: 8 },
]

export function Before() {
  return (
    <div className="afl-b">
      <div className="afl-b-door" aria-hidden="true">
        <div className="afl-b-mesh" />
        <span className="afl-b-lock" />
        <span className="afl-b-sign">B04 EQUIPMENT CAGE</span>
      </div>

      <figure className="afl-b-board" aria-label="Whiteboard by the cage door">
        <div className="afl-b-face">
          {WIPES.map((w) => (
            <span
              key={w.id}
              className="afl-b-wipe"
              style={{
                left: w.x,
                top: w.y,
                width: w.w,
                height: w.h,
                transform: `rotate(${w.rot}deg)`,
              }}
            />
          ))}

          <svg className="afl-b-ink" viewBox="0 0 1120 660" aria-hidden="true">
            {/* Column rules drawn freehand. */}
            <path className="k" d="M36 158c140 3 380-4 620 2s310-2 330 4" />
            <path className="k thin" d="M432 108c-2 140 4 300-3 500" />
            <path className="k thin" d="M694 104c3 150-3 320 2 500" />
            {/* Circle round the water sampler and its question marks. */}
            <path
              className="r"
              d="M30 412c40-30 300-36 420-18 70 12 140 22 120 52-26 40-420 46-520 20-50-14-60-36-20-54"
            />
            {/* Arrow from Lena on the top row down to the water sampler. */}
            <path className="r" d="M540 206c80 40 100 120 40 196" />
            <path className="r" d="M566 386l14 18 18-20" />
            {/* Arrow from Hana's struck-out GPS to "BACK". */}
            <path className="b" d="M540 544c60-14 110-12 160 0" />
            <path className="b" d="M684 532l18 12-18 12" />
            {/* Arrow from the tablet row to "next week". */}
            <path className="g" d="M770 300c10 20 4 32-6 44" />
          </svg>

          {STROKES.map((s) => (
            <span
              key={s.id}
              className={`afl-b-m ink-${s.ink ?? 'black'}${s.struck ? ' struck' : ''}${
                s.ghost ? ' ghost' : ''
              }`}
              style={{
                left: s.x,
                top: s.y,
                fontSize: s.size ?? 40,
                transform: `rotate(${s.rot ?? 0}deg)`,
              }}
            >
              {s.text}
            </span>
          ))}

          <div className="afl-b-note">
            <span>Please do NOT wipe this board</span>
            <small>Ravi</small>
          </div>
          <span className="afl-b-magnet" />
        </div>
        <div className="afl-b-tray" aria-hidden="true">
          <span className="afl-b-pen blue" />
          <span className="afl-b-pen red" />
          <span className="afl-b-pen dry" />
          <span className="afl-b-eraser" />
        </div>
      </figure>
    </div>
  )
}
