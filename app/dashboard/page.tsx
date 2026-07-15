import Link from "next/link";
import { ArrowRight, CalendarClock, Check, ChevronRight, CircleDot, Clock3, FileText, Lightbulb, LockKeyhole } from "lucide-react";
import { AppShell } from "@/components/app-shell";

const timeline = [
  ["Brief diterima", "15 Jul, 09.20", "done"],
  ["Pembayaran terkonfirmasi", "15 Jul, 10.05", "done"],
  ["Riset sumber publik", "Sedang berjalan", "active"],
  ["Analisis & strategi", "Berikutnya", ""],
  ["Quality assurance", "—", ""],
  ["Laporan tersedia", "Target 16 Jul, 10.05", ""],
];

export default function DashboardPage() {
  return <AppShell>
    <div className="app-content">
      <div className="page-title"><div><span className="section-kicker">SELAMAT DATANG, SATRIA</span><h1>Satu keputusan sedang disusun.</h1><p>Kami sedang mencari bukti yang mendukung—dan menantang—hipotesis Anda.</p></div><Link href="/dashboard/brief" className="button button-paper">Lihat brief <ChevronRight size={17}/></Link></div>
      <section className="status-hero">
        <div className="status-copy"><span className="status-pill"><CircleDot size={14}/> RISET BERJALAN</span><h2>AI Workflow Kit<br/>untuk UMKM Kuliner</h2><div className="deadline"><CalendarClock/><div><small>TARGET PENGIRIMAN</small><b>16 Juli 2026, 10.05 WIB</b></div></div></div>
        <div className="countdown"><small>SISA WAKTU</small><div><strong>18</strong><span>JAM</span><i>:</i><strong>42</strong><span>MENIT</span></div><p>SLA aktif sejak brief dan pembayaran terkonfirmasi.</p></div>
      </section>
      <div className="dashboard-grid">
        <section className="panel"><div className="panel-head"><div><span className="section-kicker">DECISION RAIL</span><h2>Progres laporan</h2></div><span className="progress-number">40%</span></div><div className="timeline">{timeline.map(([title,time,state])=><div className={`timeline-item ${state}`} key={title}><div className="timeline-dot">{state === "done" ? <Check size={13}/> : null}</div><div><b>{title}</b><span>{time}</span></div></div>)}</div></section>
        <div className="side-panels"><section className="panel insight-panel"><div className="icon-box"><Lightbulb/></div><span className="section-kicker">CATATAN PROSES</span><h3>Bukti dicari dua arah</h3><p>Analis tidak hanya mencari alasan ide ini layak. Sumber yang melemahkan asumsi juga masuk laporan.</p></section><section className="panel privacy-panel"><LockKeyhole/><div><b>Brief Anda bersifat privat</b><p>Hanya analis yang ditugaskan dan admin QA yang dapat mengaksesnya.</p></div></section></div>
      </div>
      <section className="panel report-preview locked"><div><div className="report-icon"><FileText/></div><span className="section-kicker">LAPORAN AKHIR</span><h2>Tersedia setelah QA selesai</h2><p>Ringkasan verdict, confidence level, dan PDF lengkap akan tampil di sini.</p></div><button className="button button-muted" disabled><LockKeyhole size={16}/> Belum tersedia</button></section>
    </div>
  </AppShell>;
}
