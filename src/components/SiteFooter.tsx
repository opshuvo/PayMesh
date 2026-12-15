import { LogoMark, Wordmark } from '@/components/Logo'
import { GITHUB_URL, SocialLinks, X_URL } from '@/components/SocialLinks'
import { IS_MAINNET } from '@/paymesh/network'
import { Link } from '@/paymesh/router'

const NOTE = 'One contract for every way to move USDC: transfers, payment links, batch and split payments, escrow and schedules. No fees, no admin keys, every payment verifiable onchain.'

const COPYRIGHT_YEAR = new Date().getFullYear()

const linkCls = 'inline-flex min-h-[40px] items-center text-sm text-pm-muted hover:text-pm-text'

const COLUMNS: Array<{ title: string; links: Array<{ label: string; to: string; external?: boolean }> }> = [
  {
    title: 'Product',
    links: [
      { label: 'Launch app', to: '/dashboard' },
      { label: 'Transfers', to: '/transfers' },
      { label: 'Payment links', to: '/links' },
      { label: 'Swap', to: '/swap' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { label: 'Documentation', to: '/docs' },
      { label: 'Developer guide', to: '/docs/developer-guide' },
      { label: 'Security', to: '/docs/security' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { label: 'Terms of Service', to: '/terms' },
      { label: 'Privacy Policy', to: '/privacy' },
    ],
  },
  {
    title: 'Community',
    links: [
      { label: 'GitHub', to: GITHUB_URL, external: true },
      { label: 'X (official)', to: X_URL, external: true },
    ],
  },
]

/** Full footer for the public pages: landing, legal. */
export function SiteFooter() {
  return (
    <footer className="border-t border-pm-line bg-pm-bg">
      <div className="mx-auto max-w-[1120px] px-4 py-12 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_2fr]">
          <div>
            <div className="flex items-center gap-2.5">
              <LogoMark size={28} />
              <Wordmark className="text-lg" />
            </div>
            <p className="mt-4 max-w-sm text-pretty text-sm leading-relaxed text-pm-muted">{NOTE}</p>
            <SocialLinks className="-ml-3 mt-3" />
          </div>
          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-4">
            {COLUMNS.map((c) => (
              <div key={c.title}>
                <div className="text-[11px] font-semibold uppercase tracking-wider text-pm-text">{c.title}</div>
                <ul className="mt-3">
                  {c.links.map((l) => (
                    <li key={l.label}>
                      {l.external ? (
                        <a href={l.to} target="_blank" rel="noopener noreferrer" className={linkCls}>
                          {l.label}
                        </a>
                      ) : (
                        <Link to={l.to} className={linkCls}>
                          {l.label}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>
        <div className="mt-10 flex flex-col gap-2 border-t border-pm-line pt-6 text-xs leading-relaxed text-pm-muted sm:flex-row sm:items-center sm:justify-between">
          <span>&copy; {COPYRIGHT_YEAR} PayMesh. All rights reserved.</span>
          <span className="text-pretty sm:max-w-xl sm:text-right">
            {IS_MAINNET ? 'Live on Arc mainnet: payments move real USDC and cannot be reversed. The contract has had an automated review, not a third-party audit.' : 'Arc Testnet only: nothing here moves real funds.'}
          </span>
        </div>
      </div>
    </footer>
  )
}
