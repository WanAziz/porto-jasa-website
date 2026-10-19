import { Link } from '@tanstack/react-router'
import {
  House,
  Briefcase,
  FolderOpen,
  EnvelopeSimple,
} from '@phosphor-icons/react'
import { ThemeToggle } from './theme-toggle'

// Kelas styling untuk item navigasi dengan efek ekspansi saat hover/focus
const itemClass = [
  'group flex h-11 w-11 shrink-0 items-center justify-start rounded-full',
  'overflow-hidden whitespace-nowrap border-[0.5px] border-border',
  'px-3 text-muted transition-[width,gap,color,border-color,background-color] duration-300 ease-out',
  'hover:w-[112px] hover:gap-2.5 hover:border-accent hover:bg-accent-light hover:text-accent',
  'dark:hover:bg-accent-light/15', // Penyesuaian background hover lembut khusus mode gelap
  'focus-visible:w-[112px] focus-visible:gap-2.5 focus-visible:border-accent focus-visible:text-accent',
  'data-[status=active]:border-accent data-[status=active]:bg-accent-light data-[status=active]:text-accent',
  'dark:data-[status=active]:bg-accent-light/15',
].join(' ')

// Kelas styling untuk teks label yang tersembunyi dan muncul saat di-hover
const labelClass = [
  'max-w-0 overflow-hidden font-inter text-xs font-medium',
  'opacity-0 transition-[max-width,opacity] duration-300 ease-out',
  'group-hover:max-w-[70px] group-hover:opacity-100',
  'group-focus-visible:max-w-[70px] group-focus-visible:opacity-100',
].join(' ')

export function SiteNavbar() {
  return (
    <header className="pointer-events-none fixed inset-x-0 top-4 z-50 flex justify-center px-4 sm:top-6">
      <nav
        aria-label="Navigasi utama"
        className="pointer-events-auto flex items-center gap-1.5 rounded-full border-[0.5px] border-border bg-surface/80 p-1.5 shadow-panel transition-colors duration-300"
      >
        {/* Home Link */}
        <Link
          to="/"
          activeOptions={{ exact: true }}
          aria-label="Home"
          title="Home"
          className={itemClass}
        >
          <House size={20} weight="regular" className="shrink-0" />
          <span className={labelClass}>Home</span>
        </Link>

        {/* Services Link (Mengarah ke section ID di halaman utama) */}
        <Link
          to="/services"
          hash="services"
          aria-label="Services"
          title="Services"
          className={itemClass}
        >
          <Briefcase size={20} weight="regular" className="shrink-0" />
          <span className={labelClass}>Services</span>
        </Link>

        {/* Projects Link */}
        <Link
          to="/projects"
          aria-label="Projects"
          title="Projects"
          className={itemClass}
        >
          <FolderOpen size={20} weight="regular" className="shrink-0" />
          <span className={labelClass}>Projects</span>
        </Link>

        {/* Contact Link */}
        <Link
          to="/contact"
          hash="contact"
          aria-label="Contact"
          title="Contact"
          className={itemClass}
        >
          <EnvelopeSimple size={20} weight="regular" className="shrink-0" />
          <span className={labelClass}>Contact</span>
        </Link>

        {/* Divider / Pemisah */}
        <span
          aria-hidden="true"
          className="mx-1 h-5 w-px shrink-0 bg-border"
        />

        {/* Theme Toggle (Tetap berbentuk lingkaran statis dan tidak ikut melebar) */}
        <ThemeToggle />
      </nav>
    </header>
  )
}