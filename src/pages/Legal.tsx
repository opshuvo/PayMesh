import { useEffect } from 'react'
import { LogoMark, Wordmark } from '@/components/Logo'
import { SiteFooter } from '@/components/SiteFooter'
import { GITHUB_URL, SocialLinks, X_URL } from '@/components/SocialLinks'
import { ThemeToggle } from '@/components/ThemeToggle'
import { Link, usePath } from '@/paymesh/router'

const UPDATED = 'December 15, 2026'

interface Section {
  title: string
  body: string[]
}

interface LegalDoc {
  title: string
  intro: string
  sections: Section[]
}

const TERMS: LegalDoc = {
  title: 'Terms of Service',
  intro: 'These terms govern your use of the PayMesh website and app. By connecting a wallet or using PayMesh you agree to them. If you do not agree, do not use PayMesh.',
  sections: [
    {
      title: 'What PayMesh is',
      body: [
        'PayMesh is a web interface to a smart contract on the Arc network. It lets you send USDC, create payment links, pay many wallets at once, split payments, schedule payments and hold funds in escrow. It also links to third-party tools for swaps, cross-chain transfers and unified balances.',
        'PayMesh is software, not a bank, payment processor, broker, exchange or money transmitter. We do not hold your funds or your keys.',
      ],
    },
    {
      title: 'Your wallet and your keys',
      body: [
        'You connect your own wallet and sign every transaction yourself. You are solely responsible for your wallet, keys, seed phrase and devices. We cannot recover them, reverse a transaction or restore lost funds.',
      ],
    },
    {
      title: 'Transactions are final',
      body: [
        'Blockchain transactions cannot be undone. Check the recipient, amount, token and network before you sign. Funds sent to a wrong or unreachable address cannot be recovered by PayMesh.',
        'On mainnet, payments move real USDC. Start with a small amount.',
      ],
    },
    {
      title: 'Smart contract risk',
      body: [
        'The PayMesh contract is public, takes no fee and has no owner, admin or upgrade keys. That also means nobody can pause it or fix a mistake in it. The contract has had an automated review but no independent third-party audit. Smart contracts can contain bugs that lead to a loss of funds. You use it at your own risk.',
        'Escrow holds funds in the contract until they are released or refunded under its rules. Scheduled payments pull from the allowance you approve, so only approve what you are comfortable with.',
      ],
    },
    {
      title: 'Third-party services',
      body: [
        'Swaps, cross-chain transfers and Gateway balances are provided by Circle and other third parties, and your wallet, the Arc network and the block explorer are run by others. Their availability, pricing, fees and terms are outside our control. Quotes are estimates and can change before you confirm.',
      ],
    },
    {
      title: 'Your responsibilities',
      body: [
        'You must be old enough and legally able to use PayMesh where you live, and you must follow the laws that apply to you, including sanctions, tax and financial rules. You must not use PayMesh for anything unlawful, to evade sanctions, to launder money or to harm others.',
        'You are responsible for any taxes that arise from your use of PayMesh.',
      ],
    },
    {
      title: 'No advice, no warranty',
      body: [
        'Nothing in PayMesh is financial, legal or tax advice. PayMesh is provided "as is" and "as available", without warranties of any kind, including accuracy, availability, security or fitness for a purpose. The interface may show data that is delayed, incomplete or wrong, so verify important details onchain.',
      ],
    },
    {
      title: 'Limit of liability',
      body: [
        'To the fullest extent the law allows, the PayMesh contributors are not liable for any loss of funds, profits, data or other damages, direct or indirect, arising from your use of PayMesh, including losses from contract bugs, wallet compromise, network failures, third-party services, user error or market movements.',
      ],
    },
    {
      title: 'Open source',
      body: [`The PayMesh source code is published at ${GITHUB_URL}. Its own license applies to the code. These terms apply to your use of the website and app.`],
    },
    {
      title: 'Changes and contact',
      body: [
        'We may update these terms. The date above shows the latest version, and continued use after a change means you accept it.',
        `Questions can be sent to the official PayMesh account on X: ${X_URL}.`,
      ],
    },
  ],
}

const PRIVACY: LegalDoc = {
  title: 'Privacy Policy',
  intro: 'PayMesh has no accounts and no sign-up. This page explains what information is involved when you use the PayMesh website and app.',
  sections: [
    {
      title: 'What we do not collect',
      body: [
        'We do not ask for your name, email or phone number. We never see your private keys or seed phrase. The app does not use advertising trackers or third-party analytics.',
      ],
    },
    {
      title: 'Information that is public by design',
      body: [
        'Blockchain transactions are public and permanent. When you pay through PayMesh, your wallet address, the recipient, the amount, the category and any note you add are recorded onchain and visible to everyone. Do not put personal or sensitive information in a memo. It cannot be deleted.',
      ],
    },
    {
      title: 'Stored on your device',
      body: [
        'To work without an account, the app keeps some data in your browser: your theme choice, saved recipients and their names, a local list of your recent transactions, balance history samples and cached balances. This data stays on your device. You can clear it from Settings or by clearing your browser data.',
      ],
    },
    {
      title: 'Services your browser connects to',
      body: [
        'When you use the app, your browser or wallet talks to other services, and they may see your IP address, wallet address and requests under their own policies:',
        'The Arc network nodes and block explorer, used to read balances and history. Your wallet and its provider. Circle services, used for swap quotes, cross-chain routes and Gateway balances. The hosting provider that serves the website, which keeps standard server logs.',
      ],
    },
    {
      title: 'How information is used',
      body: [
        'Information is used only to show your balances and history, build and submit the transactions you sign, and keep the app working. We do not sell your information.',
      ],
    },
    {
      title: 'Your choices',
      body: [
        'You can disconnect your wallet at any time, clear local data from Settings, and use a fresh wallet address if you want to keep activity separate. Onchain records cannot be removed.',
      ],
    },
    {
      title: 'Children',
      body: ['PayMesh is not intended for children and should not be used by anyone under the age required to use financial services where they live.'],
    },
    {
      title: 'Changes and contact',
      body: ['We may update this policy. The date above shows the latest version.', `Questions can be sent to the official PayMesh account on X: ${X_URL}.`],
    },
  ],
}

export default function Legal() {
  const path = usePath()
  const doc = path === '/privacy' ? PRIVACY : TERMS
  const other = path === '/privacy' ? { to: '/terms', label: 'Terms of Service' } : { to: '/privacy', label: 'Privacy Policy' }

  useEffect(() => {
    document.title = `${doc.title} | PayMesh`
    window.scrollTo({ top: 0 })
  }, [doc.title])

  return (
    <div className="min-h-dvh bg-pm-bg text-pm-text">
      <header className="sticky top-0 z-30 border-b border-pm-line bg-pm-bg">
        <div className="mx-auto flex h-16 max-w-[1120px] items-center gap-6 px-4 sm:px-6">
          <Link to="/" className="flex min-h-[44px] items-center gap-2.5" aria-label="PayMesh home">
            <LogoMark size={32} />
            <Wordmark className="text-xl" />
          </Link>
          <div className="ml-auto flex items-center gap-2">
            <SocialLinks className="hidden sm:flex" />
            <ThemeToggle />
            <Link to="/dashboard" className="btn-primary inline-flex min-h-[44px] items-center justify-center rounded-lg px-4 text-sm font-semibold">
              Launch app
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-[760px] px-4 py-12 sm:px-6 sm:py-16">
        <h1 className="text-4xl font-semibold tracking-tight text-balance">{doc.title}</h1>
        <p className="mt-2 text-sm text-pm-muted">Last updated {UPDATED}</p>
        <p className="mt-6 max-w-[65ch] text-pretty leading-relaxed text-pm-muted">{doc.intro}</p>

        <div className="mt-10 space-y-8">
          {doc.sections.map((s, i) => (
            <section key={s.title}>
              <h2 className="text-lg font-semibold">
                {i + 1}. {s.title}
              </h2>
              {s.body.map((p) => (
                <p key={p} className="mt-2 max-w-[65ch] text-pretty text-sm leading-relaxed text-pm-muted">
                  {p}
                </p>
              ))}
            </section>
          ))}
        </div>

        <p className="mt-12 border-t border-pm-line pt-6 text-sm text-pm-muted">
          Also read the{' '}
          <Link to={other.to} className="font-semibold text-pm-violet hover:underline">
            {other.label}
          </Link>
          .
        </p>
      </main>

      <SiteFooter />
    </div>
  )
}
