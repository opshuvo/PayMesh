import { Github } from 'lucide-react'

export const GITHUB_URL = 'https://github.com/opshuvo/PayMesh'
export const X_URL = 'https://x.com/paymeshxyz'

export function XMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} fill="currentColor">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  )
}

const socialBtn = 'inline-flex h-11 w-11 items-center justify-center rounded-lg text-pm-muted hover:bg-pm-text/5 hover:text-pm-text'

export function SocialLinks({ className = '' }: { className?: string }) {
  return (
    <div className={`flex items-center gap-1 ${className}`}>
      <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" aria-label="PayMesh on GitHub" className={socialBtn}>
        <Github className="h-5 w-5" />
      </a>
      <a href={X_URL} target="_blank" rel="noopener noreferrer" aria-label="PayMesh on X (official)" className={socialBtn}>
        <XMark className="h-[18px] w-[18px]" />
      </a>
    </div>
  )
}
