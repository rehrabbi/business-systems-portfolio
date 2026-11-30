import '@fontsource/ibm-plex-sans/400.css'
import '@fontsource/ibm-plex-sans/500.css'
import '@fontsource/ibm-plex-sans/600.css'
import '@fontsource/ibm-plex-mono/400.css'
import '@fontsource/ibm-plex-mono/500.css'
import './theme.css'
import type { ProjectModule } from '../types'
import { Before } from './Before'
import { SEED } from './data'
import { AlertList, Brand, InventoryApp, StockTable } from './InventoryApp'

function After() {
  return (
    <div className="vl-after" data-brand="inventory">
      <div className="vl-after-head">
        <Brand />
      </div>
      <div className="vl-after-body">
        <StockTable batches={SEED} />
        <AlertList batches={SEED} />
      </div>
    </div>
  )
}

function BeforeView() {
  return (
    <div data-brand="inventory" className="vl-before-wrap">
      <Before />
    </div>
  )
}

function Demo() {
  return (
    <div data-brand="inventory">
      <InventoryApp />
    </div>
  )
}

const received = SEED.map((b) => (b.batch === 'AMX-2405' ? { ...b, onHand: 36 } : b))

const module: ProjectModule = {
  Before: BeforeView,
  After,
  Demo,
  slides: [
    {
      id: 'before-after',
      title: 'Before and after',
      render: () => (
        <div className="vl-slide vl-slide-split" data-brand="inventory">
          <div className="vl-slide-half">
            <span className="vl-slide-tag">Before</span>
            <Before />
          </div>
          <div className="vl-slide-half vl-slide-after">
            <span className="vl-slide-tag">After</span>
            <After />
          </div>
        </div>
      ),
    },
    {
      id: 'stock',
      title: 'Stock by batch and expiry',
      render: () => (
        <div className="vl-slide" data-brand="inventory">
          <div className="vl-slide-window">
            <InventoryApp />
          </div>
        </div>
      ),
    },
    {
      id: 'alerts',
      title: 'Alerts before it is too late',
      render: () => (
        <div className="vl-slide vl-slide-focus" data-brand="inventory">
          <div className="vl-slide-card">
            <Brand />
            <AlertList batches={received} />
          </div>
          <div className="vl-slide-card vl-slide-card-wide">
            <StockTable batches={received} />
          </div>
        </div>
      ),
    },
  ],
}

export default module
