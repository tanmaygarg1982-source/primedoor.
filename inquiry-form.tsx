@import 'tailwindcss';
@import 'tw-animate-css';

@custom-variant dark (&:is(.dark *));

:root {
  /* Warm ivory background, matte black text */
  --background: oklch(0.973 0.006 83);
  --foreground: oklch(0.205 0.008 60);
  --card: oklch(0.995 0.003 90);
  --card-foreground: oklch(0.205 0.008 60);
  --popover: oklch(0.995 0.003 90);
  --popover-foreground: oklch(0.205 0.008 60);
  /* Matte black primary */
  --primary: oklch(0.205 0.006 60);
  --primary-foreground: oklch(0.98 0.005 85);
  /* Warm beige secondary */
  --secondary: oklch(0.93 0.012 80);
  --secondary-foreground: oklch(0.25 0.008 60);
  --muted: oklch(0.94 0.01 82);
  --muted-foreground: oklch(0.52 0.012 65);
  /* Warm wood accent */
  --accent: oklch(0.62 0.066 56);
  --accent-foreground: oklch(0.98 0.005 85);
  --destructive: oklch(0.55 0.18 27);
  --destructive-foreground: oklch(0.98 0.005 85);
  --border: oklch(0.88 0.01 80);
  --input: oklch(0.88 0.01 80);
  --ring: oklch(0.62 0.066 56);
  --chart-1: oklch(0.62 0.066 56);
  --chart-2: oklch(0.7 0.05 70);
  --chart-3: oklch(0.45 0.04 55);
  --chart-4: oklch(0.8 0.03 85);
  --chart-5: oklch(0.3 0.02 60);
  --radius: 0.25rem;
  --sidebar: oklch(0.98 0.005 85);
  --sidebar-foreground: oklch(0.205 0.008 60);
  --sidebar-primary: oklch(0.205 0.006 60);
  --sidebar-primary-foreground: oklch(0.98 0.005 85);
  --sidebar-accent: oklch(0.93 0.012 80);
  --sidebar-accent-foreground: oklch(0.25 0.008 60);
  --sidebar-border: oklch(0.88 0.01 80);
  --sidebar-ring: oklch(0.62 0.066 56);
}

.dark {
  --background: oklch(0.16 0.006 60);
  --foreground: oklch(0.95 0.005 85);
  --card: oklch(0.2 0.006 60);
  --card-foreground: oklch(0.95 0.005 85);
  --popover: oklch(0.2 0.006 60);
  --popover-foreground: oklch(0.95 0.005 85);
  --primary: oklch(0.95 0.005 85);
  --primary-foreground: oklch(0.2 0.006 60);
  --secondary: oklch(0.27 0.006 60);
  --secondary-foreground: oklch(0.95 0.005 85);
  --muted: oklch(0.27 0.006 60);
  --muted-foreground: oklch(0.7 0.01 70);
  --accent: oklch(0.62 0.066 56);
  --accent-foreground: oklch(0.98 0.005 85);
  --destructive: oklch(0.5 0.16 27);
  --destructive-foreground: oklch(0.95 0.005 85);
  --border: oklch(0.3 0.006 60);
  --input: oklch(0.3 0.006 60);
  --ring: oklch(0.62 0.066 56);
  --chart-1: oklch(0.62 0.066 56);
  --chart-2: oklch(0.7 0.05 70);
  --chart-3: oklch(0.45 0.04 55);
  --chart-4: oklch(0.8 0.03 85);
  --chart-5: oklch(0.3 0.02 60);
  --sidebar: oklch(0.2 0.006 60);
  --sidebar-foreground: oklch(0.95 0.005 85);
  --sidebar-primary: oklch(0.62 0.066 56);
  --sidebar-primary-foreground: oklch(0.98 0.005 85);
  --sidebar-accent: oklch(0.27 0.006 60);
  --sidebar-accent-foreground: oklch(0.95 0.005 85);
  --sidebar-border: oklch(0.3 0.006 60);
  --sidebar-ring: oklch(0.62 0.066 56);
}

@theme inline {
  --font-sans: var(--font-sans), 'Inter', sans-serif;
  --font-serif: var(--font-serif), 'Cormorant Garamond', serif;
  --font-mono: 'Geist Mono', 'Geist Mono Fallback';
  --color-background: var(--background);
  --color-foreground: var(--foreground);
  --color-card: var(--card);
  --color-card-foreground: var(--card-foreground);
  --color-popover: var(--popover);
  --color-popover-foreground: var(--popover-foreground);
  --color-primary: var(--primary);
  --color-primary-foreground: var(--primary-foreground);
  --color-secondary: var(--secondary);
  --color-secondary-foreground: var(--secondary-foreground);
  --color-muted: var(--muted);
  --color-muted-foreground: var(--muted-foreground);
  --color-accent: var(--accent);
  --color-accent-foreground: var(--accent-foreground);
  --color-destructive: var(--destructive);
  --color-destructive-foreground: var(--destructive-foreground);
  --color-border: var(--border);
  --color-input: var(--input);
  --color-ring: var(--ring);
  --color-chart-1: var(--chart-1);
  --color-chart-2: var(--chart-2);
  --color-chart-3: var(--chart-3);
  --color-chart-4: var(--chart-4);
  --color-chart-5: var(--chart-5);
  --radius-sm: calc(var(--radius) - 4px);
  --radius-md: calc(var(--radius) - 2px);
  --radius-lg: var(--radius);
  --radius-xl: calc(var(--radius) + 4px);
  --color-sidebar: var(--sidebar);
  --color-sidebar-foreground: var(--sidebar-foreground);
  --color-sidebar-primary: var(--sidebar-primary);
  --color-sidebar-primary-foreground: var(--sidebar-primary-foreground);
  --color-sidebar-accent: var(--sidebar-accent);
  --color-sidebar-accent-foreground: var(--sidebar-accent-foreground);
  --color-sidebar-border: var(--sidebar-border);
  --color-sidebar-ring: var(--sidebar-ring);
}

@layer base {
  * {
    @apply border-border outline-ring/50;
  }
  body {
    @apply bg-background text-foreground;
  }
  html {
    scroll-behavior: smooth;
  }
}

@layer utilities {
  .tracking-luxury {
    letter-spacing: 0.25em;
  }
  .tracking-wide-luxury {
    letter-spacing: 0.18em;
  }
  /* fade/slide reveal used across pages */
  @keyframes reveal-up {
    from {
      opacity: 0;
      transform: translateY(28px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
  .animate-reveal {
    animation: reveal-up 1s cubic-bezier(0.16, 1, 0.3, 1) both;
  }
  @keyframes slow-fade {
    from {
      opacity: 0;
    }
    to {
      opacity: 1;
    }
  }
  .animate-slow-fade {
    animation: slow-fade 1.6s ease both;
  }
  @keyframes ken-burns {
    0% {
      transform: scale(1.05);
    }
    100% {
      transform: scale(1.15);
    }
  }
  .animate-ken-burns {
    animation: ken-burns 12s ease-in-out infinite alternate;
  }
  /* gentle floating motion for cinematic depth */
  @keyframes float-soft {
    0%,
    100% {
      transform: translateY(0);
    }
    50% {
      transform: translateY(-14px);
    }
  }
  .animate-float {
    animation: float-soft 7s ease-in-out infinite;
  }
  .animate-float-slow {
    animation: float-soft 11s ease-in-out infinite;
  }
  .animate-float-delayed {
    animation: float-soft 9s ease-in-out infinite;
    animation-delay: -3s;
  }
  /* slow drifting parallax accent */
  @keyframes drift {
    0%,
    100% {
      transform: translate3d(0, 0, 0) scale(1);
    }
    50% {
      transform: translate3d(20px, -24px, 0) scale(1.04);
    }
  }
  .animate-drift {
    animation: drift 16s ease-in-out infinite;
  }
  /* shimmer sweep for fine luxury detail lines */
  @keyframes shimmer-line {
    0% {
      transform: scaleX(0);
      transform-origin: left;
    }
    50% {
      transform: scaleX(1);
      transform-origin: left;
    }
    50.1% {
      transform-origin: right;
    }
    100% {
      transform: scaleX(0);
      transform-origin: right;
    }
  }
  .animate-shimmer-line {
    animation: shimmer-line 5s ease-in-out infinite;
  }
  /* slow continuous marquee */
  @keyframes marquee-x {
    from {
      transform: translateX(0);
    }
    to {
      transform: translateX(-50%);
    }
  }
  .animate-marquee {
    animation: marquee-x 38s linear infinite;
  }
  @media (prefers-reduced-motion: reduce) {
    .animate-float,
    .animate-float-slow,
    .animate-float-delayed,
    .animate-drift,
    .animate-ken-burns,
    .animate-marquee,
    .animate-shimmer-line {
      animation: none;
    }
  }
}
