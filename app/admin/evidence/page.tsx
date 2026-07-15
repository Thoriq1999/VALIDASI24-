"use client";

import { useMemo, useState } from "react";
import { ExternalLink, Filter, Plus, Search } from "lucide-react";
import { AppShell } from "@/components/app-shell";

const evidence = [
  { source: "Google Trends Indonesia", type: "Fakta", strength: "Sedang", note: "Minat terhadap workflow AI meningkat dari basis rendah.", date: "15 Jul 2026" },
  { source: "Fastwork — riset pasar", type: "Fakta", strength: "Tinggi", note: "Harga pembanding langsung berada pada kisaran Rp500.000.", date: "15 Jul 2026" },
  { source: "Diskusi komunitas UMKM", type: "Estimasi", strength: "Sedang", note: "Produksi konten rutin muncul sebagai hambatan berulang.", date: "15 Jul 2026" },
  { source: "DataReportal Indonesia", type: "Fakta", strength: "Tinggi", note: "Jangkauan distribusi digital nasional mendukung akses pasar.", date: "14 Jul 2026" },
  { source: "Analisis tim", type: "Rekomendasi", strength: "Rendah", note: "Uji paket awal pada harga Rp149.000 melalui pre-order.", date: "15 Jul 2026" },
];

export default function EvidencePage() {
  const [query, setQuery] = useState("");
  const [type, setType] = useState("Semua");
  const rows = useMemo(() => evidence.filter((item) => (type === "Semua" || item.type === type) && `${item.source} ${item.note}`.toLowerCase().includes(query.toLowerCase())), [query, type]);
  return <AppShell area="admin" active="evidence"><div className="app-content evidence-page">
    <div className="page-title"><div><span className="section-kicker">ORDER / ORD-260715-001</span><h1>Daftar bukti</h1><p>Catat sumber, kekuatan bukti, dan kaitannya dengan keputusan laporan.</p></div><button className="button button-ink" onClick={()=>alert("Form tambah bukti akan dibuka pada integrasi database.")}><Plus size={17}/> Tambah bukti</button></div>
    <div className="evidence-toolbar"><label><Search size={17}/><input value={query} onChange={(e)=>setQuery(e.target.value)} placeholder="Cari sumber atau temuan..."/></label><div className="filter-group"><Filter size={15}/>{["Semua","Fakta","Estimasi","Rekomendasi"].map(x=><button className={type===x?"active":""} onClick={()=>setType(x)} key={x}>{x}</button>)}</div></div>
    <div className="evidence-overview"><div><small>TOTAL SUMBER</small><b>{evidence.length}</b></div><div><small>BUKTI KUAT</small><b>02</b></div><div><small>PERLU DIPERIKSA</small><b>01</b></div></div>
    <section className="evidence-table panel"><div className="evidence-table-head"><span>SUMBER & TEMUAN</span><span>JENIS</span><span>KEKUATAN</span><span>TANGGAL</span><span/></div>{rows.map((item)=><article key={item.source}><div><b>{item.source}</b><p>{item.note}</p></div><span className={`type-badge ${item.type.toLowerCase()}`}>{item.type}</span><span>{item.strength}</span><span>{item.date}</span><button aria-label={`Buka ${item.source}`}><ExternalLink size={16}/></button></article>)}{rows.length===0&&<div className="empty-evidence">Tidak ada bukti yang cocok dengan pencarian.</div>}</section>
  </div></AppShell>;
}
