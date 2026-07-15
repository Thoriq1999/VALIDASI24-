import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check, CircleCheck, Clock3, FileCheck2, SearchCheck, ShieldCheck } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { Logo } from "@/components/logo";

const stages = [
  ["V", "Verify the problem", "Temukan bukti masalah nyata, bukan asumsi."],
  ["A", "Audience mapping", "Petakan siapa yang membeli dan kapan."],
  ["L", "Landscape scan", "Bandingkan kompetitor dan produk substitusi."],
  ["I", "Interest signals", "Baca sinyal pencarian, konten, dan pasar."],
  ["D", "Demand hypothesis", "Uji logika harga dan kemauan membayar."],
  ["A", "Advantage design", "Rancang pembeda yang dapat dipahami."],
  ["T", "Test plan", "Buat eksperimen pre-order atau waitlist."],
  ["E", "Executive verdict", "Ambil keputusan GO, REVISE, atau NO-GO."],
];

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className="hero shell">
          <div className="hero-copy">
            <div className="eyebrow"><span /> Decision report untuk produk digital</div>
            <h1>Jangan buat produknya <em>sebelum tahu</em> siapa yang akan membeli.</h1>
            <p className="lead">Dalam 24 jam, dapatkan peta niche, bukti permintaan, benchmark harga, dan rencana uji—dengan sumber publik yang dapat Anda periksa sendiri.</p>
            <div className="hero-actions">
              <Link href="/dashboard/brief" className="button button-amber">Validasi ide saya <ArrowRight size={18} /></Link>
              <a href="#hasil" className="text-link">Lihat isi laporan <ArrowUpRight size={16} /></a>
            </div>
            <div className="trust-line"><span><CircleCheck size={16}/> Human-reviewed</span><span><CircleCheck size={16}/> Sumber transparan</span><span><CircleCheck size={16}/> Tanpa janji penjualan</span></div>
          </div>
          <div className="verdict-card-wrap" aria-label="Contoh ringkasan keputusan">
            <div className="paper-tab">CONTOH / 01</div>
            <div className="verdict-card">
              <div className="report-top"><span>EXECUTIVE VERDICT</span><span>15 JUL 2026</span></div>
              <div className="verdict-main"><div><small>KEPUTUSAN</small><strong>REVISE</strong></div><div className="score-ring"><span>68</span><small>/100</small></div></div>
              <p>Masalah terbukti, tetapi target terlalu luas dan harga belum sebanding dengan alternatif gratis.</p>
              <div className="evidence-bars"><span style={{width:"88%"}}/><span style={{width:"68%"}}/><span style={{width:"42%"}}/></div>
              <div className="report-facts"><div><b>14</b><span>sumber</span></div><div><b>7</b><span>kompetitor</span></div><div><b>3</b><span>uji lanjut</span></div></div>
              <div className="stamp">BUKTI<br/>TERBATAS</div>
            </div>
          </div>
        </section>

        <section className="signal-band">
          <div className="shell signal-grid"><p>Bukan daftar ide generik.<br/><strong>Ini dasar untuk memutuskan.</strong></p>{[["FAKTA","Tersambung ke sumber"],["ESTIMASI","Asumsi disebutkan"],["REKOMENDASI","Tindakan berikutnya"]].map(([a,b])=><div key={a}><span>{a}</span><b>{b}</b></div>)}</div>
        </section>

        <section className="section shell" id="hasil">
          <div className="section-head"><div><span className="section-kicker">HASIL YANG ANDA TERIMA</span><h2>Dari pertanyaan mentah,<br/>menjadi keputusan yang jelas.</h2></div><p>Laporan tidak dipanjangkan demi jumlah halaman. Setiap bagian menjawab keputusan yang perlu Anda ambil sebelum produksi.</p></div>
          <div className="deliverables">
            <article className="featured-deliverable"><div className="icon-box"><SearchCheck/></div><span>01 / EVIDENCE</span><h3>Bukti permintaan yang dapat ditelusuri</h3><p>Jejak sumber, tanggal akses, kekuatan bukti, dan konteks—bukan sekadar ringkasan dari AI.</p><div className="mini-ledger"><span>Google Trends <i>MEDIUM</i></span><span>Marketplace review <i>HIGH</i></span><span>Diskusi publik <i>MEDIUM</i></span></div></article>
            <article><div className="icon-box"><FileCheck2/></div><span>02 / MARKET MAP</span><h3>Niche, kompetitor, dan benchmark harga</h3><p>Kenali posisi produk Anda dibanding pilihan yang sudah digunakan calon pembeli.</p></article>
            <article><div className="icon-box"><ShieldCheck/></div><span>03 / ACTION</span><h3>Verdict dan rencana uji 7 hari</h3><p>GO, REVISE, atau NO-GO—beserta langkah kecil untuk menguji asumsi terlemah.</p></article>
          </div>
        </section>

        <section className="method-section" id="metode">
          <div className="shell method-grid"><div className="method-intro"><span className="section-kicker light">VALIDATE-24 FRAMEWORK</span><h2>Delapan tahap.<br/>Satu keputusan.</h2><p>Angka 24 adalah SLA kerja setelah brief lengkap—bukan klaim bahwa seluruh pasar dapat diketahui secara sempurna.</p><Link href="/dashboard" className="button button-outline-light">Lihat alur di dashboard <ArrowRight size={17}/></Link></div><div className="method-rail">{stages.map(([letter,title,desc],i)=><div className="rail-item" key={title}><span className="rail-letter">{letter}</span><div><small>TAHAP {String(i+1).padStart(2,"0")}</small><h3>{title}</h3><p>{desc}</p></div></div>)}</div></div>
        </section>

        <section className="section shell price-section" id="harga">
          <div className="price-copy"><span className="section-kicker">PILOT TERKONTROL</span><h2>Satu ide.<br/>Satu keputusan penting.</h2><p>Kami membatasi satu laporan per analis per hari agar kecepatan tidak mengorbankan pemeriksaan sumber.</p><div className="capacity"><Clock3/><div><b>Kuota beta: 10 pelanggan</b><span>SLA dimulai setelah brief lengkap dan pembayaran terkonfirmasi.</span></div></div></div>
          <div className="price-card"><div className="beta-label">PAKET BETA</div><div className="price"><small>Rp</small><strong>399</strong><span>.000</span></div><p>Untuk satu ide produk digital dan satu target pasar utama.</p><ul>{["Laporan keputusan 15–25 halaman","Analisis 5–8 kompetitor/substitusi","Evidence ledger dan confidence level","Rencana peluncuran dan uji 7 hari","Satu revisi minor"].map(x=><li key={x}><Check size={17}/>{x}</li>)}</ul><Link href="/dashboard/brief" className="button button-ink full">Mulai isi brief <ArrowRight size={18}/></Link><small className="disclaimer">Riset mengurangi ketidakpastian, tetapi tidak menjamin penjualan.</small></div>
        </section>
      </main>
      <footer><div className="shell footer-grid"><Logo light/><p>Decision report untuk produk digital Indonesia.</p><span>© 2026 VALIDASI24</span></div></footer>
    </>
  );
}
