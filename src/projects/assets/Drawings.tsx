import type { ReactNode } from 'react'
import type { Drawing } from './data'

/*
 * Each item drawn as a plain outline on a 120 x 80 grid. Fill and line colours come from the
 * surrounding slot (custom properties), so the same drawing is a solid item in a full slot and a
 * faint ghost in an empty one.
 */
const B = 'afl-ob'
const S = 'afl-os'
const D = 'afl-od'
const L = 'afl-ol'

const SHAPES: Record<Drawing, ReactNode> = {
  laptop: (
    <>
      <rect className={B} x="24" y="8" width="72" height="50" rx="6" />
      <rect className={S} x="31" y="15" width="58" height="36" rx="2" />
      <path className={B} d="M12 62h96l-7 11H19z" />
      <path className={L} d="M50 67h20" />
      <rect className={D} x="21" y="5" width="11" height="11" rx="3" />
      <rect className={D} x="88" y="5" width="11" height="11" rx="3" />
    </>
  ),
  tablet: (
    <>
      <rect className={D} x="18" y="10" width="84" height="62" rx="10" />
      <rect className={B} x="24" y="16" width="72" height="50" rx="5" />
      <rect className={S} x="30" y="21" width="60" height="40" rx="2" />
    </>
  ),
  case: (
    <>
      <path className={L} d="M46 20v-9h28v9" />
      <rect className={B} x="12" y="20" width="96" height="52" rx="7" />
      <path className={L} d="M12 36h96" />
      <rect className={D} x="26" y="31" width="11" height="11" rx="2" />
      <rect className={D} x="83" y="31" width="11" height="11" rx="2" />
      <rect className={S} x="46" y="48" width="28" height="12" rx="2" />
    </>
  ),
  probe: (
    <>
      <rect className={B} x="12" y="10" width="36" height="60" rx="7" />
      <rect className={S} x="18" y="16" width="24" height="18" rx="2" />
      <circle className={D} cx="23" cy="48" r="3.5" />
      <circle className={D} cx="37" cy="48" r="3.5" />
      <circle className={D} cx="30" cy="59" r="3.5" />
      <path className={L} d="M48 60c22 14 22-34 40-30" />
      <rect className={B} x="88" y="14" width="14" height="56" rx="6" />
      <path className={L} d="M88 58h14M88 50h14" />
    </>
  ),
  meter: (
    <>
      <rect className={B} x="36" y="6" width="48" height="68" rx="9" />
      <rect className={S} x="43" y="13" width="34" height="22" rx="2" />
      <circle className={B} cx="60" cy="54" r="11" />
      <circle className={D} cx="60" cy="54" r="3" />
      <path className={L} d="M84 20h16v18" />
      <circle className={D} cx="100" cy="42" r="5" />
    </>
  ),
  auger: (
    <>
      <rect className={B} x="8" y="12" width="12" height="56" rx="5" />
      <rect className={B} x="20" y="36" width="64" height="8" rx="2" />
      <path className={B} d="M84 30h10l4 10l-4 10h-10z" />
      <path className={L} d="M98 40l8-10l6 10l-6 10z" />
    </>
  ),
  pump: (
    <>
      <rect className={B} x="12" y="24" width="60" height="46" rx="6" />
      <rect className={S} x="20" y="32" width="22" height="14" rx="2" />
      <circle className={D} cx="56" cy="39" r="5" />
      <path className={L} d="M30 24v-8h24v8" />
      <path className={L} d="M72 56c14 0 14-36 30-36" />
      <rect className={B} x="98" y="12" width="12" height="16" rx="3" />
    </>
  ),
  cooler: (
    <>
      <path className={L} d="M30 22c0-14 60-14 60 0" />
      <rect className={B} x="14" y="22" width="92" height="14" rx="4" />
      <rect className={B} x="18" y="36" width="84" height="38" rx="5" />
      <rect className={S} x="46" y="48" width="28" height="12" rx="2" />
    </>
  ),
  gps: (
    <>
      <rect className={B} x="40" y="14" width="40" height="62" rx="9" />
      <rect className={D} x="50" y="2" width="9" height="14" rx="3" />
      <rect className={S} x="47" y="22" width="26" height="24" rx="2" />
      <path className={L} d="M52 58h16M60 52v12" />
    </>
  ),
  camera: (
    <>
      <path className={B} d="M18 26h20l6-10h32l6 10h20v46H18z" />
      <circle className={B} cx="60" cy="47" r="17" />
      <circle className={S} cx="60" cy="47" r="10" />
      <rect className={D} x="86" y="32" width="9" height="6" rx="2" />
    </>
  ),
  drone: (
    <>
      <path className={L} d="M28 22l64 36M92 22l-64 36" />
      <ellipse className={B} cx="26" cy="20" rx="18" ry="5" />
      <ellipse className={B} cx="94" cy="20" rx="18" ry="5" />
      <ellipse className={B} cx="26" cy="60" rx="18" ry="5" />
      <ellipse className={B} cx="94" cy="60" rx="18" ry="5" />
      <rect className={B} x="46" y="30" width="28" height="20" rx="6" />
      <circle className={S} cx="60" cy="40" r="5" />
    </>
  ),
}

export function ItemDrawing({ kind, className }: { kind: Drawing; className: string }) {
  return (
    <svg className={className} viewBox="0 0 120 80" aria-hidden="true">
      {SHAPES[kind]}
    </svg>
  )
}
