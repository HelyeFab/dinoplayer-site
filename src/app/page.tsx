import Image from "next/image";
import ScreenshotCarousel from "./screenshot-carousel";
import ThemeSwitcher from "./theme-switcher";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "MobileApplication",
  name: "DinoPlayer",
  applicationCategory: "EducationalApplication",
  operatingSystem: "iOS, Android",
  description:
    "DinoPlayer turns real podcast audio into structured language lessons. Line-by-line playback, transcripts, furigana, and AI explanations.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
  featureList: [
    "Line-by-line podcast playback",
    "Japanese furigana reading support",
    "AI-powered grammar and vocabulary explanations",
    "Multi-language podcast discovery",
    "Pedagogically curated study lines",
    "Listening diary and progress tracking",
  ],
};

export default function Home() {
  return (
    <div className="min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {/* ── Nav ──────────────────────────────────────────────────────── */}
      <header>
        <nav aria-label="Main navigation" className="flex items-center justify-between px-6 py-5 max-w-6xl mx-auto">
          <div className="flex items-center gap-3">
            <Image src="/logo.png" alt="DinoPlayer logo" width={40} height={40} />
            <span className="nb-heading text-2xl text-ink">DinoPlayer</span>
          </div>
          <a
            href="#download"
            className="nb-btn nb-btn-primary text-sm hidden sm:inline-flex"
          >
            Get the App
          </a>
        </nav>
      </header>

      <main>
      {/* ── Hero ─────────────────────────────────────────────────────── */}
      <section aria-label="Hero" className="px-6 pt-12 pb-20 max-w-6xl mx-auto">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          <div className="flex-1 text-center lg:text-left">
            <h1 className="nb-heading text-5xl sm:text-6xl lg:text-7xl text-ink leading-tight">
              Learn languages with real podcasts
            </h1>
            <p className="mt-6 text-lg sm:text-xl font-medium text-ink/80 max-w-xl mx-auto lg:mx-0">
              DinoPlayer turns authentic podcast audio into structured lessons.
              Line-by-line playback, transcripts, and AI explanations — real
              listening practice from day one.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <a
                href="https://apps.apple.com"
                target="_blank"
                rel="noopener noreferrer"
                className="nb-btn nb-btn-primary"
              >
                <AppleIcon />
                App Store
              </a>
              <a
                href="https://play.google.com"
                target="_blank"
                rel="noopener noreferrer"
                className="nb-btn nb-btn-secondary"
              >
                <PlayStoreIcon />
                Google Play
              </a>
            </div>
          </div>

          {/* App screenshots carousel */}
          <div className="flex-shrink-0">
            <ScreenshotCarousel />
          </div>
        </div>
      </section>

      {/* ── Why DinoPlayer ───────────────────────────────────────────── */}
      <section aria-label="Features" className="px-6 py-20 max-w-6xl mx-auto">
        <h2 className="nb-heading text-4xl sm:text-5xl text-ink text-center mb-14">
          Why DinoPlayer?
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <FeatureCard
            icon="🎧"
            title="Real Audio"
            description="Learn from authentic podcast episodes — not synthetic textbook recordings. Real input builds real listening skills."
          />
          <FeatureCard
            icon="📝"
            title="Line-by-Line"
            description="Long episodes broken into short, replayable study lines. Replay, read, and understand one line at a time."
          />
          <FeatureCard
            icon="🔤"
            title="Reading Support"
            description="Japanese furigana, transcripts, and translations layered on top of audio so sound, text, and meaning connect."
          />
          <FeatureCard
            icon="✨"
            title="AI Explanations"
            description="Tap any line for an AI-generated breakdown of grammar, vocabulary, and context — powered by your study language."
          />
          <FeatureCard
            icon="🌍"
            title="Multi-Language"
            description="Pick your target language and get podcast recommendations scoped to what you're actually studying."
          />
          <FeatureCard
            icon="🎯"
            title="Smart Selection"
            description="Not every sentence is worth studying. DinoPlayer selects the most pedagogically valuable lines from each episode."
          />
        </div>
      </section>

      {/* ── How It Works ─────────────────────────────────────────────── */}
      <section aria-label="How it works" className="px-6 py-20 max-w-6xl mx-auto">
        <h2 className="nb-heading text-4xl sm:text-5xl text-ink text-center mb-14">
          How It Works
        </h2>
        <div className="max-w-2xl mx-auto space-y-6">
          <StepCard
            number={1}
            title="Discover"
            description="Browse podcast recommendations in your target language, or search for any show you love."
          />
          <StepCard
            number={2}
            title="Process"
            description="DinoPlayer's pipeline transcribes the episode, selects high-value study lines, and cuts per-line audio clips."
          />
          <StepCard
            number={3}
            title="Study"
            description="Play back line by line. Follow the transcript, tap for explanations, and replay until it clicks."
          />
          <StepCard
            number={4}
            title="Progress"
            description="Track your listening diary, build study streaks, and watch real comprehension grow over time."
          />
        </div>
      </section>

      {/* ── Tagline banner ───────────────────────────────────────────── */}
      <section className="px-6 py-20 max-w-4xl mx-auto text-center">
        <div className="nb-tilt">
          <div className="nb-card-purple p-10 sm:p-14">
            <h2 className="nb-heading text-3xl sm:text-5xl text-ink leading-snug">
              Make podcasts teachable
            </h2>
            <p className="mt-4 text-lg font-medium text-ink/70 max-w-lg mx-auto">
              Bridge the gap between &ldquo;studying a language&rdquo; and
              understanding real people speaking it.
            </p>
          </div>
        </div>
      </section>

      {/* ── Download CTA ─────────────────────────────────────────────── */}
      <section id="download" aria-label="Download" className="px-6 py-20 max-w-6xl mx-auto">
        <div className="nb-card p-10 sm:p-14 text-center">
          <Image
            src="/logo.png"
            alt="DinoPlayer"
            width={80}
            height={80}
            className="mx-auto mb-6"
          />
          <h2 className="nb-heading text-4xl sm:text-5xl text-ink mb-4">
            Start listening. Start learning.
          </h2>
          <p className="text-lg font-medium text-ink/70 max-w-md mx-auto mb-8">
            Download DinoPlayer and turn your next podcast into a language
            lesson.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://apps.apple.com"
              target="_blank"
              rel="noopener noreferrer"
              className="nb-btn nb-btn-primary"
            >
              <AppleIcon />
              App Store
            </a>
            <a
              href="https://play.google.com"
              target="_blank"
              rel="noopener noreferrer"
              className="nb-btn nb-btn-secondary"
            >
              <PlayStoreIcon />
              Google Play
            </a>
          </div>
        </div>
      </section>

      </main>

      {/* ── Footer ───────────────────────────────────────────────────── */}
      <footer className="px-6 py-10 max-w-6xl mx-auto text-center">
        <div className="mb-6">
          <ThemeSwitcher />
        </div>
        <p className="text-sm font-semibold text-ink/50">
          &copy; {new Date().getFullYear()} DinoPlayer. All rights reserved.
        </p>
      </footer>
    </div>
  );
}

/* ── Components ────────────────────────────────────────────────────── */

function FeatureCard({
  icon,
  title,
  description,
}: {
  icon: string;
  title: string;
  description: string;
}) {
  return (
    <div className="nb-card p-6">
      <span className="text-3xl">{icon}</span>
      <h3 className="mt-3 text-lg font-extrabold text-ink">{title}</h3>
      <p className="mt-2 text-sm font-medium text-ink/70 leading-relaxed">
        {description}
      </p>
    </div>
  );
}

function StepCard({
  number,
  title,
  description,
}: {
  number: number;
  title: string;
  description: string;
}) {
  return (
    <div className="nb-card p-6 flex items-start gap-5">
      <div className="flex-shrink-0 w-11 h-11 rounded-full bg-purple border-[3px] border-ink flex items-center justify-center shadow-[2px_2px_0_var(--nb-ink)]">
        <span className="text-cream font-extrabold text-sm">{number}</span>
      </div>
      <div>
        <h3 className="text-lg font-extrabold text-ink">{title}</h3>
        <p className="mt-1 text-sm font-medium text-ink/70 leading-relaxed">
          {description}
        </p>
      </div>
    </div>
  );
}

/* ── Inline SVG Icons ──────────────────────────────────────────────── */

function AppleIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11" />
    </svg>
  );
}

function PlayStoreIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <path d="M3.61 1.814L13.793 12 3.61 22.186a.996.996 0 0 1-.61-.92V2.734a1 1 0 0 1 .61-.92zm10.893 9.476l2.829-2.828 3.167 1.833c.827.478.827 1.232 0 1.71l-3.167 1.833-2.829-2.828-.72.72zM5.023.643l9.51 5.497-2.829 2.829L5.023.643zm0 22.714l6.681-8.326 2.829 2.829-9.51 5.497z" />
    </svg>
  );
}

