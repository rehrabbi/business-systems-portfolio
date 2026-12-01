import { Invitation, TopBar } from './Invitation'
import { ReplyCard } from './ReplyCard'

/**
 * The guest's side at 1440 x 900: the invitation beside its reply card. `still` shows the same
 * screen as a picture (for the compare box and slides), out of the tab order.
 */
export function InvitationScreen({ still = false }: { still?: boolean }) {
  return (
    <div className="rv-frame" inert={still}>
      <TopBar />
      <Invitation />
      <ReplyCard />
    </div>
  )
}
