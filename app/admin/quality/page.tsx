"use client";

import { useState } from "react";
import Link from "next/link";
import { AlertTriangle, Check, FileCheck2, LockKeyhole } from "lucide-react";
import { AppShell } from "@/components/app-shell";

const checks = ["Pertanyaan keputusan sudah jelas","Semua angka memiliki sumber dan tanggal","Fakta dipisahkan dari estimasi dan rekomendasi","Minimal lima kompetitor atau substitusi diperiksa","Keterbatasan data disebutkan","Harga kompetitor telah diperiksa ulang","Verdict memiliki alasan dan tingkat keyakinan","Tidak ada jaminan penjualan","Semua tautan dapat dibuka","PDF final memakai versi terbaru"];

export default function QualityPage() {
  const [done, setDone] = useState<boolean[]>(checks.map((_,i)=>i<7));
  const count = done.filter(Boolean).length;
  const toggle = (index:number) => setDone(done.map((value,i)=>i===index?!value:value));
  return <AppShell area="admin" active="qa"><div className="app-content quality-page">
    <div className="page-title"><div><span className="section-kicker">ORDER / ORD-260715-001</span><h1>Pemeriksaan mutu</h1><p>Semua pemeriksaan wajib selesai sebelum laporan dapat dikirim.</p></div><div className="quality-score"><strong>{count}</strong><span>/ {checks.length}<small>SELESAI</small></span></div></div>
    <div className="quality-grid"><section className="panel quality-checks"><div className="quality-progress"><span style={{width:`${count*10}%`}}/></div>{checks.map((item,i)=><button key={item} className={done[i]?"checked":""} onClick={()=>toggle(i)}><span>{done[i]?<Check size={14}/>:null}</span><b>{item}</b><small>{done[i]?"Selesai":"Belum diperiksa"}</small></button>)}</section><aside className="quality-side"><section className="panel quality-status"><FileCheck2/><span className="section-kicker">STATUS LAPORAN</span><h2>{count===checks.length?"Siap dikirim":"Belum siap dikirim"}</h2><p>{count===checks.length?"Semua pemeriksaan mutu sudah diselesaikan.":`${checks.length-count} pemeriksaan masih perlu diselesaikan.`}</p><button disabled={count!==checks.length} className={`button full ${count===checks.length?"button-ink":"button-muted"}`}>{count===checks.length?<FileCheck2 size={16}/>:<LockKeyhole size={16}/>} Kirim laporan</button></section><section className="panel quality-warning"><AlertTriangle/><div><b>Dua tautan perlu diperiksa</b><p>Pastikan sumber tetap dapat diakses sebelum menandai pemeriksaan tautan selesai.</p><Link href="/admin/evidence">Buka daftar bukti</Link></div></section></aside></div>
  </div></AppShell>;
}
