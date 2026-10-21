import FloatingGallery from '#/components/ui/floating-gallery'

export function HeroSection() {
  return (
    <section className="relative isolate flex min-h-[calc(100svh-5rem)] items-center justify-center overflow-hidden bg-background px-5 py-24 text-center sm:px-8 transition-colors duration-300">

      {/* Animated background dengan warna dinamis light/dark */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        <FloatingGallery
          background="var(--color-gallery-background)"
          cardWidth={220}
          cardHeight={280}
          rounded={18}
          speed={60}
          reach={260}
          fade={40}
          interactive={false}
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
          }}
        />
      </div>

      {/* Overlay tipis agar teks tetap terbaca di kedua mode tanpa membuatnya terlalu tebal/gelap */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 bg-background/60 dark:bg-background/70 backdrop-blur-[2px]"
      />

      {/* Hero content */}
      <div className="relative z-20 mx-auto flex w-full max-w-5xl flex-col items-center">
        {/* Main headline */}
        <h1 className="max-w-5xl font-jakarta text-4xl font-semibold leading-[1.08] tracking-[-0.055em] text-foreground sm:text-6xl md:text-7xl lg:text-8xl">
          Crafting digital
          <br className="hidden sm:block" /> experiences that{' '}
          <span className="text-accent">stand out.</span>
        </h1>

        {/* Description */}
        <p className="mt-7 max-w-2xl font-inter text-sm leading-7 text-foreground-secondary sm:text-base sm:leading-8 md:text-lg hidden md:block">
          I design and develop thoughtful digital experiences that
          combine purposeful design, smooth interactions, and
          technology to help brands grow online.
        </p>

      </div>
    </section>
  )
}