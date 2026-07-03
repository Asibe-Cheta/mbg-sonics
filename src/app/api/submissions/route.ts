import { NextRequest, NextResponse } from "next/server";
import { randomUUID } from "crypto";
import { getSupabaseAdmin } from "@/lib/supabase/server";

export const runtime = "nodejs";

const REQUIRED_FIELDS = [
  "artist_name",
  "track_title",
  "genre",
  "release_date",
  "client_email",
  "client_phone",
] as const;

function fileExtension(file: File): string {
  const parts = file.name.split(".");
  return parts.length > 1 ? `.${parts.pop()}` : "";
}

export async function POST(request: NextRequest) {
  const formData = await request.formData();

  for (const field of REQUIRED_FIELDS) {
    if (!formData.get(field)) {
      return NextResponse.json(
        { error: `Missing required field: ${field}` },
        { status: 400 }
      );
    }
  }

  const coverArt = formData.get("cover_art");
  const audioFile = formData.get("audio_file");

  if (!(coverArt instanceof File) || coverArt.size === 0) {
    return NextResponse.json({ error: "Cover art is required" }, { status: 400 });
  }
  if (!(audioFile instanceof File) || audioFile.size === 0) {
    return NextResponse.json({ error: "Audio file is required" }, { status: 400 });
  }

  const supabase = getSupabaseAdmin();
  const submissionId = randomUUID();

  const coverArtPath = `${submissionId}${fileExtension(coverArt)}`;
  const audioFilePath = `${submissionId}${fileExtension(audioFile)}`;

  const { error: coverArtError } = await supabase.storage
    .from("cover-art")
    .upload(coverArtPath, coverArt, { contentType: coverArt.type });
  if (coverArtError) {
    return NextResponse.json(
      { error: `Failed to upload cover art: ${coverArtError.message}` },
      { status: 500 }
    );
  }

  const { error: audioFileError } = await supabase.storage
    .from("audio-files")
    .upload(audioFilePath, audioFile, { contentType: audioFile.type });
  if (audioFileError) {
    return NextResponse.json(
      { error: `Failed to upload audio file: ${audioFileError.message}` },
      { status: 500 }
    );
  }

  const { error: insertError } = await supabase.from("submissions").insert({
    id: submissionId,
    artist_name: formData.get("artist_name"),
    track_title: formData.get("track_title"),
    album_name: formData.get("album_name") || null,
    genre: formData.get("genre"),
    release_date: formData.get("release_date"),
    isrc_code: formData.get("isrc_code") || null,
    spotify_link: formData.get("spotify_link") || null,
    cover_art_url: coverArtPath,
    audio_file_url: audioFilePath,
    client_email: formData.get("client_email"),
    client_phone: formData.get("client_phone"),
    notes: formData.get("notes") || null,
  });

  if (insertError) {
    return NextResponse.json(
      { error: `Failed to save submission: ${insertError.message}` },
      { status: 500 }
    );
  }

  return NextResponse.json({ id: submissionId }, { status: 201 });
}
