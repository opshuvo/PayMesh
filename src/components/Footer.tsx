import { Link } from '@/paymesh/router'

const linkCls = 'inline-flex min-h-[44px] items-center font-medium text-pm-muted hover:text-pm-text md:min-h-[32px]'

/** Short note about what PayMesh is, with the legal links. */
export function Footer() {
  return (
    <footer className="mt-8 border-t border-pm-line pb-24 pt-4 text-xs leading-relaxed text-pm-muted md:pb-4">
      <p>PayMesh is one contract for every way to move USDC: transfers, payment links, batch and split payments, escrow and schedules. No fees, no admin keys, every payment verifiable onchain.</p>
      <nav aria-label="Legal" className="mt-1 flex flex-wrap items-center gap-x-5">
        <Link to="/terms" className={linkCls}>
          Terms
        </Link>
        <Link to="/privacy" className={linkCls}>
          Privacy
        </Link>
        <Link to="/docs" className={linkCls}>
          Docs
        </Link>
      </nav>
    </footer>
  )
}
