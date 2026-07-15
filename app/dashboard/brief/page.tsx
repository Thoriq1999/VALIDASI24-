"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Check, Info, Save } from "lucide-react";
import { AppShell } from "@/components/app-shell";

const steps = ["Ide produk", "Target pembeli", "Harga & pasar", "Tujuan keputusan"];

export default function BriefPage() {
  const [step, setStep] = useState(0);
  const [saved, setSaved] = useState(false);
  const next = () => { setSaved(false); setStep(Math.min(steps.length - 1, step + 1)); };
  return <AppShell active="brief">
    <div className="brief-layout">
      <aside className="brief-steps"><span className="section-kicker light">BRIEF VALIDASI</span><h2>Bantu kami memahami keputusan Anda.</h2><p>Jawaban spesifik menghasilkan riset yang lebih berguna.</p><div className="step-list">{steps.map((s,i)=><button className={i === step ? "active" : i < step ? "done" : ""} key={s} onClick={()=>setStep(i)}><span>{i < step ? <Check size={14}/> : i+1}</span><div><small>LANGKAH {i+1}</small><b>{s}</b></div></button>)}</div><div className="sla-note"><Info size={17}/><p><b>SLA belum dimulai.</b><br/>Waktu 24 jam dihitung setelah brief lengkap dan pembayaran dikonfirmasi.</p></div></aside>
      <section className="brief-form-wrap"><div className="form-top"><Link href="/dashboard"><ArrowLeft size={16}/> Kembali ke dashboard</Link><span>Draft tersimpan otomatis</span></div>
        {step === 0 && <div className="form-stage"><span className="stage-number">01 / 04</span><h1>Apa yang ingin Anda validasi?</h1><p>Jelaskan produknya seperti Anda menjelaskan kepada calon pembeli.</p><label>Nama atau ide produk <textarea defaultValue="AI Workflow Kit untuk UMKM Kuliner" rows={3}/></label><label>Masalah yang ingin diselesaikan <textarea placeholder="Contoh: Pemilik usaha kesulitan membuat konten promosi setiap hari..." rows={4}/></label><label>Kategori produk <select defaultValue="ai"><option value="ai">Prompt & workflow AI</option><option>Template & toolkit</option><option>E-book & edukasi</option><option>Printable & worksheet</option><option>Micro-SaaS</option></select></label></div>}
        {step === 1 && <div className="form-stage"><span className="stage-number">02 / 04</span><h1>Siapa yang paling mungkin membeli?</h1><p>Hindari jawaban “semua orang”. Pilih satu kelompok utama terlebih dahulu.</p><label>Target pembeli utama <textarea placeholder="Contoh: Pemilik usaha kuliner rumahan di kota tier 2..." rows={4}/></label><label>Di mana mereka biasanya ditemukan? <input placeholder="Instagram, TikTok, komunitas WhatsApp..."/></label><label>Apakah Anda sudah memiliki audiens?<div className="choice-row"><button>Ya, sudah</button><button className="selected">Belum</button></div></label></div>}
        {step === 2 && <div className="form-stage"><span className="stage-number">03 / 04</span><h1>Apa yang sudah Anda ketahui?</h1><p>Hipotesis awal tidak harus benar. Kami akan mengujinya terhadap bukti.</p><label>Harga yang dibayangkan <input placeholder="Rp149.000"/></label><label>Kompetitor atau alternatif yang diketahui <textarea placeholder="Satu nama atau URL per baris" rows={4}/></label><label>Pembeda yang sedang dipikirkan <textarea placeholder="Mengapa pembeli memilih produk Anda?" rows={3}/></label></div>}
        {step === 3 && <div className="form-stage"><span className="stage-number">04 / 04</span><h1>Keputusan apa yang harus dijawab?</h1><p>Ini menjadi kompas utama laporan Anda.</p><label>Pertanyaan keputusan <textarea defaultValue="Apakah produk ini layak dibuat untuk pasar Indonesia dengan harga Rp149.000?" rows={4}/></label><label>Target waktu peluncuran <input type="date"/></label><label className="check-label"><input type="checkbox"/> <span>Saya memahami riset mengurangi ketidakpastian, tetapi tidak menjamin penjualan.</span></label></div>}
        <div className="form-actions"><button className="button button-paper" onClick={()=>{setSaved(true); setTimeout(()=>setSaved(false),1800)}}><Save size={16}/>{saved ? "Tersimpan" : "Simpan draft"}</button>{step > 0 && <button className="button button-paper" onClick={()=>setStep(step-1)}>Kembali</button>}<button className="button button-ink" onClick={next}>{step === 3 ? "Periksa brief" : "Lanjutkan"}<ArrowRight size={17}/></button></div>
      </section>
    </div>
  </AppShell>;
}
