"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Bell, CheckCheck, ClipboardList, FileText, LayoutDashboard, LogOut, Settings, ShieldCheck, UserRound, X } from "lucide-react";
import { Logo } from "./logo";

export function AppShell({ children, area = "customer", active = "dashboard" }: { children: React.ReactNode; area?: "customer" | "admin"; active?: string }) {
  const [openMenu, setOpenMenu] = useState<"notifications" | "account" | null>(null);
  const router = useRouter();
  async function exitDemo() {
    if (area === "admin") await fetch("/api/admin/logout", { method: "POST" });
    setOpenMenu(null);
    router.push(area === "admin" ? "/admin/login" : "/");
    router.refresh();
  }
  const customer = [
    { key: "dashboard", label: "Ringkasan", href: "/dashboard", icon: LayoutDashboard },
    { key: "brief", label: "Brief saya", href: "/dashboard/brief", icon: ClipboardList },
    { key: "report", label: "Laporan", href: "/dashboard", icon: FileText },
  ];
  const admin = [
    { key: "queue", label: "Order aktif", href: "/admin", icon: LayoutDashboard },
    { key: "evidence", label: "Daftar bukti", href: "/admin/evidence", icon: FileText },
    { key: "qa", label: "Pemeriksaan mutu", href: "/admin/quality", icon: ShieldCheck },
  ];
  const links = area === "admin" ? admin : customer;
  return (
    <div className="app-frame">
      <aside className="sidebar">
        <Logo light />
        <div className="workspace-label">{area === "admin" ? "Workspace analis" : "Portal pelanggan"}</div>
        <nav className="side-nav">
          {links.map(({ key, label, href, icon: Icon }) => (
            <Link className={active === key ? "active" : ""} href={href} key={key}><Icon size={18} />{label}</Link>
          ))}
        </nav>
        <div className="side-foot">
          <Link href={area === "admin" ? "/admin/settings" : "/dashboard/settings"}><Settings size={18} /> Pengaturan</Link>
          <Link href="/"><LogOut size={18} /> Keluar demo</Link>
        </div>
      </aside>
      <main className="app-main">
        <header className="app-topbar">
          <div><span className="mobile-brand">V24</span><span className="crumb">VALIDASI24 / {area === "admin" ? "OPERATIONS" : "PROYEK SAYA"}</span></div>
          <div className="top-actions">
            <div className="top-menu-wrap">
              <button className="top-icon-button" aria-label="Buka notifikasi" aria-expanded={openMenu === "notifications"} onClick={() => setOpenMenu(openMenu === "notifications" ? null : "notifications")}><Bell size={18}/><span className="notification-dot"/></button>
              {openMenu === "notifications" && <div className="top-popover notification-popover">
                <div className="popover-head"><div><span className="section-kicker">NOTIFIKASI</span><h3>Pembaruan terbaru</h3></div><button aria-label="Tutup notifikasi" onClick={()=>setOpenMenu(null)}><X size={16}/></button></div>
                <div className="notification-list">
                  <Link href={area === "admin" ? "/admin/quality" : "/dashboard"} onClick={()=>setOpenMenu(null)}><span className="unread-dot"/><div><b>{area === "admin" ? "Pemeriksaan mutu belum selesai" : "Riset sumber publik sedang berjalan"}</b><p>{area === "admin" ? "Tiga pemeriksaan masih perlu diselesaikan." : "14 sumber sudah dicatat untuk laporan Anda."}</p><small>12 menit lalu</small></div></Link>
                  <Link href={area === "admin" ? "/admin/evidence" : "/dashboard"} onClick={()=>setOpenMenu(null)}><span/><div><b>{area === "admin" ? "Dua sumber perlu diperiksa" : "Pembayaran telah dikonfirmasi"}</b><p>{area === "admin" ? "Tautan sumber tidak dapat diakses ulang." : "SLA 24 jam sudah dimulai."}</p><small>2 jam lalu</small></div></Link>
                </div>
                <button className="mark-read" onClick={()=>setOpenMenu(null)}><CheckCheck size={15}/> Tandai semua sudah dibaca</button>
              </div>}
            </div>
            <div className="top-menu-wrap">
              <button className="avatar" aria-label="Buka menu akun" aria-expanded={openMenu === "account"} onClick={() => setOpenMenu(openMenu === "account" ? null : "account")}>SA</button>
              {openMenu === "account" && <div className="top-popover account-popover">
                <div className="account-summary"><span className="avatar large">SA</span><div><b>Satria Adi</b><small>{area === "admin" ? "Lead analyst" : "Pelanggan"}</small></div></div>
                <nav><Link href={area === "admin" ? "/admin/settings" : "/dashboard/settings"} onClick={()=>setOpenMenu(null)}><UserRound size={16}/> Profil dan pengaturan</Link><button type="button" onClick={exitDemo}><LogOut size={16}/> Keluar dari demo</button></nav>
              </div>}
            </div>
          </div>
        </header>
        {children}
      </main>
    </div>
  );
}
