import Link from "next/link";
import { getSupabaseAdmin } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

type SubmissionRow = {
  id: string;
  artist_name: string;
  track_title: string;
  status: string;
  created_at: string;
};

const STATUS_STYLES: Record<string, string> = {
  New: "bg-blue-500/10 text-blue-400",
  "In Progress": "bg-amber-500/10 text-amber-400",
  "Sent to Symphonic": "bg-purple-500/10 text-purple-400",
  Complete: "bg-green-500/10 text-green-400",
};

export default async function AdminSubmissionsPage() {
  const supabase = getSupabaseAdmin();
  const { data: submissions, error } = await supabase
    .from("submissions")
    .select("id, artist_name, track_title, status, created_at")
    .order("created_at", { ascending: false })
    .returns<SubmissionRow[]>();

  return (
    <div>
      <h1 className="text-2xl font-bold text-white">Submissions</h1>

      {error && (
        <p className="mt-4 rounded-md bg-red-500/10 px-4 py-3 text-sm text-red-400">
          Failed to load submissions: {error.message}
        </p>
      )}

      {!error && submissions && submissions.length === 0 && (
        <p className="mt-6 text-neutral-400">No submissions yet.</p>
      )}

      {!error && submissions && submissions.length > 0 && (
        <div className="mt-6 overflow-hidden rounded-lg border border-white/10">
          <table className="w-full text-left text-sm">
            <thead className="bg-neutral-900/60 text-neutral-400">
              <tr>
                <th className="px-4 py-3 font-medium">Artist</th>
                <th className="px-4 py-3 font-medium">Track</th>
                <th className="px-4 py-3 font-medium">Submitted</th>
                <th className="px-4 py-3 font-medium">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              {submissions.map((submission) => (
                <tr key={submission.id} className="hover:bg-white/5">
                  <td className="px-4 py-3">
                    <Link href={`/admin/${submission.id}`} className="block text-white">
                      {submission.artist_name}
                    </Link>
                  </td>
                  <td className="px-4 py-3">
                    <Link href={`/admin/${submission.id}`} className="block text-neutral-300">
                      {submission.track_title}
                    </Link>
                  </td>
                  <td className="px-4 py-3 text-neutral-400">
                    {new Date(submission.created_at).toLocaleDateString()}
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-medium ${
                        STATUS_STYLES[submission.status] ?? "bg-neutral-500/10 text-neutral-300"
                      }`}
                    >
                      {submission.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
