export function PageHero({
  eyebrow,
  title,
  subtitle,
  image,
}: {
  eyebrow: string
  title: string
  subtitle?: string
  image: string
}) {
  return (
    <section className="relative flex h-[60svh] min-h-[420px] items-end overflow-hidden bg-foreground text-background">
      <img
        src={image || '/placeholder.svg'}
        alt=""
        className="absolute inset-0 h-full w-full object-cover animate-ken-burns"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-foreground/85 via-foreground/30 to-foreground/45" />
      <div className="relative z-10 mx-auto w-full max-w-[1400px] px-5 pb-16 md:px-10 md:pb-20">
        <p className="animate-slow-fade text-[11px] uppercase tracking-luxury text-background/70">
          {eyebrow}
        </p>
        <h1 className="mt-4 max-w-3xl text-balance font-serif text-4xl font-light leading-[1.05] sm:text-5xl md:text-6xl">
          {title}
        </h1>
        {subtitle ? (
          <p className="mt-5 max-w-xl text-pretty leading-relaxed text-background/80">{subtitle}</p>
        ) : null}
      </div>
    </section>
  )
}
