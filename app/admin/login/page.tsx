"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Eye, EyeOff, LockKeyhole, ShieldCheck } from "lucide-react";
import { Logo } from "@/components/logo";

export default function AdminLoginPage() {
  const router = useRouter();
  const [code, setCode] = useState("");
  const [showCode, setShowCode] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  async function login(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setError(""); setLoading(true);
    try {
      const response = await fetch("/api/admin/login", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ code }) });
      const data = (await response.json()) as { message?: string };
      if (!response.ok) { setError(data.message ?? "Tidak dapat masuk ke dashboard admin."); return; }
      const destination = new URLSearchParams(window.location.search).get("dari");
      router.replace(destination?.startsWith("/admin") ? destination : "/admin"); router.refresh();
    } catch { setError("Server tidak dapat dihubungi. Coba kembali."); } finally { setLoading(false); }
  }
  return <main className="admin-login-page"><section className="admin-login-brand"><Logo light/><div><span className="section-kicker light">AREA TERBATAS</span><h1>Data riset pelanggan bukan ruang publik.</h1><p>Dashboard admin hanya dapat dibuka oleh analis dan pemeriksa mutu yang memiliki kode akses.</p></div><div className="login-security"><ShieldCheck/><span>Sesi admin berakhir otomatis setelah 8 jam.</span></div></section><section className="admin-login-form-wrap"><form className="admin-login-form" onSubmit={login}><div className="login-lock"><LockKeyhole/></div><span className="section-kicker">MASUK SEBAGAI ADMIN</span><h2>Verifikasi akses</h2><p>Masukkan kode akses yang diberikan kepada tim operasional.</p><label>Kode akses admin<div className="password-field"><input autoFocus required value={code} onChange={(e)=>setCode(e.target.value)} type={showCode?"text":"password"} placeholder="Masukkan kode akses"/><button type="button" onClick={()=>setShowCode(!showCode)} aria-label={showCode?"Sembunyikan kode":"Tampilkan kode"}>{showCode?<EyeOff/>:<Eye/>}</button></div></label>{error&&<div className="login-error" role="alert">{error}</div>}<button className="button button-ink full" disabled={loading}>{loading?"Memeriksa akses...":"Masuk ke dashboard"}<ArrowRight size={17}/></button><a href="/dashboard">Kembali ke dashboard pelanggan</a></form></section></main>;
}
