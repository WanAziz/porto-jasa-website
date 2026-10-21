const capabilities = [
  'UI / UX Design',
  'Website Design',
  'Frontend Development',
  'Landing Pages',
]

export function ServiceStrip() {
  return (
    <section aria-label="Services overview" className="border-y border-border bg-surface ">
      <div className="mx-auto grid w-full max-w-content grid-cols-2 px-5 sm:px-8 md:grid-cols-4 lg:px-10 ">
        {capabilities.map((item, index) => (
          <div
            key={item}
            className={`group relative overflow-hidden flex min-h-20 items-center justify-center gap-3 px-2 py-5 text-center font-inter text-xs font-medium text-foreground-secondary transition-colors duration-300 sm:text-sm md:border-r md:border-border md:last:border-r-0`}
          >
            {/* Latar belakang slide hover yang bergerak dari kiri ke kanan */}
            <div 
              aria-hidden="true" 
              className="absolute inset-0 -translate-x-full bg-surface-hover dark:bg-background-soft transition-transform duration-300 ease-out group-hover:translate-x-0" 
            />

            {/* Konten item (titik aksen dan teks) diposisikan di atas background slide agar tetap terbaca jelas */}
            <span className="relative z-10 h-1.5 w-1.5 shrink-0 rounded-full bg-accent transition-transform duration-300 group-hover:scale-125" />
            <span className="relative z-10 transition-colors duration-300 group-hover:text-foreground">
              {item}
            </span>
          </div>
        ))}
      </div>
    </section>
  )
}