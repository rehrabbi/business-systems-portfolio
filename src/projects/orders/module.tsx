import '@fontsource/young-serif/400.css'
import '@fontsource-variable/manrope'
import './theme.css'
import type { ProjectModule } from '../types'
import { Before } from './Before'
import { ORDERS } from './data'
import { Board, Brand, OrderApp } from './OrderBoard'

function After() {
  return (
    <div className="kc-after" data-brand="orders">
      <Brand />
      <Board orders={ORDERS} />
    </div>
  )
}

const module: ProjectModule = {
  Before: () => (
    <div data-brand="orders" className="kc-before-wrap">
      <Before />
    </div>
  ),
  After,
  Demo: () => (
    <div data-brand="orders">
      <OrderApp />
    </div>
  ),
  slides: [
    {
      id: 'before-after',
      title: 'Before and after',
      render: () => (
        <div className="kc-slide kc-slide-stack" data-brand="orders">
          <div className="kc-slide-band">
            <span className="kc-slide-tag">Before</span>
            <Before />
          </div>
          <div className="kc-slide-band kc-slide-after">
            <span className="kc-slide-tag">After</span>
            <After />
          </div>
        </div>
      ),
    },
    {
      id: 'board',
      title: 'One board for every order',
      render: () => (
        <div className="kc-slide" data-brand="orders">
          <div className="kc-slide-window">
            <OrderApp />
          </div>
        </div>
      ),
    },
  ],
}

export default module
