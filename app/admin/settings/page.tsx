"use client";

import { useState } from "react";
import { Bell, Check, Clock3, Save, ShieldCheck, UserRound } from "lucide-react";
import { AppShell } from "@/components/app-shell";

export default function AdminSettingsPage() {
  const [saved, setSaved] = useState(false);
  const [email, setEmail] = useState(true);
  const [deadline, setDeadline] = useState(true);

  function saveSettings(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaved(true);
    window.setTimeout(() => setSaved(false), 2500);
  }

  return (
    <AppShell area="admin">
      <div className="app-content settings-content">
        <div className="page-title">
          <div>
            <span className="section-kicker">WORKSPACE / PENGATURAN</span>
            <h1>Pengaturan operasional</h1>
            <p>Atur identitas analis, kapasitas kerja, SLA, dan notifikasi internal.</p>
          </div>
        </div>

        <form className="settings-grid" onSubmit={saveSettings}>
          <div className="settings-stack">
            <section className="panel settings-panel">
              <div className="settings-heading">
                <div className="icon-box"><UserRound size={19} /></div>
                <div><span className="section-kicker">PROFIL ANALIS</span><h2>Identitas workspace</h2></div>
              </div>
              <div className="settings-fields two-columns">
                <label>Nama lengkap<input defaultValue="Satria Adi" /></label>
                <label>Peran<input defaultValue="Lead analyst" /></label>
                <label>Email operasional<input type="email" defaultValue="satria@validasi24.id" /></label>
                <label>Zona waktu<select defaultValue="wib"><option value="wib">WIB — Asia/Jakarta</option><option value="wita">WITA — Asia/Makassar</option><option value="wit">WIT — Asia/Jayapura</option></select></label>
              </div>
            </section>

            <section className="panel settings-panel">
              <div className="settings-heading">
                <div className="icon-box"><Clock3 size={19} /></div>
                <div><span className="section-kicker">SLA & KAPASITAS</span><h2>Batas kerja harian</h2></div>
              </div>
              <div className="settings-fields two-columns">
                <label>Kapasitas laporan per hari<input type="number" min="1" max="5" defaultValue="1" /></label>
                <label>Durasi SLA standar<select defaultValue="24"><option value="24">24 jam</option><option value="48">48 jam</option><option value="72">72 jam</option></select></label>
                <label>Jam operasional mulai<input type="time" defaultValue="09:00" /></label>
                <label>Jam operasional selesai<input type="time" defaultValue="18:00" /></label>
              </div>
              <div className="settings-note"><ShieldCheck size={17}/><p>SLA tetap dimulai hanya setelah brief lengkap dan pembayaran terkonfirmasi.</p></div>
            </section>

            <section className="panel settings-panel">
              <div className="settings-heading">
                <div className="icon-box"><Bell size={19} /></div>
                <div><span className="section-kicker">NOTIFIKASI</span><h2>Peringatan operasional</h2></div>
              </div>
              <div className="toggle-list">
                <label><div><b>Email untuk order baru</b><span>Kirim email ketika brief lengkap masuk ke antrean.</span></div><input type="checkbox" checked={email} onChange={(e)=>setEmail(e.target.checked)} /></label>
                <label><div><b>Peringatan deadline</b><span>Berikan peringatan ketika sisa SLA kurang dari empat jam.</span></div><input type="checkbox" checked={deadline} onChange={(e)=>setDeadline(e.target.checked)} /></label>
              </div>
            </section>
          </div>

          <aside className="settings-summary panel">
            <span className="section-kicker">RINGKASAN</span>
            <h2>Workspace aktif</h2>
            <dl><div><dt>Kapasitas</dt><dd>1 laporan/hari</dd></div><div><dt>SLA standar</dt><dd>24 jam</dd></div><div><dt>Zona waktu</dt><dd>WIB</dd></div><div><dt>Notifikasi</dt><dd>{email || deadline ? "Aktif" : "Nonaktif"}</dd></div></dl>
            <button type="submit" className="button button-ink full"><Save size={16}/>{saved ? "Pengaturan tersimpan" : "Simpan pengaturan"}</button>
            {saved && <div className="save-confirmation" role="status"><Check size={15}/> Perubahan tersimpan pada demo ini.</div>}
            <p>Versi demo menyimpan perubahan selama halaman masih terbuka. Penyimpanan permanen memerlukan database.</p>
          </aside>
        </form>
      </div>
    </AppShell>
  );
}
