# PRD — Validasi Produk Digital 24 Jam

Status: Draft untuk pilot
Versi: 1.0
Platform: Web app, Next.js App Router
Bahasa utama: Indonesia
Sumber: `Riset_Validasi_Layanan_Produk_Digital_Indonesia_2026_v2.md`

## 1. Ringkasan produk

Validasi Produk Digital 24 Jam adalah layanan berbasis web untuk membantu kreator dan penjual produk digital mengambil keputusan **GO, REVISE, atau NO-GO** sebelum menghabiskan waktu membuat produk.

Web app tidak diposisikan sebagai generator riset AI instan. Produk adalah sistem pemesanan, pengumpulan brief, pelacakan SLA, penyusunan bukti, quality assurance, dan pengiriman *decision report* yang ditinjau manusia. AI dapat digunakan di belakang proses, tetapi setiap keluaran penting harus memiliki sumber, label bukti, dan pemeriksaan manusia.

### Nilai utama

> Kirim satu ide produk. Dalam 24 jam setelah brief dinyatakan lengkap, dapatkan peta niche, bukti permintaan, benchmark harga, gap kompetitor, dan rencana uji promosi—lengkap dengan sumber yang dapat diperiksa.

### Prinsip produk

- Keputusan lebih penting daripada banyaknya halaman.
- Fakta, estimasi, dan rekomendasi tidak boleh tercampur.
- Ketiadaan bukti harus ditampilkan sebagai `insufficient evidence`, bukan diubah menjadi klaim positif.
- SLA 24 jam dimulai hanya setelah brief lengkap dan pembayaran terkonfirmasi.
- Riset mengurangi ketidakpastian; tidak menjamin penjualan.
- Pilot harus menguji pembayaran nyata dan waktu produksi, bukan vanity metrics.

## 2. Masalah yang diselesaikan

Kreator sering:

- takut membuat produk yang tidak dibutuhkan;
- bingung memilih niche dan audiens;
- tidak mengetahui harga yang layak;
- tidak tahu cara membedakan produk dari kompetitor;
- kewalahan memilah sinyal pasar;
- tidak percaya pada jawaban AI generik tanpa sumber.

Alternatif yang ada memiliki kelemahan berbeda: freelancer murah tidak selalu konsisten, konsultasi tradisional lebih lambat/mahal, sedangkan validator AI mudah menghasilkan analisis generik dan kurang kontekstual untuk Indonesia.

## 3. Tujuan dan non-tujuan

### Tujuan pilot

1. Memperoleh minimal 10 prospek relevan.
2. Memperoleh minimal 3 brief lengkap.
3. Menghasilkan 2–3 transaksi berbayar dari maksimal 10 pelanggan beta.
4. Mengirim laporan sesuai SLA dengan kualitas yang dapat diaudit.
5. Mendapatkan 2 testimonial dan satu sampel laporan anonim.
6. Mengukur waktu kerja per tahap, jumlah revisi, dan bagian laporan yang paling bernilai.

### Non-tujuan MVP

- Bukan SaaS validator ide yang sepenuhnya otomatis.
- Bukan marketplace freelancer.
- Bukan platform survei atau wawancara pelanggan.
- Bukan editor laporan kompleks seperti Notion/Google Docs.
- Bukan jaminan bahwa ide akan menghasilkan penjualan.
- Belum mendukung langganan, multi-seat client, API publik, atau aplikasi mobile native.

## 4. Pengguna dan peran

### Pelanggan utama

Kreator, penjual produk digital, pemilik audiens, dan UMKM digital yang memiliki satu ide tetapi memerlukan keputusan sebelum produksi atau peluncuran.

Kategori pilot yang diprioritaskan:

1. worksheet/printable yang sangat spesifik;
2. AI workflow kit: prompt + template + tutorial;
3. template Canva atau marketing-production kit berniche;
4. micro-SaaS workflow sempit sebagai eksperimen terbatas.

### Peran sistem

| Peran | Kemampuan utama |
|---|---|
| Visitor | Memahami layanan, melihat metodologi, paket, contoh, dan mengajukan pesanan |
| Customer | Mengisi brief, melengkapi data, melihat status, menerima laporan, meminta revisi minor |
| Analyst | Mengelola sumber, temuan, analisis, scoring, rekomendasi, dan draft laporan |
| Admin/QA | Memvalidasi brief/pembayaran, menetapkan analis, mengaktifkan SLA, QA, mengirim laporan |

Untuk pilot, `Analyst` dan `Admin/QA` boleh dijalankan oleh orang yang sama, tetapi aksi QA tetap dicatat.

## 5. Paket komersial

| Paket | Harga | Cakupan |
|---|---:|---|
| Beta | Rp399.000 | Satu ide, satu audiens, 5–8 kompetitor/substitusi, laporan 15–25 halaman, satu revisi minor; maksimal 10 pelanggan |
| Normal | Rp599.000 | Cakupan utama setelah beta selesai |
| Premium | Rp899.000 | Dua ide, hingga 12 kompetitor, matriks pemilihan, konsultasi 45 menit, prioritas 30 hari |

MVP diluncurkan hanya dengan paket Beta agar funnel dan kapasitas mudah diukur. Paket Normal dan Premium boleh ditampilkan sebagai “segera hadir” atau ditawarkan manual setelah proses beta stabil.

## 6. Workflow end-to-end

```text
Landing page
    ↓
Pilih paket Beta
    ↓
Buat akun / magic link
    ↓
Isi brief 10 pertanyaan + persetujuan disclaimer
    ↓
Kirim brief → status: Menunggu pemeriksaan
    ↓
Admin memeriksa kelengkapan
    ├─ Belum lengkap → Perlu dilengkapi → pelanggan memperbaiki
    └─ Lengkap → Menunggu pembayaran
                         ↓
                Pembayaran terkonfirmasi
                         ↓
                SLA 24 jam dimulai
                         ↓
     Riset → Analisis → Strategi → Penulisan → QA
                         ↓
                 Laporan tersedia
                         ↓
       Pelanggan unduh / baca ringkasan keputusan
                         ↓
          Terima atau ajukan 1 revisi minor
                         ↓
                    Selesai
```

### State pesanan

`DRAFT` → `SUBMITTED` → `NEEDS_INFO` atau `AWAITING_PAYMENT` → `PAID` → `RESEARCHING` → `ANALYZING` → `DRAFTING_REPORT` → `QA_REVIEW` → `DELIVERED` → `REVISION_REQUESTED` → `COMPLETED`

Aturan:

- SLA tidak aktif pada `DRAFT`, `SUBMITTED`, `NEEDS_INFO`, atau `AWAITING_PAYMENT`.
- `slaStartedAt` diisi hanya ketika brief lengkap dan pembayaran terkonfirmasi.
- Perubahan scope setelah SLA aktif harus disetujui admin; jika material, pesanan kembali ke tahap klarifikasi.
- SLA dapat menggunakan kategori pengecualian 48–72 jam untuk ide kompleks, tetapi harus disepakati sebelum pembayaran.

## 7. Ruang lingkup MVP

### A. Website publik

- Landing page dengan positioning, cara kerja, metodologi VALIDATE-24, paket beta, FAQ, disclaimer, dan CTA.
- Contoh dua halaman laporan yang dianonimkan.
- Penjelasan yang termasuk/tidak termasuk.
- Counter kuota beta yang dikelola admin; jangan menampilkan kelangkaan palsu.

### B. Autentikasi dan akun

- Login dengan email magic link.
- Profil minimal: nama, email, WhatsApp opsional.
- Role-based access untuk customer dan admin.

### C. Intake brief

Form bertahap dengan autosave:

1. Apa ide produk digital Anda?
2. Masalah apa yang ingin diselesaikan?
3. Siapa yang paling mungkin membeli?
4. Apakah Anda sudah memiliki audiens?
5. Di kanal mana audiens berada?
6. Berapa harga yang dibayangkan?
7. Siapa kompetitor yang sudah diketahui?
8. Apa pembeda yang sedang dipikirkan?
9. Kapan produk ingin diluncurkan?
10. Keputusan apa yang harus dijawab laporan?

Tambahan: kategori produk, URL relevan, upload lampiran, persetujuan ruang lingkup, dan disclaimer.

### D. Pembayaran

- MVP awal dapat memakai payment link/gateway hosted checkout.
- Webhook mengubah status pembayaran secara idempoten.
- Admin memiliki fallback verifikasi manual.
- Invoice/receipt dasar dikirim melalui email.

### E. Dashboard pelanggan

- Daftar pesanan dan status saat ini.
- Checklist brief yang masih kurang.
- Timeline proses tanpa menampilkan detail internal sensitif.
- Waktu target pengiriman setelah SLA aktif.
- Ringkasan verdict dan confidence level setelah pengiriman.
- Unduh laporan PDF dan daftar sumber.
- Form satu revisi minor dengan batas karakter dan keterangan scope.

### F. Workspace analis/admin

- Queue pesanan berdasarkan deadline dan status.
- Detail brief dan komunikasi klarifikasi.
- Aktivasi SLA dan assignment analis.
- Evidence ledger dengan URL, judul sumber, tanggal akses, kutipan/catatan, jenis bukti, strength, dan bagian laporan terkait.
- Temuan berlabel `FACT`, `ESTIMATE`, atau `RECOMMENDATION`.
- Confidence level: `LOW`, `MEDIUM`, `HIGH`, dengan alasan.
- Daftar kompetitor, harga, fitur, kelebihan/kekurangan, dan tanggal observasi.
- Scoring kelayakan dan verdict.
- Checklist QA wajib sebelum tombol “Kirim laporan” aktif.
- Upload PDF final; generator PDF otomatis dapat masuk tahap berikutnya.

### G. Notifikasi

- Email saat brief dikirim, perlu dilengkapi, pembayaran diterima, SLA dimulai, laporan dikirim, dan revisi selesai.
- WhatsApp belum wajib di MVP; gunakan tautan kontak manual bila perlu.

### H. Analytics pilot

- Event funnel: `landing_view`, `cta_clicked`, `brief_started`, `brief_submitted`, `payment_started`, `payment_success`, `report_delivered`, `revision_requested`, `testimonial_submitted`.
- Waktu aktual setiap tahap produksi.
- Conversion landing → brief → pembayaran.
- Ketepatan SLA, revisi per order, dan kepuasan pelanggan.

## 8. Struktur laporan dalam aplikasi

Laporan mengikuti modul, bukan dipaksa mencapai jumlah halaman:

1. Sampul, disclaimer, dan metodologi.
2. Executive summary dan pertanyaan keputusan.
3. Produk, target pelanggan, masalah, dan job-to-be-done.
4. Pemetaan niche serta sinyal permintaan.
5. Tren, konten, dan percakapan publik yang relevan.
6. Kompetitor langsung/tidak langsung, fitur, dan harga.
7. Gap pasar, positioning, dan value proposition.
8. Rekomendasi bentuk produk, harga, dan kanal.
9. Pre-launch serta eksperimen validasi.
10. Skor, confidence, verdict GO/REVISE/NO-GO.
11. Evidence ledger dan sumber.

Setiap temuan utama wajib memiliki label dan relasi ke minimal satu sumber atau alasan eksplisit mengapa sumber tidak tersedia.

## 9. User stories dan acceptance criteria

### US-01 — Mengirim brief

Sebagai pelanggan, saya ingin menyimpan dan mengirim brief agar tim dapat menilai apakah input saya sudah cukup.

Acceptance criteria:

- Form dapat disimpan sebagai draft.
- Field wajib divalidasi di client dan server.
- Setelah dikirim, pelanggan melihat status `Menunggu pemeriksaan`.
- Pelanggan tidak dapat mengubah brief yang sedang ditinjau tanpa membatalkan submission.

### US-02 — Memvalidasi brief dan SLA

Sebagai admin, saya ingin menandai brief lengkap agar SLA hanya dimulai pada kondisi yang disepakati.

Acceptance criteria:

- Admin dapat meminta informasi tambahan dengan catatan spesifik.
- Tombol aktivasi SLA tidak aktif sebelum brief lengkap dan pembayaran sukses.
- Sistem mencatat aktor, timestamp, deadline, dan perubahan status.

### US-03 — Menyusun evidence ledger

Sebagai analis, saya ingin menghubungkan temuan dengan sumber agar laporan dapat diperiksa.

Acceptance criteria:

- URL, tanggal akses, jenis bukti, dan strength wajib diisi.
- Sistem menolak URL invalid dan menandai duplikasi.
- Temuan dapat dikaitkan ke satu atau lebih evidence.
- Temuan tanpa evidence harus diberi alasan dan tidak boleh berlabel `FACT`.

### US-04 — Mengirim laporan

Sebagai QA, saya ingin memastikan checklist mutu selesai sebelum laporan dikirim.

Acceptance criteria:

- Semua item QA wajib tercentang atau memiliki alasan pengecualian.
- Laporan final harus memiliki verdict, confidence, disclaimer, dan sumber.
- Sistem menyimpan versi file, waktu pengiriman, serta pengirim.
- Pelanggan menerima notifikasi dan dapat mengunduh file melalui URL terotorisasi.

### US-05 — Revisi minor

Sebagai pelanggan, saya ingin meminta satu revisi minor agar kesalahan atau klarifikasi terbatas dapat diperbaiki.

Acceptance criteria:

- Hanya satu permintaan revisi tersedia untuk paket Beta.
- UI menjelaskan contoh revisi minor dan perubahan scope.
- Admin dapat menerima atau menandai permintaan sebagai perubahan scope.
- Semua versi laporan tetap tersimpan untuk audit internal.

## 10. Information architecture dan rute Next.js

```text
app/
├── (marketing)/
│   ├── page.tsx                    # Landing page
│   ├── metodologi/page.tsx
│   ├── contoh-laporan/page.tsx
│   ├── harga/page.tsx
│   └── faq/page.tsx
├── (auth)/
│   ├── masuk/page.tsx
│   └── verify/page.tsx
├── (customer)/dashboard/
│   ├── page.tsx                    # Daftar pesanan
│   └── orders/
│       ├── new/page.tsx            # Intake wizard
│       └── [orderId]/
│           ├── page.tsx            # Ringkasan dan timeline
│           ├── brief/page.tsx
│           ├── payment/page.tsx
│           └── report/page.tsx
├── admin/
│   ├── page.tsx                    # Operations dashboard
│   └── orders/[orderId]/
│       ├── page.tsx
│       ├── evidence/page.tsx
│       ├── competitors/page.tsx
│       ├── analysis/page.tsx
│       ├── report/page.tsx
│       └── qa/page.tsx
└── api/
    ├── payments/webhook/route.ts
    ├── uploads/route.ts
    └── reports/[reportId]/download/route.ts
```

Gunakan Server Components secara default. Client Components hanya untuk wizard interaktif, autosave, rich input, countdown, dan tabel yang memang memerlukan interaksi browser.

## 11. Arsitektur teknis

### Stack rekomendasi

- Next.js App Router + TypeScript.
- PostgreSQL + Prisma ORM.
- Auth.js atau provider magic-link setara.
- Zod untuk schema bersama form dan server action.
- React Hook Form untuk intake wizard.
- Object storage S3-compatible untuk lampiran dan PDF.
- Hosted payment gateway Indonesia yang memiliki webhook dan payment link.
- Email transactional provider.
- Tailwind CSS dengan komponen aksesibel; hindari dashboard generik tanpa identitas.
- Error monitoring dan product analytics yang menghormati privasi.

### Batas server

- Mutasi internal memakai Server Actions dengan pemeriksaan session dan role.
- Webhook memakai Route Handler, validasi signature, idempotency key, dan audit log.
- File private tidak menggunakan public bucket; download melalui signed URL berumur pendek.
- Pekerjaan yang berpotensi lama, seperti render PDF atau email retry, dijalankan melalui background job/queue.

### Environment

- `local`: database lokal dan gateway sandbox.
- `preview`: deployment per pull request dengan data dummy.
- `production`: database/storage terpisah, webhook production, backup aktif.

## 12. Model data awal

```text
User
- id, name, email, phone, role, createdAt

Order
- id, customerId, analystId, package, status
- priceAmount, paymentStatus
- briefCompletedAt, slaStartedAt, dueAt, deliveredAt
- verdict, confidenceLevel, createdAt, updatedAt

Brief
- id, orderId, productIdea, problem, audience, hasAudience
- audienceChannels, proposedPrice, competitors, differentiation
- launchTarget, decisionQuestion, productCategory, relevantUrls
- version, submittedAt

Evidence
- id, orderId, url, sourceTitle, accessedAt, excerpt, notes
- evidenceType, strength, createdBy, createdAt

Finding
- id, orderId, section, label, statement, confidenceLevel, rationale

FindingEvidence
- findingId, evidenceId

Competitor
- id, orderId, name, url, priceMin, priceMax, currency
- features, strengths, weaknesses, observedAt

Score
- id, orderId, factor, value, maxValue, rationale

Report
- id, orderId, version, fileKey, verdict, confidenceLevel
- summary, createdBy, deliveredAt

RevisionRequest
- id, orderId, message, status, adminNote, createdAt, resolvedAt

Payment
- id, orderId, provider, externalId, amount, status, paidAt

QaCheck
- id, orderId, key, passed, note, checkedBy, checkedAt

AuditLog
- id, orderId, actorId, action, metadata, createdAt
```

Gunakan enum untuk role, order status, payment status, finding label, evidence strength, confidence, verdict, dan revision status.

## 13. Desain pengalaman

### Arah visual

Produk harus terasa seperti meja keputusan dan berkas riset yang dapat diaudit—tenang, presisi, dan Indonesia-native—bukan landing page AI neon atau dashboard SaaS generik.

- **Palet:** Ink `#17211B`, Paper `#F7F5EE`, Forest `#24543A`, Amber `#C98719`, Signal red `#B84135`, Slate `#667069`.
- **Tipografi:** display editorial yang berwibawa untuk verdict; sans yang sangat terbaca untuk body; mono untuk URL, tanggal akses, skor, dan label evidence.
- **Signature:** “decision rail”, garis vertikal yang memperlihatkan perjalanan bukti hingga verdict; tiap simpul hanya aktif setelah prasyaratnya terpenuhi.
- **Motion:** satu transisi status yang terarah; hormati `prefers-reduced-motion`.
- **Aksesibilitas:** WCAG AA, fokus keyboard terlihat, error per field, label bukan warna saja, tabel responsif.

### Copy status pelanggan

Gunakan bahasa yang menjelaskan tindakan berikutnya:

- `Perlu dilengkapi` — “Lengkapi 2 jawaban agar brief dapat diperiksa kembali.”
- `SLA berjalan` — “Brief dan pembayaran telah terkonfirmasi. Target pengiriman: 16 Juli 2026, 14.30 WIB.”
- `Bukti terbatas` — “Kami belum menemukan bukti publik yang cukup untuk menyimpulkan permintaan.”
- `Laporan tersedia` — “Laporan siap. Baca ringkasan keputusan atau unduh laporan lengkap.”

## 14. Kebutuhan nonfungsional

- Mobile-first untuk customer; desktop-first tetapi responsif untuk workspace analis.
- LCP halaman publik target ≤2,5 detik pada koneksi seluler wajar.
- Semua mutasi penting memiliki audit log.
- Timezone bisnis disimpan sebagai UTC dan ditampilkan dalam WIB.
- Rate limit login, form publik, upload, dan webhook.
- Validasi MIME/ukuran file serta malware scanning bila upload dibuka ke publik.
- Enkripsi in transit dan at rest dari provider infrastruktur.
- Backup database harian dan prosedur restore yang diuji.
- Retensi dokumen serta mekanisme penghapusan akun/data ditentukan sebelum production.
- Jangan mengirim isi brief sensitif ke model AI tanpa persetujuan dan kebijakan pemrosesan yang jelas.

## 15. QA laporan

Sebelum pengiriman, sistem wajib memeriksa:

- pertanyaan keputusan jelas;
- hanya satu ide dan target utama untuk paket Beta;
- angka memiliki sumber dan tanggal;
- fakta dipisahkan dari estimasi/rekomendasi;
- keterbatasan disebutkan;
- harga dan minimal lima kompetitor/substitusi diperiksa;
- ada bukti masalah, hipotesis willingness-to-pay, dan eksperimen validasi;
- verdict dan confidence memiliki alasan;
- semua tautan dapat diakses saat QA atau diberi catatan;
- tidak ada jaminan penjualan.

## 16. Metrik keberhasilan

### North-star pilot

Jumlah laporan berbayar yang dikirim tepat waktu dan dinilai membantu pelanggan mengambil keputusan.

### Funnel

- Landing → mulai brief.
- Mulai brief → brief lengkap.
- Brief lengkap → pembayaran.
- Pembayaran → laporan terkirim tepat waktu.

### Operasional

- Median durasi tiap tahap SOP.
- Persentase laporan terkirim sebelum `dueAt`.
- Evidence per temuan penting.
- Persentase laporan dengan revisi.
- Jumlah scope dispute dan webhook/payment failure.

### Outcome pelanggan

- Pelanggan menyatakan keputusan menjadi lebih jelas.
- Transparansi/sumber disebut sebagai alasan percaya.
- Kesediaan memberi testimonial atau membeli validasi ulang.

Klik, page views, atau jumlah akun bukan bukti validasi layanan tanpa brief lengkap dan pembayaran.

## 17. Roadmap implementasi

### Fase 0 — Keputusan produk (2–3 hari)

- Finalisasi scope Beta dan definisi revisi minor.
- Pilih gateway pembayaran, email, storage, dan kebijakan privasi.
- Siapkan satu contoh laporan anonim dan QA checklist final.
- Tetapkan apakah laporan MVP diunggah sebagai PDF manual.

### Fase 1 — Foundation (minggu 1)

- Bootstrap Next.js, database, auth, role, design tokens, monitoring.
- Model `User`, `Order`, `Brief`, `Payment`, `AuditLog`.
- CI: typecheck, lint, unit test, build.

Exit: pengguna dapat login dan membuat draft order secara aman.

### Fase 2 — Funnel pelanggan (minggu 2)

- Landing page, pricing beta, intake wizard, autosave, upload.
- Dashboard dan state `SUBMITTED`/`NEEDS_INFO`.
- Email submission dan permintaan kelengkapan.

Exit: brief lengkap dapat masuk queue admin.

### Fase 3 — Pembayaran dan SLA (minggu 3)

- Hosted checkout/payment link, webhook, idempotency.
- Aktivasi SLA, deadline WIB, customer timeline, notifikasi.
- Admin queue berdasarkan deadline.

Exit: transaksi sandbox bergerak dari brief lengkap ke SLA aktif tanpa perubahan manual database.

### Fase 4 — Workspace riset dan delivery (minggu 4)

- Evidence ledger, findings, competitor table, scoring, verdict.
- QA checklist, upload/versioning PDF, signed download.
- Revisi minor dan audit log.

Exit: satu order dummy dapat diselesaikan end-to-end.

### Fase 5 — Pilot dan hardening (minggu 5)

- Uji akses role, webhook replay, file privacy, mobile, accessibility.
- Seed/demo data, runbook operasional, backup/restore check.
- Soft launch kepada prospek terbatas.

Exit: siap menerima maksimal satu laporan per analis per hari dan maksimal 10 pelanggan beta.

### Setelah bukti pilot

Hanya dibangun jika metrik pilot mendukung:

- editor laporan modular dan render PDF otomatis;
- integrasi AI untuk ekstraksi/ringkasan dengan human approval;
- konsultasi premium dan penjadwalan;
- recurring competitor monitoring;
- validasi ulang 30 hari;
- WhatsApp automation;
- kolaborasi multi-analyst.

## 18. Testing strategy

- Unit: schema brief, state transition, SLA calculation, scoring, permission.
- Integration: webhook signature/idempotency, upload authorization, email job.
- E2E: daftar → brief → klarifikasi → bayar → SLA → laporan → revisi.
- Security: horizontal access antar-customer, escalation role, signed URL expiry.
- Accessibility: keyboard flow intake, screen reader labels, contrast, status nonwarna.
- Operational drill: payment webhook terlambat, sumber mati, deadline lewat, file salah versi.

## 19. Risiko dan keputusan objektif

| Risiko | Dampak | Mitigasi produk |
|---|---|---|
| Belum ada bukti willingness-to-pay aktual | Tinggi | Bangun concierge MVP dan payment funnel terlebih dahulu |
| SLA 24 jam terlalu berat | Tinggi | Satu laporan/analis/hari, intake ketat, deadline eksplisit, pengecualian kategori kompleks |
| Output dianggap AI generik | Tinggi | Evidence ledger, label temuan, confidence, human review, audit trail |
| Scope creep | Tinggi | Paket satu ide/satu audiens, definisi revisi minor, approval perubahan scope |
| Data publik tidak cukup | Sedang | Status insufficient evidence dan rekomendasi tes primer |
| Perang harga | Sedang | Tampilkan metodologi, keputusan, bukti, dan contoh; jangan menjual “laporan lengkap” generik |
| Kebocoran ide/brief | Tinggi | Private storage, least privilege, retention policy, consent AI |

## 20. Keputusan yang masih perlu dikunci

1. Gateway pembayaran dan mekanisme refund/cancellation.
2. Apakah pembayaran dilakukan sebelum atau setelah admin menyatakan brief lengkap. Rekomendasi: setelah brief lengkap agar SLA dan scope tidak ambigu.
3. Definisi tertulis revisi minor versus perubahan scope.
4. Format produksi laporan MVP: template dokumen + upload PDF atau editor internal.
5. Durasi akses pelanggan dan retensi file/brief.
6. Siapa yang boleh melihat brief dan apakah data boleh diproses oleh penyedia AI.
7. Aturan SLA untuk akhir pekan, hari libur, dan pembayaran di luar jam operasional.

## 21. Definition of done MVP

MVP dianggap selesai bila:

- satu customer baru dapat menjalani seluruh alur tanpa manipulasi database;
- brief yang belum lengkap tidak dapat mengaktifkan SLA;
- pembayaran webhook aman dan idempoten;
- admin dapat menyusun ledger bukti dan menyelesaikan checklist QA;
- hanya pemilik pesanan dan admin berwenang yang dapat membaca brief/laporan;
- PDF final berversi dapat dikirim dan diunduh secara privat;
- seluruh perubahan status penting tercatat;
- alur utama lolos E2E, aksesibilitas dasar, security check, dan build production;
- analytics dapat menjawab berapa brief lengkap, pembayaran, waktu produksi, ketepatan SLA, serta revisi.
