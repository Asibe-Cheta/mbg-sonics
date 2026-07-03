import Image from "next/image";
import Link from "next/link";

export function SiteHeader() {
  return (
    <header className="border-b border-white/10">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-5">
        <Link href="/">
          <Image src="/mbg-main-transparent.png" alt="MBG Sonics" width={1027} height={892} className="h-12 w-auto sm:h-14" priority />
        </Link>
        <Link
          href="/submit"
          className="rounded-full bg-brand px-5 py-2 text-sm font-semibold text-white transition hover:bg-brand-dark"
        >
          Submit Your Music
        </Link>
      </div>
    </header>
  );
}
