"use client";

import { useState } from "react";
import { Bell, Check, LockKeyhole, Mail, Save, UserRound } from "lucide-react";
import { AppShell } from "@/components/app-shell";

export default function CustomerSettingsPage() {
  const [saved, setSaved] = useState(false);
  const [reportUpdates, setReportUpdates] = useState(true);
  const [deadlineUpdates, setDeadlineUpdates] = useState(true);
  const [marketing, setMarketing] = useState(false);

  function saveSettings(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaved(true);
    window.setTimeout(() => setSaved(false), 2500);
  }

  return (
    <AppShell active="settings">
      <div className="app-content settings-content customer-settings">
        <div className="page-title"><div><span className="section-kicker">AKUN / PENGATURAN</span><h1>Pengaturan pelanggan</h1><p>Kelola profil, kontak, notifikasi proyek, dan preferensi privasi.</p></div></div>
        <form className="settings-grid" onSubmit={saveSettings}>
          <div className="settings-stack">
            <section className="panel settings-panel">
              <div className="settings-heading"><div className="icon-box"><UserRound size={19}/></div><div><span className="section-kicker">PROFIL</span><h2>Informasi akun</h2></div></div>
              <div className="settings-fields two-columns"><label>Nama lengkap<input defaultValue="Satria Adi"/></label><label>Nama usaha atau merek<input defaultValue="Superaset"/></label><label>Alamat email<input type="email" defaultValue="satria@example.com"/></label><label>Nomor WhatsApp<input type="tel" defaultValue="+62 812 3456 7890"/></label></div>
            </section>
            <section className="panel settings-panel">
              <div className="settings-heading"><div className="icon-box"><Bell size={19}/></div><div><span className="section-kicker">NOTIFIKASI</span><h2>Pembaruan yang ingin diterima</h2></div></div>
              <div className="toggle-list"><label><div><b>Perubahan status laporan</b><span>Kirim email saat riset, analisis, pemeriksaan, atau laporan selesai.</span></div><input type="checkbox" checked={reportUpdates} onChange={(e)=>setReportUpdates(e.target.checked)}/></label><label><div><b>Pengingat target pengiriman</b><span>Kirim pemberitahuan ketika laporan mendekati waktu pengiriman.</span></div><input type="checkbox" checked={deadlineUpdates} onChange={(e)=>setDeadlineUpdates(e.target.checked)}/></label><label><div><b>Informasi produk dan penawaran</b><span>Terima kabar mengenai layanan baru Validasi24.</span></div><input type="checkbox" checked={marketing} onChange={(e)=>setMarketing(e.target.checked)}/></label></div>
            </section>
            <section className="panel settings-panel privacy-settings">
              <div className="settings-heading"><div className="icon-box"><LockKeyhole size={19}/></div><div><span className="section-kicker">PRIVASI</span><h2>Penggunaan data brief</h2></div></div>
              <div className="privacy-copy"><p>Brief dan laporan hanya dapat dilihat oleh Anda, analis yang ditugaskan, dan admin pemeriksaan mutu.</p><label className="check-label"><input type="checkbox"/><span>Izinkan cuplikan laporan yang sudah dianonimkan digunakan sebagai contoh portofolio.</span></label></div>
            </section>
          </div>
          <aside className="settings-summary panel"><Mail size={22}/><span className="section-kicker">RINGKASAN AKUN</span><h2>Satria Adi</h2><dl><div><dt>Status akun</dt><dd>Aktif</dd></div><div><dt>Proyek aktif</dt><dd>1 laporan</dd></div><div><dt>Notifikasi laporan</dt><dd>{reportUpdates ? "Aktif" : "Nonaktif"}</dd></div><div><dt>Zona waktu</dt><dd>WIB</dd></div></dl><button type="submit" className="button button-ink full"><Save size={16}/>{saved ? "Pengaturan tersimpan" : "Simpan pengaturan"}</button>{saved&&<div className="save-confirmation" role="status"><Check size={15}/> Perubahan berhasil disimpan.</div>}<p>Versi demo menyimpan perubahan selama halaman masih terbuka. Penyimpanan permanen memerlukan database.</p></aside>
        </form>
      </div>
    </AppShell>
  );
}
