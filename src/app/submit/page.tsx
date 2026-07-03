"use client";

import { useState, FormEvent } from "react";
import { useRouter } from "next/navigation";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

const GENRES = [
  "Afrobeats",
  "Hip-Hop / Rap",
  "R&B / Soul",
  "Pop",
  "Amapiano",
  "Gospel",
  "Reggae / Dancehall",
  "Electronic / Dance",
  "Rock",
  "Jazz",
  "Other",
];

export default function SubmitPage() {
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setSubmitting(true);

    const formData = new FormData(event.currentTarget);

    try {
      const response = await fetch("/api/submissions", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        const body = await response.json().catch(() => null);
        throw new Error(body?.error ?? "Something went wrong. Please try again.");
      }

      router.push("/submit/success");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
      setSubmitting(false);
    }
  }

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />

      <main className="flex-1">
        <div className="mx-auto max-w-2xl px-6 py-16">
          <h1 className="text-3xl font-extrabold text-white">Submit Your Music</h1>
          <p className="mt-2 text-neutral-400">
            Fill out the details below and we&apos;ll take it from there.
          </p>

          <form onSubmit={handleSubmit} className="mt-10 space-y-6" encType="multipart/form-data">
            <Field label="Artist name" name="artist_name" required />
            <Field label="Track title" name="track_title" required />
            <Field label="Album or EP name (optional)" name="album_name" />

            <div>
              <Label>Genre</Label>
              <select
                name="genre"
                required
                className="mt-1 w-full rounded-md border border-white/10 bg-neutral-900 px-3 py-2 text-white focus:border-brand focus:outline-none"
              >
                <option value="" disabled defaultValue="">
                  Select a genre
                </option>
                {GENRES.map((genre) => (
                  <option key={genre} value={genre}>
                    {genre}
                  </option>
                ))}
              </select>
            </div>

            <Field label="Release date" name="release_date" type="date" required />
            <Field label="ISRC code (optional)" name="isrc_code" />
            <Field
              label="Spotify artist profile link (optional)"
              name="spotify_link"
              type="url"
              placeholder="https://open.spotify.com/artist/..."
            />

            <div>
              <Label>Cover art</Label>
              <input
                type="file"
                name="cover_art"
                accept="image/*"
                required
                className="mt-1 block w-full text-sm text-neutral-300 file:mr-4 file:rounded-md file:border-0 file:bg-brand file:px-4 file:py-2 file:text-sm file:font-semibold file:text-white hover:file:bg-brand-dark"
              />
            </div>

            <div>
              <Label>Audio file</Label>
              <input
                type="file"
                name="audio_file"
                accept="audio/*"
                required
                className="mt-1 block w-full text-sm text-neutral-300 file:mr-4 file:rounded-md file:border-0 file:bg-brand file:px-4 file:py-2 file:text-sm file:font-semibold file:text-white hover:file:bg-brand-dark"
              />
            </div>

            <Field label="Your email address" name="client_email" type="email" required />
            <Field label="Your phone number" name="client_phone" type="tel" required />

            <div>
              <Label>Additional notes</Label>
              <textarea
                name="notes"
                rows={4}
                className="mt-1 w-full rounded-md border border-white/10 bg-neutral-900 px-3 py-2 text-white focus:border-brand focus:outline-none"
              />
            </div>

            {error && (
              <p className="rounded-md bg-red-500/10 px-4 py-3 text-sm text-red-400">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="w-full rounded-full bg-brand px-8 py-4 text-base font-semibold text-white transition hover:bg-brand-dark disabled:cursor-not-allowed disabled:opacity-60"
            >
              {submitting ? "Submitting..." : "Submit Your Music"}
            </button>
          </form>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}

function Label({ children }: { children: React.ReactNode }) {
  return <label className="block text-sm font-medium text-neutral-300">{children}</label>;
}

function Field({
  label,
  name,
  type = "text",
  required = false,
  placeholder,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  placeholder?: string;
}) {
  return (
    <div>
      <Label>{label}</Label>
      <input
        type={type}
        name={name}
        required={required}
        placeholder={placeholder}
        className="mt-1 w-full rounded-md border border-white/10 bg-neutral-900 px-3 py-2 text-white focus:border-brand focus:outline-none"
      />
    </div>
  );
}
