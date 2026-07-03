import { notFound } from "next/navigation";
import { getSupabaseAdmin } from "@/lib/supabase/server";
import { StatusForm } from "@/components/StatusForm";

export const dynamic = "force-dynamic";

const SIGNED_URL_TTL_SECONDS = 60 * 10; // 10 minutes, enough time to download

type Submission = {
  id: string;
  artist_name: string;
  track_title: string;
  album_name: string | null;
  genre: string;
  release_date: string;
  isrc_code: string | null;
  spotify_link: string | null;
  cover_art_url: string;
  audio_file_url: string;
  client_email: string;
  client_phone: string;
  notes: string | null;
  status: string;
  created_at: string;
};

export default async function SubmissionDetailPage({
  params,
}: {
  params: { id: string };
}) {
  const supabase = getSupabaseAdmin();

  const { data: submission, error } = await supabase
    .from("submissions")
    .select("*")
    .eq("id", params.id)
    .single<Submission>();

  if (error || !submission) {
    notFound();
  }

  const [coverArtSigned, audioFileSigned] = await Promise.all([
    supabase.storage
      .from("cover-art")
      .createSignedUrl(submission.cover_art_url, SIGNED_URL_TTL_SECONDS),
    supabase.storage
      .from("audio-files")
      .createSignedUrl(submission.audio_file_url, SIGNED_URL_TTL_SECONDS),
  ]);

  return (
    <div>
      <h1 className="text-2xl font-bold text-white">
        {submission.artist_name} &mdash; {submission.track_title}
      </h1>
      <p className="mt-1 text-sm text-neutral-400">
        Submitted {new Date(submission.created_at).toLocaleString()}
      </p>

      <div className="mt-8 grid grid-cols-1 gap-8 sm:grid-cols-2">
        <dl className="space-y-4">
          <Detail label="Album / EP" value={submission.album_name} />
          <Detail label="Genre" value={submission.genre} />
          <Detail
            label="Release date"
            value={new Date(submission.release_date).toLocaleDateString()}
          />
          <Detail label="ISRC code" value={submission.isrc_code} />
          <Detail label="Spotify profile" value={submission.spotify_link} link />
          <Detail label="Client email" value={submission.client_email} />
          <Detail label="Client phone" value={submission.client_phone} />
          <Detail label="Notes" value={submission.notes} />
        </dl>

        <div className="space-y-6">
          <div className="rounded-lg border border-white/10 p-5">
            <h2 className="text-sm font-semibold text-neutral-300">Files</h2>
            <div className="mt-3 space-y-2">
              {coverArtSigned.data?.signedUrl ? (
                <a
                  href={coverArtSigned.data.signedUrl}
                  className="block text-brand-light hover:underline"
                >
                  Download cover art
                </a>
              ) : (
                <p className="text-sm text-red-400">Cover art unavailable</p>
              )}
              {audioFileSigned.data?.signedUrl ? (
                <a
                  href={audioFileSigned.data.signedUrl}
                  className="block text-brand-light hover:underline"
                >
                  Download audio file
                </a>
              ) : (
                <p className="text-sm text-red-400">Audio file unavailable</p>
              )}
            </div>
          </div>

          <div className="rounded-lg border border-white/10 p-5">
            <h2 className="text-sm font-semibold text-neutral-300">Status</h2>
            <div className="mt-3">
              <StatusForm submissionId={submission.id} currentStatus={submission.status} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Detail({
  label,
  value,
  link = false,
}: {
  label: string;
  value: string | null;
  link?: boolean;
}) {
  return (
    <div>
      <dt className="text-xs font-medium uppercase tracking-wide text-neutral-500">{label}</dt>
      <dd className="mt-1 text-neutral-100">
        {!value ? (
          <span className="text-neutral-500">&mdash;</span>
        ) : link ? (
          <a
            href={value}
            target="_blank"
            rel="noopener noreferrer"
            className="text-brand-light hover:underline"
          >
            {value}
          </a>
        ) : (
          value
        )}
      </dd>
    </div>
  );
}
