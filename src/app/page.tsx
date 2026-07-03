import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { SOUNDBRIDGE_REFERRAL_URL } from "@/lib/constants";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />

      <main className="flex-1">
        <section className="mx-auto max-w-5xl px-6 py-24 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-brand-light">
            MBG Sonics Distribution
          </p>
          <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
            Get your music distributed to every major streaming platform
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-neutral-300">
            MBG Sonics handles your release from intake to delivery, so your
            music reaches Spotify, Apple Music, and beyond without the
            hassle.
          </p>
          <div className="mt-10">
            <Link
              href="/submit"
              className="inline-block rounded-full bg-brand px-8 py-4 text-base font-semibold text-white shadow-lg shadow-brand/30 transition hover:bg-brand-dark"
            >
              Submit Your Music
            </Link>
          </div>
        </section>

        <section className="border-t border-white/10 bg-neutral-900/40">
          <div className="mx-auto max-w-5xl px-6 py-20 text-center">
            <h2 className="text-2xl font-bold text-white sm:text-3xl">
              Ready to grow beyond distribution?
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-neutral-300">
              SoundBridge is a professional platform built for audio
              creators &mdash; share your music, connect with fans and
              collaborators, and manage your career in one place. As an MBG
              Sonics client, you can create a free account today.
            </p>
            <div className="mt-8">
              <a
                href={SOUNDBRIDGE_REFERRAL_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block rounded-full border border-brand-light px-8 py-4 text-base font-semibold text-brand-light transition hover:bg-brand-light hover:text-neutral-950"
              >
                Create your free SoundBridge account
              </a>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
