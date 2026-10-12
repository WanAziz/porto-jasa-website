interface SectionHeadingProps {
  title: string
  description?: string
  centered?: boolean
}

export function SectionHeading({
  title,
  description,
  centered = false,
}: SectionHeadingProps) {
  return (
    <div className={`max-w-2xl ${centered ? 'mx-auto text-center' : ''}`}>
      <h2 className="font-jakarta text-3xl font-semibold leading-tight tracking-[-0.04em] text-foreground sm:text-4xl md:text-5xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-5 max-w-xl font-inter text-sm leading-7 text-muted sm:text-base">
          {description}
        </p>
      ) : null}
    </div>
  )
}
