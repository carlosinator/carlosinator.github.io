import Head from 'next/head'
import Link from 'next/link'
import { useRouter } from 'next/router'
import type { ReactNode } from 'react'

const pages = { home: '/' }

export function ExternalLink({ href, children }: { href: string; children: ReactNode }) {
  return <a href={href} target="_blank" rel="noopener noreferrer">{children}</a>
}

export default function Layout({ title, centered = false, children }: { title: string; centered?: boolean; children: ReactNode }) {
  const { pathname } = useRouter()
  return (
    <div className="flex min-h-svh flex-col">
      <Head>
        <title>{title}</title>
        <meta name="description" content="carlosinator" />
      </Head>
      <nav aria-label="Pages" className="flex justify-end gap-6 p-6 sm:px-10 sm:py-8">
        {Object.entries(pages).map(([label, href]) => (
          <Link key={href} href={href} className="aria-[current=page]:only:invisible" aria-current={pathname === href ? 'page' : undefined}>{label}</Link>
        ))}
      </nav>
      {/* Centered pages get bottom padding equal to the menu's height, so they sit mid-window. */}
      <main className={`w-full max-w-[700px] px-6 sm:px-10 ${centered ? 'm-auto pb-[72px] sm:pb-[88px]' : 'mx-auto pb-24 pt-8 sm:pt-16'}`}>
        {children}
      </main>
    </div>
  )
}
