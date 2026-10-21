import { type ReactNode } from 'react'
import {
  HeadContent,
  Scripts,
  createRootRoute,
  useRouterState,
} from '@tanstack/react-router'

import appCss from '../styles.css?url'
import { SiteNavbar } from '../components/layout/site-navbar'
import { SiteFooter } from '../components/layout/site-footer'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      {
        name: 'viewport',
        content: 'width=device-width, initial-scale=1',
      },
      {
        title: 'XXX — Website Design & Development',
      },
      {
        name: 'description',
        content:
          'Layanan UI/UX design, website development, dan landing page untuk kebutuhan bisnis.',
      },
      {
        name: 'theme-color',
        content: '#f8fafc',
      },
    ],
    links: [{ rel: 'stylesheet', href: appCss }],
  }),
  shellComponent: RootDocument,
})

function RootDocument({ children }: { children: ReactNode }) {
  return (
    <html lang="id">
      <head>
        <HeadContent />

        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                const saved = localStorage.getItem('theme');
                const preferredDark = window.matchMedia(
                  '(prefers-color-scheme: dark)'
                ).matches;

                const theme =
                  saved === 'light' || saved === 'dark'
                    ? saved
                    : preferredDark
                      ? 'dark'
                      : 'light';

                document.documentElement.classList.toggle(
                  'dark',
                  theme === 'dark'
                );

                document.documentElement.style.colorScheme = theme;
              } catch {}
            `,
          }}
        />
      </head>

      <body className="min-h-screen bg-background font-sans text-foreground antialiased transition-colors duration-300">
        <div id="top" className="flex min-h-screen flex-col">
          <RootLayout>{children}</RootLayout>
        </div>

        <Scripts />
      </body>
    </html>
  )
}

function RootLayout({ children }: { children: ReactNode }) {
  const pathname = useRouterState({
    select: (state) => state.location.pathname,
  })

  const isJokiPage = pathname === '/joki'

  if (isJokiPage) {
    return <main className="min-w-0 flex-1">{children}</main>
  }

  return (
    <>
      <SiteNavbar />
      <main className="min-w-0 flex-1">{children}</main>
      <SiteFooter />
    </>
  )
}