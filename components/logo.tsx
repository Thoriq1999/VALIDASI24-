import Link from "next/link";

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className={`logo ${light ? "logo-light" : ""}`} aria-label="Validasi24, halaman utama">
      <span className="logo-mark">V<span>24</span></span>
      <span>validasi<em>24</em></span>
    </Link>
  );
}
