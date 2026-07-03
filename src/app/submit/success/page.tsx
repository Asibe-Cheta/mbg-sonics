import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { SOUNDBRIDGE_REFERRAL_URL } from "@/lib/constants";

export default function SubmitSuccessPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />

      <main className="flex-1">
        <div className="mx-auto max-w-2xl px-6 py-24 text-center">
          <h1 className="text-3xl font-extrabold text-white">
            Thanks &mdash; your music is on its way!
          </h1>
          <p className="mt-4 text-neutral-300">
            We&apos;ve received your submission. Our team will review it and
            reach out if we need anything else before sending it out for
            distribution.
          </p>

          <div className="mt-12 rounded-xl border border-white/10 bg-neutral-900/50 p-8">
            <h2 className="text-xl font-bold text-white">
              While you wait, meet SoundBridge
            </h2>
            <p className="mt-3 text-neutral-300">
              Create a free SoundBridge account to share your music, connect
              with fans, and manage your career as an audio creator.
            </p>
            <a
              href={SOUNDBRIDGE_REFERRAL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-block rounded-full bg-brand px-8 py-4 text-base font-semibold text-white transition hover:bg-brand-dark"
            >
              Create your free SoundBridge account
            </a>
          </div>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
