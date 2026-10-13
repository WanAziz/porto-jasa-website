import { Link } from '@tanstack/react-router'
import {
  Code,
  ArrowUpRight,
} from '@phosphor-icons/react'

export function SiteFooter() {
  const year = new Date().getFullYear()

  // Fungsi untuk menggulir halaman ke paling atas secara halus (smooth)
  const scrollToTop = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault()
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    })
  }

  return (
    <footer className="relative overflow-hidden border-t-[0.5px] border-border bg-surface transition-colors duration-300">
      
      {/* Efek Garis Gradien Dekoratif di Bagian Atas Footer */}
      <div 
        aria-hidden="true" 
        className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-accent to-transparent opacity-60" 
      />

      <div className="mx-auto flex w-full max-w-content flex-col gap-8 px-5 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-10">
        
        {/* Brand / Logo Section */}
        <Link
          to="/"
          className="group inline-flex w-fit items-center gap-3.5"
          aria-label="Kembali ke Home"
        >
          <span className="flex size-11 items-center justify-center rounded-xl border-[0.5px] border-border bg-background-soft text-foreground transition-all duration-300 group-hover:border-accent group-hover:bg-accent-light group-hover:text-accent dark:group-hover:bg-accent/20">
            <Code size={21} weight="regular" />
          </span>

          <div className="flex flex-col">
            <span className="font-jakarta text-sm font-bold tracking-tight text-foreground transition-colors group-hover:text-accent">
              Portfolio
            </span>
            <span className="font-inter text-[11px] font-medium text-muted">
              Digital Experience & Dev
            </span>
          </div>
        </Link>


        {/* Right Info: Copyright & Back to Top */}
        <div className="flex flex-wrap items-center gap-6 font-inter text-xs text-muted">
          <span>© {year} All rights reserved.</span>
        </div>

      </div>
    </footer>
  )
}