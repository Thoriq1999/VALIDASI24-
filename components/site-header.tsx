import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Logo } from "./logo";

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="shell nav-wrap">
        <Logo />
        <nav className="desktop-nav" aria-label="Navigasi utama">
          <a href="#metode">Metodologi</a>
          <a href="#hasil">Isi laporan</a>
          <a href="#harga">Harga</a>
        </nav>
        <Link href="/dashboard" className="button button-small button-ink">Lihat demo <ArrowUpRight size={15} /></Link>
      </div>
    </header>
  );
}
