"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

const STATUS_OPTIONS = ["New", "In Progress", "Sent to Symphonic", "Complete"];

export function StatusForm({
  submissionId,
  currentStatus,
}: {
  submissionId: string;
  currentStatus: string;
}) {
  const router = useRouter();
  const [status, setStatus] = useState(currentStatus);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleChange(newStatus: string) {
    setStatus(newStatus);
    setSaving(true);
    setError(null);

    try {
      const response = await fetch(`/api/admin/submissions/${submissionId}/status`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
      });

      if (!response.ok) {
        throw new Error("Failed to update status");
      }

      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to update status");
      setStatus(currentStatus);
    } finally {
      setSaving(false);
    }
  }

  return (
    <div>
      <select
        value={status}
        disabled={saving}
        onChange={(event) => handleChange(event.target.value)}
        className="w-full rounded-md border border-white/10 bg-neutral-900 px-3 py-2 text-white focus:border-brand focus:outline-none disabled:opacity-60"
      >
        {STATUS_OPTIONS.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
      {error && <p className="mt-2 text-sm text-red-400">{error}</p>}
    </div>
  );
}
