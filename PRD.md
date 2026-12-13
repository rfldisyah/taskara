# Product Requirements Document (PRD): Taskara

**Tagline:** *"Taskara: Kerja tertata, hidup lebih ringan."*
**Versi:** 2.1 (Laravel 13 + TypeScript)
**Model Produk:** Gratis sepenuhnya (tanpa paket berbayar)
**Platform:** Website + Progressive Web App (PWA) yang bisa diinstal
**Arsitektur:** Monorepo (Laravel 13 + React 19 + Inertia.js v3 + TypeScript + Vite)
**Pemilik Produk:** RJ Refaldi Julidinsyah

---

## 1. Ringkasan Produk

**Taskara** adalah aplikasi manajemen tugas pribadi yang hangat, cepat, dan menyenangkan dipakai setiap hari. Fokus utamanya adalah **mencatat tugas secepat mungkin**, **tahu apa yang harus dikerjakan hari ini**, dan **merasa puas saat menyelesaikannya**. Taskara bisa dipakai di browser maupun diinstal sebagai aplikasi (PWA) di ponsel dan desktop, serta tetap berfungsi tanpa internet.

Pembeda Taskara dari task manager lain:

1. **Quick capture bahasa natural Indonesia**: ketik "review desain besok jam 3 !tinggi #kerja" dan tugas langsung terbentuk lengkap.
2. **Kara, maskot pendamping** yang bereaksi terhadap progres harian pengguna.
3. **Tampilan Warm Tactile Minimalism**: krem hangat, outline tegas, kartu bertepi membulat, dan nuansa bento.
4. **Offline-first**: mencatat tugas di mana saja, otomatis tersinkronisasi saat online.
5. **Gratis tanpa batasan buatan**: tidak ada paywall, tidak ada iklan.

---

## 2. Latar Belakang & Masalah

| Masalah pengguna | Bagaimana Taskara menjawabnya |
| :--- | :--- |
| Aplikasi to-do terasa kaku dan membosankan sehingga ditinggalkan | Visual hangat, maskot, momen selesai yang memuaskan |
| Mencatat tugas butuh terlalu banyak klik | Quick capture satu kolom dengan bahasa natural |
| Tidak tahu harus mulai dari mana | Halaman "Hari Ini" yang menyaring hanya yang relevan |
| Aplikasi mati saat sinyal buruk | PWA offline-first dengan antrean sinkronisasi |
| Fitur terlalu banyak dan rumit untuk kebutuhan pribadi | Inti sederhana: tugas, proyek, tenggat, prioritas |

---

## 3. Tujuan & Non-Tujuan

### 3.1 Tujuan
- **G1.** Pengguna baru bisa membuat tugas pertama dalam **< 60 detik** sejak membuka aplikasi.
- **G2.** Mencatat satu tugas lewat quick capture memakan **< 5 detik**.
- **G3.** Aplikasi bisa **diinstal** dan **dibuka offline** dengan seluruh data tugas tetap terbaca dan bisa diedit.
- **G4.** Retensi hari ke-7 ≥ 30% dan hari ke-30 ≥ 15% pada 3 bulan pertama setelah peluncuran.
- **G5.** Skor Lighthouse ≥ 90 untuk Performance, Accessibility, Best Practices, SEO, dan PWA pada halaman publik.
- **G6.** Biaya operasional bulanan tetap rendah (target ≤ Rp150.000/bulan di fase awal).

### 3.2 Non-Tujuan (di luar cakupan v2)
- Paket berbayar, billing, langganan, dan pembatasan fitur berdasarkan paket.
- Iklan atau penjualan data pengguna.
- Aplikasi native (iOS/Android) terpisah. PWA sudah cukup.
- Kolaborasi tim real-time (dipertimbangkan setelah produk terbukti dipakai, lihat Fase 4).
- Integrasi pihak ketiga (Google Calendar, Slack, dll.) di MVP.
- Fitur AI generatif.

> **Keberlanjutan:** karena gratis, biaya ditanggung pemilik. Opsi dukungan sukarela (misalnya tombol Trakteer/Saweria di halaman "Tentang") boleh ditambahkan tanpa membuka fitur apa pun yang terkunci.

---

## 4. Target Pengguna

### 4.1 Persona Utama (Individu)
| Persona | Kebutuhan | Fitur kunci |
| :--- | :--- | :--- |
| **Mahasiswa** (Dina, 20) | Tugas kuliah, deadline, jadwal belajar | Hari Ini, tenggat, quick capture, reminder |
| **Freelancer / Pekerja** (Raka, 27) | Banyak proyek klien berbeda | Proyek berwarna, Kanban, label, prioritas |
| **Pelajar produktivitas** (Sari, 24) | Kebiasaan harian dan fokus | Mode Fokus, streak, rekap mingguan |

### 4.2 Peran Sistem
| Peran | Deskripsi |
| :--- | :--- |
| **Tamu (Guest)** | Mengakses landing page, mencoba mini-playground, masuk lewat sandbox demo |
| **Pengguna Terdaftar** | Memiliki ruang kerja pribadi, semua fitur tersedia |
| **Admin Sistem** | Pemilik produk; mengakses panel internal (statistik agregat, moderasi, umpan balik) |

> Peran *workspace admin/member* untuk tim ditunda ke Fase 4.

---

## 5. Prinsip Produk

1. **Cepat di atas segalanya.** Setiap interaksi harian harus terasa instan (optimistic UI).
2. **Sedikit tapi bagus.** Lebih baik 10 fitur yang halus daripada 30 fitur setengah jadi.
3. **Hangat, bukan kaku.** Bahasa, warna, dan animasi harus terasa ramah.
4. **Data milik pengguna.** Bisa diekspor dan dihapus kapan saja.
5. **Selalu bisa dipakai.** Offline bukan fitur tambahan, tetapi perilaku bawaan.

---

## 6. Alur Pengguna Utama (User Flows)

### 6.1 Pengunjung → Pengguna
1. Buka landing page → melihat hero + mini-playground.
2. Mencoba menggeser kartu di playground (tersimpan lokal, tanpa server).
3. Klik **Mulai Gratis** (daftar) atau **Coba Demo Instan** (sandbox).
4. Daftar via email atau Google → verifikasi email → onboarding.

### 6.2 Onboarding 3 Langkah bersama Kara
1. **"Taskara mau kamu pakai untuk apa?"** → Kuliah / Kerja / Pribadi (menentukan proyek awal dan contoh tugas).
2. **"Pilih warna favoritmu"** → memilih aksen tema (Mint (default), Peach, Lavender, Pink, Sky).
3. **"Tulis tugas pertamamu"** → langsung memakai quick capture; tugas muncul di Hari Ini dengan animasi dan reaksi Kara.

Pengguna dapat melewati langkah mana pun. Tidak ada tur panjang.

### 6.3 Rutinitas Harian
1. Buka app → **Hari Ini** menampilkan sapaan, strip tanggal, dan tugas hari ini.
2. Tekan `+` atau `Ctrl/Cmd + K` → ketik kalimat natural → Enter.
3. Centang tugas selesai → ring terisi, confetti kecil, Kara bereaksi.
4. Malam hari: reminder lembut "Tersisa 2 tugas hari ini".

### 6.4 Mode Fokus
Pilih tugas → **Mulai Fokus** → layar disederhanakan dengan timer ring (25/50 menit atau kustom) → selesai → Kara merayakan dan menawarkan istirahat 5 menit.

### 6.5 Offline
Tanpa internet → semua tugas terbaca dan bisa dibuat/diubah/diselesaikan → indikator "Offline, tersimpan di perangkat" → saat online, antrean sinkron otomatis dan muncul toast "Tersinkron ✓".

---

## 7. Fitur & Spesifikasi Fungsional

Prioritas: **P0** wajib MVP, **P1** penting, **P2** menyusul.

### 7.1 Landing Page Publik (`/`) — P0
- **F-LP-01 Hero:** headline "Kerja tertata, **hidup lebih ringan.**" (bagian kedua ExtraBold), CTA **Mulai Gratis** dan **Coba Demo Instan**, mockup ponsel/desktop, maskot Kara.
- **F-LP-02 Bento Feature Showcase:** kartu pastel untuk Quick Capture, Hari Ini, Kanban, Offline/PWA, Mode Fokus, Rekap Mingguan.
- **F-LP-03 Mini-Playground:** Kanban mini interaktif (drag-and-drop), data hanya di memori/localStorage, tanpa server.
- **F-LP-04 Seksi "Gratis":** pernyataan jelas "Gratis. Tanpa iklan. Datamu milikmu."
- **F-LP-05 Footer:** Tentang, Kebijakan Privasi, Syarat Layanan, kontak, tautan portofolio, tech stack.
- **F-LP-06 SEO & Sosial:** meta tag, Open Graph image, sitemap, JSON-LD `SoftwareApplication`.

**Kriteria penerimaan:** skor Lighthouse ≥ 90; LCP < 2,5 s pada koneksi 4G; seluruh interaksi playground bekerja di mobile (touch).

### 7.2 Autentikasi & Akun — P0
- **F-AU-01** Registrasi dan login email + password memakai Laravel Fortify dari starter kit React resmi (sesi berbasis cookie). Sanctum dipakai untuk endpoint API sinkronisasi.
- **F-AU-02** Login dengan Google (Laravel Socialite).
- **F-AU-03** Verifikasi email dan reset password.
- **F-AU-04** **Demo Instan:** membuat akun sandbox sementara berisi data contoh; otomatis dihapus setelah 24 jam tidak aktif. Tersedia tombol "Simpan akun ini" untuk mengubahnya menjadi akun permanen.
- **F-AU-05** Pengaturan akun: ubah nama, avatar, email, password, zona waktu, bahasa, hari awal minggu.
- **F-AU-06** **Ekspor data** (JSON dan CSV) dan **Hapus akun** (hapus permanen dalam 30 hari, dengan konfirmasi).
- **F-AU-07** Rate limiting login dan registrasi; proteksi brute force.

### 7.3 Halaman Hari Ini (`/today`) — P0 (beranda)
- **F-TD-01 Sapaan personal:** "Halo, Refaldi!" dengan variasi sesuai waktu.
- **F-TD-02 Calendar Strip:** 7 hari (Sen–Min), hari ini ditandai, titik indikator untuk hari yang punya tugas; geser minggu.
- **F-TD-03 Timeline Hari Ini:** tugas yang berjam tampil sebagai bubble pada garis waktu; tugas tanpa jam ada di daftar "Kapan saja".
- **F-TD-04 Bagian Terlambat:** tugas lewat tenggat dikelompokkan dengan penanda Coral dan aksi cepat "Jadwalkan ulang ke hari ini/besok".
- **F-TD-05 Ring progres harian:** persentase tugas hari ini yang selesai.
- **F-TD-06 Kartu Kara:** mood dan kalimat penyemangat sesuai progres (lihat 7.9).
- **F-TD-07 Selesaikan tugas inline:** centang langsung di daftar, dengan animasi dan opsi *Undo* 5 detik.

### 7.4 Quick Capture — P0
Satu kolom input global (tombol `+`, `Ctrl/Cmd + K`, atau tombol tengah di navigasi mobile).

**Sintaks yang dipahami (Bahasa Indonesia dan Inggris dasar):**

| Elemen | Contoh input | Hasil |
| :--- | :--- | :--- |
| Tanggal relatif | `hari ini`, `besok`, `lusa`, `minggu depan` | Tenggat sesuai |
| Hari | `senin`, `jumat depan` | Tenggat hari tersebut berikutnya |
| Tanggal | `20 des`, `20/12`, `20 desember 2026` | Tenggat tanggal tersebut |
| Jam | `jam 3`, `jam 15.30`, `15:30`, `jam 3 sore` | Waktu tenggat |
| Prioritas | `!rendah`, `!sedang`, `!tinggi`, `!urgent` (juga `!1`–`!4`) | Prioritas |
| Proyek | `#kerja` | Memasukkan ke proyek (buat baru bila belum ada, dengan konfirmasi) |
| Label | `@desain` | Menambah label |
| Berulang | `tiap senin`, `setiap hari`, `tiap tanggal 1` | Aturan pengulangan |
| Pengingat | `ingatkan 30 menit sebelumnya` | Reminder relatif |

Contoh: `review desain besok jam 3 sore !tinggi #kerja @desain` → judul "review desain", tenggat besok 15:00, prioritas Tinggi, proyek Kerja, label desain.

**Kriteria penerimaan:**
- Pratinjau langsung (chip hasil parsing) muncul saat mengetik; pengguna bisa menghapus chip yang salah.
- Bagian yang berhasil dikenali ditandai; sisanya menjadi judul.
- Parsing berjalan **di sisi klien** (offline) dengan pustaka kecil buatan sendiri atau `chrono-node` + aturan kustom Indonesia.
- Enter menyimpan; `Shift + Enter` menyimpan dan tetap terbuka untuk tugas berikutnya.
- Akurasi parsing ≥ 90% pada set uji minimal 100 kalimat.

### 7.5 Manajemen Tugas — P0
- **F-TK-01** CRUD tugas: judul, deskripsi (Markdown ringan), prioritas (Rendah/Sedang/Tinggi/Urgent), tenggat (tanggal + jam opsional), proyek, label, status.
- **F-TK-02 Subtask / checklist** dengan progres (mis. 2/5).
- **F-TK-03 Tugas berulang** (harian, mingguan, bulanan, kustom). Saat selesai, instance berikutnya dibuat otomatis.
- **F-TK-04 Pengingat** (waktu tertentu atau relatif terhadap tenggat) via Web Push.
- **F-TK-05** Riwayat aktivitas per tugas (dibuat, diubah, diselesaikan).
- **F-TK-06** Aksi massal: pilih banyak tugas → pindah proyek, ubah tenggat, hapus.
- **F-TK-07** Pencarian dan filter (proyek, label, prioritas, status, rentang tanggal).
- **F-TK-08** Hapus dengan *Undo* dan **Tempat Sampah** (pulih dalam 30 hari).
- **F-TK-09** Duplikat tugas.

### 7.6 Proyek & Kanban — P0
- **F-PR-01** Proyek dengan nama, deskripsi, ikon/emoji, dan **warna tema** yang mewarnai header serta aksen halaman proyek.
- **F-PR-02** Tampilan **Kanban**: kolom bawaan To Do, In Progress, Review, Done; kolom bisa ditambah, diganti nama, diurutkan, dan diarsipkan.
- **F-PR-03** Tampilan **Daftar (List)** sebagai alternatif Kanban.
- **F-PR-04** **Drag-and-drop** halus dengan *optimistic UI*; mendukung sentuh (mobile) dan keyboard (aksesibilitas).
- **F-PR-05** Slide-over detail tugas (desktop) / bottom sheet (mobile).
- **F-PR-06** Progres proyek (ring) berdasarkan tugas selesai.
- **F-PR-07** Arsipkan dan hapus proyek.

### 7.7 Kalender — P1
- **F-KL-01** Tampilan bulan dan minggu; tugas muncul pada tanggal tenggat.
- **F-KL-02** Seret tugas antar tanggal untuk menjadwalkan ulang.
- **F-KL-03** Ekspor/berlangganan berkas `.ics` (opsional, P2).

### 7.8 Mode Fokus — P1
- Pilih tugas → timer ring (preset 25/50 menit + kustom) → mode layar sederhana.
- Jeda, lanjut, dan selesai; mencatat durasi fokus ke tugas (`focus_sessions`).
- Suara lembut opsional dan notifikasi saat sesi berakhir.
- Mencegah layar mati (Screen Wake Lock API bila didukung).

### 7.9 Kara, Maskot Pendamping — P1
- Maskot berbentuk **centang berwajah** dengan beberapa ekspresi: *senang, semangat, santai, cemas, tidur, merayakan*.
- **Mood dinamis** berdasarkan rasio selesai hari ini, jumlah tugas terlambat, dan jam.
- Muncul di: onboarding, empty state, kartu Hari Ini, momen selesai, mode fokus, halaman 404/offline.
- Kalimat penyemangat bervariasi (pustaka ≥ 50 kalimat), nada ramah dan tidak menghakimi.
- Dapat dimatikan di Pengaturan ("Sembunyikan Kara").

### 7.10 Momen Selesai & Streak — P1
- Animasi centang: ring terisi → kartu "melompat" ke Done → confetti kecil → reaksi Kara.
- **Streak** hari berturut-turut dengan minimal 1 tugas selesai; ada "hari istirahat" (1 hari bebas per minggu supaya tidak menekan pengguna).
- Efek dapat dikurangi lewat pengaturan dan otomatis nonaktif jika `prefers-reduced-motion`.

### 7.11 Command Palette — P1
`Ctrl/Cmd + K`: cari tugas, lompat ke proyek/halaman, buat tugas, ganti tema, jalankan aksi ("Mulai fokus", "Ekspor data").

### 7.12 Rekap Mingguan — P2
Kartu bento ala "wrapped": tugas selesai, streak, hari paling produktif, total menit fokus, proyek terbanyak. Bisa **diunduh sebagai gambar** untuk dibagikan.

### 7.13 Notifikasi — P1
- Web Push untuk pengingat tugas dan ringkasan pagi opsional ("Hari ini ada 4 tugas").
- Pengaturan: jam tenang, jenis notifikasi, ringkasan pagi/malam.
- Fallback email untuk pengingat penting (opsional, dapat dimatikan).

### 7.14 Pengaturan — P0
Profil, tampilan (aksen warna, tema terang/gelap/otomatis), bahasa, zona waktu, awal minggu, notifikasi, Kara, ekspor/hapus data, kirim masukan.

### 7.15 Masukan Pengguna — P0
Tombol "Kirim masukan" di aplikasi (kategori: bug, ide, lainnya; opsional lampirkan info perangkat). Masuk ke tabel `feedback` dan dapat dilihat admin.

### 7.16 Kolaborasi Tim — P2 (Fase 4, opsional)
Undang anggota ke proyek, penugasan, komentar, dan sinkronisasi real-time (Laravel Reverb). Dikerjakan hanya jika ada permintaan nyata dari pengguna.

---

## 8. Spesifikasi PWA & Offline

### 8.1 Persyaratan PWA
- **Web App Manifest:** `name: Taskara`, `short_name: Taskara`, `start_url: /today`, `display: standalone`, `theme_color: #8FE3B0`, `background_color: #F9F8F6`, ikon 192/512 + **maskable**, `shortcuts` ("Tugas Baru", "Hari Ini"), `screenshots` untuk install UI kaya.
- **Service Worker** lewat `vite-plugin-pwa` (Workbox), strategi `injectManifest` atau `generateSW`.
- **Installable:** prompt pemasangan khusus (tombol "Pasang Taskara") dengan penanganan `beforeinstallprompt` dan panduan manual untuk iOS Safari.
- **HTTPS wajib.**

### 8.2 Strategi Caching
| Sumber | Strategi |
| :--- | :--- |
| App shell (JS, CSS, font, ikon) | Precache |
| Halaman Inertia / respons data | Stale-While-Revalidate + salinan di IndexedDB |
| Gambar & avatar | Cache First dengan masa berlaku |
| Panggilan mutasi API | Network-only dengan antrean latar belakang |

### 8.3 Penyimpanan & Sinkronisasi Offline
- **IndexedDB** (Dexie) menyimpan tugas, proyek, kolom, label sebagai replika lokal.
- Setiap perubahan saat offline masuk **antrean mutasi** (`outbox`) dengan ID klien (UUID v7) dan stempel waktu.
- Saat online: antrean dikirim berurutan lewat endpoint batch `/api/sync`; server membalas dengan data terbaru dan *id mapping*.
- **Resolusi konflik:** *last-write-wins per field* berdasarkan `updated_at` sisi klien/server; konflik penghapusan vs ubah menang penghapusan dengan opsi pulihkan.
- Background Sync API bila tersedia; fallback sinkron saat aplikasi dibuka kembali atau event `online`.
- Indikator status: Online / Offline / Menyinkronkan / Gagal (dengan tombol coba lagi).

### 8.4 Pembaruan Aplikasi
Deteksi versi baru → toast "Versi baru tersedia" + tombol **Muat ulang** (tanpa memaksa kehilangan pekerjaan).

### 8.5 Batasan Platform
- iOS: Web Push tersedia hanya jika PWA sudah ditambahkan ke Home Screen (iOS 16.4+); tampilkan panduan.
- Fitur seperti Wake Lock dan Background Sync diperlakukan sebagai *progressive enhancement*.

---

## 9. Arsitektur Teknis

### 9.1 Stack
| Lapisan | Teknologi |
| :--- | :--- |
| Backend | **Laravel 13**, PHP 8.4+ (cek persyaratan versi minimum di dokumentasi resmi Laravel 13; banyak starter kit memakai 8.5) |
| Frontend | **React 19 + TypeScript (strict)**, **Inertia.js v3**, Vite, Tailwind CSS v4 |
| Routing bertipe | **Laravel Wayfinder** (fungsi rute dan form action bertipe untuk TypeScript) |
| Tipe data lintas backend-frontend | Spatie Laravel Data + `typescript-transformer` (otomatis menghasilkan tipe TS dari DTO PHP) |
| Validasi sisi klien | Zod (skema parsing quick capture dan payload sinkronisasi) |
| Animasi | Framer Motion (`motion`) |
| Drag-and-drop | `dnd-kit` (sentuh, keyboard, aksesibel) |
| State & cache lokal | Zustand + Dexie (IndexedDB), semuanya bertipe |
| PWA | `vite-plugin-pwa` + Workbox (service worker ditulis dalam TypeScript) |
| Database | MySQL 8 / MariaDB atau PostgreSQL (produksi), SQLite (lokal & testing) |
| Queue & scheduler | Laravel Queue (database/Redis) + Scheduler |
| Auth | Laravel Fortify + Sanctum + Socialite (Google) |
| Email | Resend atau Brevo |
| Push | Web Push (`laravel-notification-channels/webpush`) |
| Analitik | Plausible atau PostHog (ramah privasi) |
| Error tracking | Sentry (tier gratis) |
| Kualitas kode PHP | Pest, Larastan/PHPStan (level tinggi), Laravel Pint, Rector |
| Kualitas kode TS | `tsc --noEmit`, ESLint (typescript-eslint) + Prettier, Vitest + Testing Library, Playwright (E2E) |
| Runtime tooling | Node.js 20.19+ atau 22.12+ (syarat Vite 7), npm/pnpm/bun |
| CI/CD | GitHub Actions |

> **Titik awal yang disarankan:** mulai dari **Laravel 13 React Starter Kit resmi** (`laravel new taskara`, pilih React) agar auth, layout, Inertia v3, TypeScript, dan Wayfinder sudah terpasang, lalu sesuaikan dengan desain Taskara. Versi paket pasti (Inertia, Wayfinder, Vite, Tailwind) dicek saat inisialisasi proyek karena ekosistem ini bergerak cepat.

### 9.2 Struktur Monorepo
```text
taskara/
├── app/
│   ├── Actions/             # Aksi tunggal (CreateTask, CompleteTask, SyncBatch)
│   ├── Data/                # DTO Spatie Data → sumber tipe TypeScript
│   ├── Http/
│   │   ├── Controllers/     # Controller tipis
│   │   ├── Requests/        # Validasi
│   │   └── Resources/       # Transformer data
│   ├── Models/              # User, Project, Column, Task, Label, Subtask, ...
│   ├── Notifications/       # Pengingat, ringkasan harian
│   ├── Policies/            # Otorisasi per model
│   └── Services/            # SyncService, RecurrenceService, StreakService
├── config/
├── database/
│   ├── factories/
│   ├── migrations/
│   └── seeders/             # DemoSandboxSeeder
├── public/
│   ├── icons/               # Ikon PWA (192, 512, maskable)
│   └── manifest.webmanifest
├── resources/
│   ├── css/app.css
│   └── js/
│       ├── components/      # UI Kit (.tsx): PillButton, BentoCard, TaskCard, Kara, ...
│       ├── hooks/           # useQuickCapture, useOfflineSync, useHotkeys
│       ├── layouts/         # PublicLayout, AppLayout (IconRail + BottomNav)
│       ├── lib/             # parser quick-capture, db (Dexie), sync, date utils (.ts)
│       ├── pages/           # landing, today, project, calendar, focus, settings, auth/
│       ├── routes/          # Dihasilkan Wayfinder (jangan diedit manual)
│       ├── types/           # Tipe domain & tipe hasil generate
│       ├── sw.ts            # Service worker kustom (jika injectManifest)
│       └── app.tsx
├── routes/
│   ├── web.php
│   ├── api.php              # /api/sync, /api/tasks, dll.
│   └── console.php          # Jadwal: kirim pengingat, bersihkan sandbox
├── tests/
└── composer.json, package.json, vite.config.ts, tsconfig.json, phpstan.neon, eslint.config.js
```

### 9.3 Prinsip Arsitektur
- **Offline-first:** UI membaca dari store lokal; jaringan hanya menyinkronkan.
- **Optimistic UI** untuk semua mutasi.
- **ID klien (UUID v7)** pada tugas/proyek agar bisa dibuat offline tanpa menunggu server.
- **Soft delete** dan `updated_at` pada semua entitas yang disinkronkan.
- **Posisi pengurutan** memakai LexoRank/fractional indexing (string/decimal) sehingga drag-and-drop hanya mengubah satu baris.
- **Controller tipis**, logika di `Actions`/`Services`.
- **Semua waktu disimpan UTC**, ditampilkan sesuai zona waktu pengguna.

### 9.4 Standar TypeScript
- `tsconfig.json` memakai `"strict": true`, `noUncheckedIndexedAccess: true`, dan `noImplicitOverride: true`. Tidak ada `any` tanpa komentar alasan (aturan ESLint).
- **Satu sumber kebenaran tipe:** DTO PHP (Spatie Data) → tipe TypeScript otomatis (`npm run types:generate` dijalankan di CI dan sebelum build). Props halaman Inertia **selalu** bertipe.
- **Rute bertipe:** panggilan ke backend memakai fungsi Wayfinder, bukan string URL manual.
- Entitas domain memakai union literal, bukan string bebas, misalnya `type Priority = 'low' | 'medium' | 'high' | 'urgent'` dan `type TaskStatus = 'todo' | 'in_progress' | 'review' | 'done'`.
- Skema **Zod** untuk batas yang tidak dipercaya: hasil parsing quick capture, payload antrean offline, dan data dari IndexedDB.
- Model IndexedDB (Dexie) dan antrean `outbox` didefinisikan dengan tipe eksplisit, termasuk versi skema untuk migrasi.
- Varian gaya komponen memakai `class-variance-authority` agar kombinasi varian aman tipe.
- `npm run typecheck` (`tsc --noEmit`) wajib lulus di CI; PR gagal bila ada galat tipe.
- Peta warna dan token desain diekspor sebagai konstanta bertipe (`as const`) agar komponen tidak memakai warna sembarang.

---

## 10. Skema Database

```text
users
  id, name, email, password, google_id, avatar_url, timezone, locale,
  week_starts_on, accent_color, theme, kara_enabled, onboarding_done,
  is_demo, last_active_at, email_verified_at, timestamps, deleted_at

projects
  id (uuid), user_id, name, description, icon, color_theme, position,
  archived_at, timestamps, deleted_at

columns
  id (uuid), project_id, name, position, is_done_column, archived_at,
  timestamps, deleted_at

tasks
  id (uuid), user_id, project_id (nullable = Inbox), column_id (nullable),
  title, description, priority (0-3), position,
  due_at (UTC, nullable), due_has_time (bool), reminder_at,
  completed_at, recurrence_rule (RRULE string, nullable), recurrence_parent_id,
  focus_minutes_total, timestamps, deleted_at

subtasks
  id (uuid), task_id, title, is_done, position, timestamps

labels
  id (uuid), user_id, name, color, timestamps

label_task (pivot)
  task_id, label_id

focus_sessions
  id (uuid), user_id, task_id (nullable), started_at, ended_at,
  planned_minutes, actual_minutes, completed (bool)

activity_logs
  id, user_id, task_id, action, meta (json), created_at

push_subscriptions
  id, user_id, endpoint, public_key, auth_token, content_encoding, user_agent, timestamps

streaks (opsional, bisa dihitung dari tasks)
  user_id, current, longest, last_active_date, rest_day_used_at

feedback
  id, user_id (nullable), category, message, meta (json), created_at

sync_cursors
  id, user_id, device_id, last_synced_at
```

**Catatan:**
- "Inbox" adalah proyek bawaan untuk tugas tanpa proyek.
- Kolom `columns.is_done_column` menandai kolom yang otomatis mengisi `completed_at`.
- Indeks wajib: `tasks(user_id, due_at)`, `tasks(user_id, completed_at)`, `tasks(project_id, column_id, position)`.
- Tabel workspace/anggota **tidak dibuat** di v2 (ditambah di Fase 4 bila diperlukan).

---

## 11. Rute & API Utama

### Halaman (Inertia)
| Rute | Halaman |
| :--- | :--- |
| `/` | Landing |
| `/login`, `/register`, `/forgot-password` | Auth |
| `/demo` | Membuat sandbox lalu redirect |
| `/onboarding` | Onboarding 3 langkah |
| `/today` | Hari Ini (beranda) |
| `/inbox` | Inbox |
| `/projects/{id}` | Kanban / List proyek |
| `/calendar` | Kalender |
| `/focus/{task?}` | Mode Fokus |
| `/review` | Rekap mingguan |
| `/settings/*` | Pengaturan |
| `/privacy`, `/terms`, `/about` | Halaman statis |

### API (JSON, sesi/Sanctum)
| Endpoint | Fungsi |
| :--- | :--- |
| `POST /api/sync` | Kirim batch mutasi offline, terima delta |
| `GET /api/bootstrap` | Muat seluruh data awal untuk IndexedDB |
| `CRUD /api/tasks`, `/api/projects`, `/api/columns`, `/api/labels` | Operasi standar |
| `POST /api/tasks/reorder` | Reorder batch |
| `POST /api/push/subscribe` | Simpan langganan push |
| `GET /api/export` | Ekspor data |
| `POST /api/feedback` | Kirim masukan |

---

## 12. Kebutuhan Non-Fungsional

### 12.1 Performa
- Interaksi UI (centang, drag, buat tugas) terasa < 100 ms.
- Bundel JS awal untuk halaman Hari Ini ≤ 200 KB gzip; gunakan code-splitting per halaman.
- Landing page: LCP < 2,5 s, CLS < 0,1, INP < 200 ms.

### 12.2 Keamanan
- HTTPS, HSTS, cookie `Secure` + `HttpOnly` + `SameSite=Lax`.
- Validasi dan otorisasi (Policies) di setiap endpoint; pengguna hanya mengakses datanya.
- Proteksi CSRF, XSS (sanitasi Markdown), SQL injection (Eloquent), dan rate limiting.
- Content Security Policy yang ketat.
- Kata sandi di-hash (bcrypt/argon2); opsi 2FA di fase lanjutan.
- Enkripsi data saat transit; backup terenkripsi.

### 12.3 Privasi & Kepatuhan (UU PDP)
- Kebijakan Privasi dan Syarat Layanan dalam Bahasa Indonesia yang mudah dipahami.
- Persetujuan eksplisit saat pendaftaran; data yang dikumpulkan seminimal mungkin.
- Hak pengguna: akses, ekspor, koreksi, dan **hapus akun**.
- Analitik tanpa cookie pelacak lintas situs; tanpa penjualan data.
- Kontak penanganan data pribadi dicantumkan; prosedur pemberitahuan insiden.

### 12.4 Keandalan & Backup
- Backup database otomatis **harian** (retensi 14 hari) + uji pemulihan berkala.
- Pemantauan uptime (UptimeRobot/Better Stack tier gratis) dan pelacakan error.
- Migrasi database yang aman (tanpa downtime untuk perubahan umum).

### 12.5 Aksesibilitas (target WCAG 2.2 AA)
- Kontras teks ≥ 4,5:1; fokus terlihat jelas; target sentuh ≥ 44×44 px.
- Seluruh fitur dapat dioperasikan dengan keyboard, termasuk drag-and-drop alternatif ("Pindah ke…").
- Label ARIA dan peran yang benar; mendukung pembaca layar.
- Menghormati `prefers-reduced-motion` dan `prefers-color-scheme`.
- Warna tidak menjadi satu-satunya penanda (prioritas juga memakai ikon/teks).

### 12.6 Kompatibilitas
- Browser modern (Chrome, Edge, Safari, Firefox 2 versi terakhir).
- Responsif 320 px – 1920 px; prioritas mobile-first.
- iOS 16.4+ untuk push; Android Chrome untuk pengalaman PWA penuh.

### 12.7 Lokalisasi
- Bahasa utama: **Indonesia**; Inggris menyusul (struktur i18n disiapkan sejak awal).
- Format tanggal/waktu mengikuti zona waktu pengguna (default Asia/Jakarta, mendukung WIB/WITA/WIT).

---

## 13. Analitik & Metrik Keberhasilan

### 13.1 Metrik Utama
| Metrik | Target |
| :--- | :--- |
| Aktivasi: pengguna yang membuat ≥ 1 tugas dalam sesi pertama | ≥ 70% |
| Retensi D7 / D30 | ≥ 30% / ≥ 15% |
| Rata-rata tugas dibuat per pengguna aktif per minggu | ≥ 8 |
| Persentase tugas dibuat lewat quick capture | ≥ 60% |
| Pengguna yang memasang PWA | ≥ 25% |
| Waktu rata-rata membuat tugas | < 5 detik |
| Skor kepuasan (masukan dalam aplikasi) | ≥ 4/5 |

### 13.2 Peristiwa yang Dilacak (tanpa isi tugas)
`signup`, `onboarding_complete`, `task_created` (sumber: capture/kanban/calendar), `task_completed`, `pwa_installed`, `focus_started`, `focus_completed`, `offline_sync_success`, `feedback_sent`.

> Isi tugas pengguna **tidak pernah** dikirim ke analitik.

---

## 14. Peta Jalan (Roadmap)

### Fase 0 — Fondasi (Minggu 1–2)
- Setup monorepo dari **Laravel 13 React Starter Kit** (TypeScript strict, Inertia v3, Wayfinder), CI (typecheck, lint, Pest, Vitest), lingkungan staging, error tracking.
- Auth lengkap (Fortify: email, Google via Socialite, verifikasi, reset), Kebijakan Privasi & Syarat Layanan.
- Pipeline tipe otomatis (Spatie Data → TypeScript) dan Larastan/PHPStan.
- Skema database, backup otomatis, analitik, tombol masukan.
- Design tokens dan UI kit dasar (PillButton, BentoCard, Input, Modal).

### Fase 1 — MVP (Minggu 3–7)
- Landing page + mini-playground.
- Hari Ini, Quick Capture, CRUD tugas, subtask, prioritas, tenggat.
- Proyek + Kanban drag-and-drop + List.
- PWA: installable, offline-first, antrean sinkronisasi.
- Navigasi: icon rail (desktop) dan pill bar bawah (mobile).
- Onboarding 3 langkah, Demo Instan (sandbox), ekspor & hapus akun.
- **Peluncuran privat** ke 20–50 pengguna uji.

### Fase 2 — Penyempurnaan & Pembeda (Minggu 8–12)
- Kara + mood, momen selesai, streak.
- Mode Fokus, Command Palette penuh.
- Pengingat (Web Push), tugas berulang, label.
- Kalender, tema gelap.
- **Peluncuran publik.**

### Fase 3 — Pendalaman (Bulan 4–5)
- Rekap Mingguan yang dapat dibagikan.
- Ringkasan pagi/malam, aksi massal, templat proyek.
- Perbaikan berdasarkan data retensi dan masukan.
- Lokalisasi Inggris.

### Fase 4 — Eksplorasi (kondisional)
- Kolaborasi proyek (undangan, komentar, penugasan) dan real-time via Laravel Reverb.
- Integrasi (impor dari Todoist/Trello, `.ics`).
- Dibuka hanya jika ada sinyal permintaan yang jelas.

---

## 15. Hosting & Biaya (Estimasi Fase Awal)

| Komponen | Pilihan | Estimasi/bulan |
| :--- | :--- | :--- |
| VPS (2 vCPU, 2 GB RAM) | Niagahoster/IDCloudHost/DigitalOcean | Rp60.000–150.000 |
| Domain (.app / .id) | Registrar lokal | ± Rp15.000 (setara per bulan) |
| Email transaksional | Resend/Brevo tier gratis | Rp0 |
| Analitik | Plausible self-host / PostHog gratis | Rp0 |
| Error tracking & uptime | Sentry/UptimeRobot gratis | Rp0 |
| Backup | Penyimpanan objek (S3-compatible) | ± Rp10.000 |
| **Total** | | **≈ Rp85.000–175.000** |

Web Push tidak berbiaya per pesan. Tidak ada fitur penyimpanan file besar di v2 sehingga biaya penyimpanan tetap kecil.

---

## 16. Risiko & Mitigasi

| Risiko | Dampak | Mitigasi |
| :--- | :--- | :--- |
| Lingkup terlalu besar, tidak selesai | Tinggi | Fase tegas; MVP hanya P0; fitur P1/P2 tidak boleh masuk sebelum MVP rilis |
| Konflik sinkronisasi offline | Sedang | ID klien UUID, last-write-wins per field, uji skenario konflik, indikator status jelas |
| Push iOS terbatas | Sedang | Panduan "Tambah ke Layar Utama", fallback email |
| Parsing bahasa natural meleset | Sedang | Chip pratinjau yang bisa dikoreksi, set uji 100+ kalimat, sintaks eksplisit sebagai cadangan |
| Biaya server membengkak saat ramai | Sedang | Cache, antrean, rate limit, pantau biaya; opsi dukungan sukarela |
| Kehilangan data | Tinggi | Backup harian, soft delete, uji pemulihan |
| Ekosistem Laravel 13 / Inertia v3 / Vite masih cepat berubah | Sedang | Kunci versi di lockfile, baca catatan rilis sebelum upgrade, mulai dari starter kit resmi, jalankan CI penuh pada setiap pembaruan dependensi |
| Nama "Taskara" bentrok | Sedang | Cek Google, app store, dan PDKI sebelum peluncuran publik |
| Demo sandbox disalahgunakan | Rendah | Rate limit, auto-hapus 24 jam, batasi jumlah per IP |
| Kejenuhan fitur maskot/animasi | Rendah | Opsi sembunyikan Kara dan kurangi gerakan |

---

## 17. Pertanyaan Terbuka
1. Apakah akan ada panel admin internal sejak MVP atau cukup perintah artisan/dashboard analitik?
2. Hosting final: VPS lokal (latensi Indonesia lebih baik) atau penyedia global?
3. Apakah tema gelap masuk Fase 2 atau diundur?
4. Apakah akan menyediakan tombol donasi sukarela, dan di platform apa?
5. Lisensi proyek: tertutup atau open source (menambah nilai portofolio)?

---

## 18. Definition of Done (per fitur)
- Kriteria penerimaan terpenuhi dan diuji (Pest + Vitest, E2E Playwright untuk alur kritis).
- `tsc --noEmit`, ESLint, dan PHPStan lulus tanpa galat.
- Berfungsi online **dan** offline bila relevan.
- Lulus pemeriksaan aksesibilitas dasar (keyboard + kontras).
- Responsif di 360 px dan 1280 px.
- Tidak menurunkan skor Lighthouse di bawah target.
- Dokumentasi singkat dan changelog diperbarui.

---

## 19. Riwayat Perubahan
- **2.1:** Backend naik ke Laravel 13; frontend memakai React 19 + TypeScript strict, Inertia v3, Tailwind v4, Wayfinder; ditambah standar TypeScript, pipeline tipe otomatis, dan penyesuaian CI.
- **2.0:** Produk gratis penuh, fokus individu, PWA offline-first, Quick Capture, Kara, Mode Fokus.
