import Image from "next/image";
import Link from "next/link";
import { LogoutButton } from "@/components/LogoutButton";

export default function AdminDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100">
      <header className="border-b border-white/10">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-5">
          <Link href="/admin" className="flex items-center gap-3">
            <Image src="/mbg-main-transparent.png" alt="MBG Sonics" width={1027} height={892} className="h-9 w-auto" />
            <span className="text-lg font-bold text-white">Admin</span>
          </Link>
          <LogoutButton />
        </div>
      </header>
      <main className="mx-auto max-w-5xl px-6 py-10">{children}</main>
    </div>
  );
}
