# Design System & UI Guidelines: Taskara

**Konsep Desain:** *Warm Tactile Minimalism & Soft Bento UI*
**Warna Identitas:** **Periwinkle / Soft Indigo** (`#A5B4FC`)
**Tagline:** *"Taskara: Kerja tertata, hidup lebih ringan."*
**Versi:** 2.2 (React + TypeScript, Tailwind v4)

Dokumen ini adalah sumber kebenaran visual untuk seluruh frontend Taskara (website dan PWA). Gayanya terinspirasi dari antarmuka bertepi membulat, beroutline gelap tegas, bayangan keras (*hard shadow*), dan palet pastel hangat dengan satu warna identitas yang dominan.

> **Aturan emas:** Identitas visual Taskara adalah **krem hangat (`#F9F8F6`) + periwinkle (`#A5B4FC`) + ink hitam (`#18181B`)**, dengan **butter yellow (`#FDE68A`)** sebagai aksen energi/sorotan non-dominan, serta sage, peach, sky, dan coral sebagai pendukung.

---

## 1. Filosofi Visual

1. **Hangat, bukan dingin.** Latar memakai krem (`#F9F8F6`), bukan putih polos, supaya nyaman dipandang lama.
2. **Tactile & tegas.** Outline gelap **2px**, sudut sangat membulat, dan bayangan keras memberi kesan benda nyata seperti stiker atau buku catatan.
3. **Satu warna identitas.** Mint hijau muncul di tombol utama, navigasi aktif, ring progres, dan maskot. Warna lain hanya sebagai pendukung agar tidak ramai.
4. **Bentuk kapsul untuk yang bisa ditekan.** Tombol, tab, tag, dan navigasi memakai `rounded-full`. Kartu konten memakai sudut besar.
5. **Hidup, bukan template.** Garis putus-putus dekoratif, maskot Kara, dan animasi pegas membuat tampilan punya kepribadian.
6. **Tenang di tugas, ramai di perayaan.** Tampilan harian minim gangguan; kemeriahan (confetti, Kara) hanya muncul saat momen selesai.

---

## 2. Palet Warna (Design Tokens)

### 2.1 Warna Identitas: Periwinkle

| Token | Hex | Penggunaan |
| :--- | :--- | :--- |
| `brand` (**Brand**) | `#A5B4FC` | Tombol utama, navigasi aktif, blok hero, status In Progress |
| `brand-soft` | `#C7D2FE` | Hover/permukaan lembut, kartu sorotan |
| `brand-tint` | `#E0E7FF` | Latar tipis, chip terpilih |
| `brand-strong` | `#6366F1` | Ikon aktif di atas terang, ring isi, indikator |
| `brand-ink` (**Brand Dark**) | `#3730A3` | Teks tautan/aksen di atas terang (kontras ≥ 4,5:1), hover tombol sekunder |

> Teks di atas `brand`/`brand-soft`/`brand-tint` selalu **Ink** (`#18181B`), tidak pernah putih.

### 2.2 Warna Netral & Permukaan

| Token | Hex | Penggunaan |
| :--- | :--- | :--- |
| `canvas` | `#F9F8F6` | Latar utama halaman |
| `canvas-sunken` | `#F1EFEA` | Latar kolom Kanban, area input |
| `surface` | `#FFFFFF` | Kartu tugas, modal, kontainer |
| `ink` | `#18181B` | Judul, teks utama, outline tegas |
| `ink-soft` | `#3F3F46` | Teks isi |
| `ink-muted` | `#64748B` | Metadata, deskripsi, placeholder |
| `line` | `#E4E2DD` | Garis halus antar komponen |
| `line-strong` | `#18181B` | Outline elemen aktif/sorotan |

### 2.3 Warna Pendukung Pastel

| Nama | Latar | Tepi/Aksen | Peran |
| :--- | :--- | :--- | :--- |
| **Butter** (energi/sorotan, non-dominan) | `#FDE68A` | `#EAB308` | Badge Streak, sorotan teks Hero, prioritas Sedang, kartu Bento |
| **Sage** (selesai) | `#A7F3D0` | `#10B981` | Status Done, tema proyek kalem |
| **Peach** (hangat) | `#FED7AA` | `#F97316` | Prioritas tinggi, tenggat dekat |
| **Coral** (urgen) | `#FDA4AF` | `#F43F5E` | Urgent, terlambat, peringatan lembut |
| **Blush Pink** (tinjauan) | `#FBCFE8` | `#EC4899` | Status Review |
| **Sky** (tenang/info) | `#BAE6FD` | `#0EA5E9` | Prioritas rendah, informasi, label |

### 2.4 Pemetaan Semantik

| Konsep | Warna |
| :--- | :--- |
| Prioritas **Rendah** | Sky |
| Prioritas **Sedang** | Butter |
| Prioritas **Tinggi** | Peach |
| Prioritas **Urgent** | Coral |
| Status **To Do** | `canvas-sunken` + outline `line` |
| Status **In Progress** | Periwinkle (`brand`) |
| Status **Review** | Blush Pink |
| Status **Done** | Sage |
| Terlambat | Coral (teks `#B3261E` untuk kontras) |
| Fokus/aksi utama | Periwinkle (`brand`) |
| Streak & sorotan | Butter |

> Prioritas **tidak hanya** dibedakan warna: tambahkan ikon/teks (▽ ▭ △ ‼) agar ramah buta warna.

### 2.5 Warna Tema Proyek (`color_theme`)
Setiap proyek memilih satu dari lima: **Periwinkle (default), Butter, Sage, Peach, Sky**. Warna ini mewarnai header proyek, indikator di sidebar, ring progres, dan aksen kolom, sehingga tiap proyek terasa punya "dunianya" sendiri.

### 2.6 Aksen Aplikasi (Pilihan Pengguna)
Saat onboarding/pengaturan, pengguna memilih warna aksen: **Periwinkle (default)**, Butter, Sage, Peach, Sky. Aksen mengganti `brand` pada tombol utama, navigasi aktif, dan ring.

### 2.7 CSS Variables

```css
:root {
  /* Brand (default: mint) */
  --brand: #8FE3B0;
  --brand-soft: #B7F0CD;
  --brand-tint: #DDF8E8;
  --brand-strong: #3FBF7F;
  --brand-ink: #1F7A4D;

  /* Neutral */
  --canvas: #F9F8F6;
  --canvas-sunken: #F1EFEA;
  --surface: #FFFFFF;
  --ink: #18181B;
  --ink-soft: #3F3F46;
  --ink-muted: #64748B;
  --line: #E4E2DD;

  /* Pastel */
  --peach: #FFD3A8;  --peach-edge: #F59E5B;
  --coral: #FFB4A8;  --coral-edge: #F2634F;
  --lavender: #DDD6FE; --lavender-edge: #8B7BE8;
  --pink: #FBCFE8;   --pink-edge: #E879A9;
  --sky: #BFE3FF;    --sky-edge: #4BA3E3;

  /* Shape */
  --radius-card: 24px;
  --radius-task: 16px;
  --radius-pill: 9999px;
  --border-w: 2px;

  /* Shadow keras */
  --shadow-hard-sm: 2px 2px 0 var(--ink);
  --shadow-hard: 3px 3px 0 var(--ink);
  --shadow-hard-lg: 5px 5px 0 var(--ink);
  --shadow-soft: 0 6px 20px rgba(24, 24, 27, 0.08);
}

[data-theme="dark"] {
  --brand: #7ADBA0;
  --brand-soft: #2E5A44;
  --brand-tint: #1C3A2B;
  --brand-strong: #7ADBA0;
  --brand-ink: #9DEBBB;

  --canvas: #151513;
  --canvas-sunken: #1D1D1A;
  --surface: #232320;
  --ink: #F5F3EE;
  --ink-soft: #D4D2CB;
  --ink-muted: #A1A09A;
  --line: #3A3935;

  --shadow-hard-sm: 2px 2px 0 #000;
  --shadow-hard: 3px 3px 0 #000;
  --shadow-hard-lg: 5px 5px 0 #000;
}
```

### 2.8 Konfigurasi Tailwind v4 (CSS-first)

Tailwind v4 dikonfigurasi langsung di CSS lewat `@theme`, tanpa `tailwind.config.js`. Letakkan di `resources/css/app.css` setelah blok CSS variables di atas:

```css
@import "tailwindcss";

/* Mode gelap lewat atribut data-theme */
@custom-variant dark (&:where([data-theme="dark"], [data-theme="dark"] *));

@theme inline {
  /* Warna yang mengikuti CSS variables (berubah otomatis di mode gelap/aksen) */
  --color-brand: var(--brand);
  --color-brand-soft: var(--brand-soft);
  --color-brand-tint: var(--brand-tint);
  --color-brand-strong: var(--brand-strong);
  --color-brand-ink: var(--brand-ink);
  --color-canvas: var(--canvas);
  --color-canvas-sunken: var(--canvas-sunken);
  --color-surface: var(--surface);
  --color-ink: var(--ink);
  --color-ink-soft: var(--ink-soft);
  --color-ink-muted: var(--ink-muted);
  --color-line: var(--line);

  /* Pastel tetap */
  --color-peach: #FFD3A8;
  --color-peach-edge: #F59E5B;
  --color-coral: #FFB4A8;
  --color-coral-edge: #F2634F;
  --color-lavender: #DDD6FE;
  --color-lavender-edge: #8B7BE8;
  --color-blush: #FBCFE8;
  --color-blush-edge: #E879A9;
  --color-sky: #BFE3FF;
  --color-sky-edge: #4BA3E3;

  /* Bentuk & bayangan: menghasilkan kelas rounded-card, rounded-task, shadow-hard, dst. */
  --radius-card: 24px;
  --radius-task: 16px;
  --shadow-hard-sm: 2px 2px 0 var(--ink);
  --shadow-hard: 3px 3px 0 var(--ink);
  --shadow-hard-lg: 5px 5px 0 var(--ink);
  --shadow-soft: 0 6px 20px rgba(24, 24, 27, 0.08);

  /* Font */
  --font-display: "Plus Jakarta Sans", "Outfit", system-ui, sans-serif;
  --font-sans: "Inter", "Plus Jakarta Sans", system-ui, sans-serif;
}
```

Kelas yang dihasilkan: `bg-brand`, `text-ink`, `border-line`, `bg-peach`, `rounded-card`, `shadow-hard`, `font-display`, dan seterusnya. Tidak perlu `tailwind.config.js`; plugin Vite `@tailwindcss/vite` yang memproses file ini.

### 2.9 Token Bertipe (TypeScript)

Agar komponen tidak memakai warna sembarang, ekspos pemetaan semantik sebagai konstanta bertipe di `resources/js/lib/tokens.ts`:

```ts
export const PRIORITIES = ['low', 'medium', 'high', 'urgent'] as const;
export type Priority = (typeof PRIORITIES)[number];

export const TASK_STATUSES = ['todo', 'in_progress', 'review', 'done'] as const;
export type TaskStatus = (typeof TASK_STATUSES)[number];

export const PROJECT_THEMES = ['mint', 'peach', 'lavender', 'pink', 'sky'] as const;
export type ProjectTheme = (typeof PROJECT_THEMES)[number];

/** Kelas Tailwind untuk tiap prioritas (warna + ikon, bukan warna saja). */
export const priorityStyle: Record<Priority, { label: string; bg: string; icon: string }> = {
  low:    { label: 'Rendah', bg: 'bg-sky',      icon: 'chevron-down' },
  medium: { label: 'Sedang', bg: 'bg-lavender', icon: 'minus' },
  high:   { label: 'Tinggi', bg: 'bg-peach',    icon: 'chevron-up' },
  urgent: { label: 'Urgent', bg: 'bg-coral',    icon: 'alert-triangle' },
};

export const statusStyle: Record<TaskStatus, { label: string; bg: string }> = {
  todo:        { label: 'To Do',       bg: 'bg-canvas-sunken' },
  in_progress: { label: 'In Progress', bg: 'bg-lavender' },
  review:      { label: 'Review',      bg: 'bg-blush' },
  done:        { label: 'Done',        bg: 'bg-brand' },
};

export const themeStyle: Record<ProjectTheme, { header: string; ring: string }> = {
  mint:     { header: 'bg-brand-soft', ring: 'stroke-brand-strong' },
  peach:    { header: 'bg-peach',      ring: 'stroke-peach-edge' },
  lavender: { header: 'bg-lavender',   ring: 'stroke-lavender-edge' },
  pink:     { header: 'bg-blush',      ring: 'stroke-blush-edge' },
  sky:      { header: 'bg-sky',        ring: 'stroke-sky-edge' },
};
```

> Catatan: nama kelas Tailwind harus ditulis utuh (bukan dirangkai dinamis seperti `bg-${color}`) agar tidak terhapus saat build.

---

## 3. Tipografi

| Peran | Font | Catatan |
| :--- | :--- | :--- |
| Display & Heading | **Plus Jakarta Sans** (alternatif: Outfit) | Weight 700/800, tracking `-0.02em` |
| Body & UI | **Inter** | Weight 400/500/600 |
| Angka besar (metrik, timer) | Plus Jakarta Sans 800, `tabular-nums` | Agar angka tidak "bergoyang" |

Muat font lewat `font-display: swap`, subset Latin, dan *self-host* agar bekerja offline di PWA.

### Skala Tipografi

| Gaya | Kelas Tailwind |
| :--- | :--- |
| Hero Headline | `text-4xl md:text-6xl font-display tracking-tight` |
| Page Title | `text-2xl md:text-3xl font-display font-bold` |
| Section Title | `text-xl font-display font-bold` |
| Card Title | `text-base font-semibold` |
| Body | `text-sm md:text-base text-ink-soft` |
| Caption / Meta | `text-xs text-ink-muted` |
| Badge / Micro Label | `text-[11px] font-semibold uppercase tracking-wider` |
| Metric Number | `text-3xl md:text-4xl font-display font-extrabold tabular-nums` |
| Timer Fokus | `text-6xl md:text-7xl font-display font-extrabold tabular-nums` |

### Kontras Tipografi pada Hero
Padukan berat huruf tipis dan tebal:
> Kerja tertata, **hidup lebih ringan.**
(`font-light` untuk bagian pertama, `font-extrabold` untuk bagian kedua; kata kunci boleh diberi sorotan marker mint di belakang teks.)

---

## 4. Bentuk, Spasi & Elevasi

- **Radius:** kartu besar `24px`, kartu tugas `16px`, input `14px`, kapsul `9999px`.
- **Outline:** `2px solid ink` untuk elemen aktif/sorotan (tombol utama, kartu bento, nav); `1.5px solid line` untuk kartu tugas biasa.
- **Bayangan keras:** hanya untuk elemen yang "bisa ditekan" atau sorotan: tombol utama, kartu bento, modal. Jangan diterapkan ke semua kartu agar tidak sesak.
- **Skala spasi (4px grid):** 4, 8, 12, 16, 20, 24, 32, 40, 56, 80.
- **Padding konten:** mobile `16px`, tablet `24px`, desktop `32px`.
- **Lebar maksimum konten:** 1200px (landing), 1440px (aplikasi).

---

## 5. Tata Letak & Navigasi

### 5.1 Desktop & Tablet (≥ 768px): Floating Icon-Rail
- Rail kiri melayang (`w-20`, jarak 16px dari tepi), latar `surface`, outline 2px, sudut `rounded-full`/`rounded-3xl`.
- Susunan dari atas: **Logo Taskara** → tombol **`+`** bulat hitam (`bg-ink text-canvas`, aksi Quick Capture) → ikon navigasi (Hari Ini, Cari, Proyek, Kalender, Notifikasi) → *spacer* → Pengaturan → Avatar.
- Ikon aktif: kapsul/lingkaran **mint** (`bg-brand`) dengan outline ink. Tooltip muncul saat hover.
- Daftar proyek muncul sebagai titik berwarna kecil di bawah ikon Proyek, dengan tooltip nama.

### 5.2 Mobile (< 768px): Floating Bottom Pill Bar
- Bar kapsul melayang di bawah (`bottom-4`, `mx-4`), latar `ink` (hitam) dengan ikon `canvas`.
- **Empat ikon + tombol tengah besar mint** (aksi "+ Tugas") yang sedikit menonjol ke atas dengan outline dan bayangan keras.
- Ikon: Hari Ini, Proyek, **[+]**, Kalender, Profil/Pengaturan.
- Hormati `env(safe-area-inset-bottom)` agar tidak tertutup indikator gestur.

### 5.3 Header Halaman
- Sapaan personal besar: "Halo, Refaldi! 👋" dengan sub-judul "Hari ini ada 4 tugas."
- Di sisi kanan (desktop): tombol aksi cepat dan kartu streak.

### 5.4 Pola Halaman

**Hari Ini**
```text
[Sapaan + Kara]                  [Ring progres harian]
[ Calendar Strip 7 hari ]
[ Timeline jam  | Daftar "Kapan saja" ]
[ Bento: Aktif | Selesai | Streak | Fokus ]
```

**Proyek (Kanban)**
- Header berwarna `color_theme` proyek, nama, ring progres, tab tampilan (Kanban / Daftar).
- Kolom `canvas-sunken` rounded-3xl; header kolom berisi nama, jumlah, tombol `+`.
- Mobile: *horizontal snap scrolling* (`snap-x snap-mandatory`), satu kolom hampir penuh layar.

### 5.5 Breakpoint
`sm 480` · `md 768` · `lg 1024` · `xl 1280`. Desain **mobile-first**.

---

## 6. Komponen UI

### 6.1 Pill Button
| Varian | Gaya |
| :--- | :--- |
| **Primary** | `bg-brand text-ink font-semibold px-6 py-3 rounded-full border-2 border-ink shadow-hard hover:-translate-y-0.5 hover:shadow-hard-lg active:translate-y-0.5 active:shadow-none transition-all` |
| **Dark** | `bg-ink text-canvas font-medium px-5 py-2.5 rounded-full hover:opacity-90` |
| **Secondary** | `bg-surface text-ink border-2 border-ink rounded-full px-5 py-2.5 hover:bg-brand-tint` |
| **Ghost** | `text-ink-soft rounded-full px-4 py-2 hover:bg-canvas-sunken` |
| **Danger** | `bg-coral text-ink border-2 border-ink rounded-full` |
| **Icon Button** | `w-12 h-12 rounded-full border-2 border-ink bg-surface` |

Ukuran minimum area sentuh **44×44px**. Status *disabled*: opasitas 50%, tanpa bayangan. Status *loading*: spinner kecil di dalam tombol.

### 6.2 Input & Quick Capture Bar
- Input: `bg-surface border-2 border-ink/80 rounded-2xl px-4 py-3`, fokus: cincin `ring-4 ring-brand/50`.
- **Quick Capture:** modal tengah (desktop) / bottom sheet (mobile), berisi satu kolom besar dengan placeholder bergilir:
  *"Review desain besok jam 3 !tinggi #kerja"*.
- Di bawah input muncul **chip hasil parsing**: 📅 Besok, 🕒 15:00, ‼ Tinggi, # Kerja, @ desain. Tiap chip punya tombol `×` untuk membatalkan.
- Bantuan singkat: "Enter simpan · Shift+Enter tambah lagi · Esc tutup".

### 6.3 Task Card (`<TaskCard />`)
- Kontainer: `bg-surface rounded-task p-4 border-[1.5px] border-line hover:border-ink hover:shadow-hard-sm transition cursor-grab`.
- **Kiri:** checkbox bulat besar (`w-6 h-6 rounded-full border-2 border-ink`), terisi mint + ikon ✓ saat selesai.
- **Isi:** judul `font-semibold` (dicoret dan redup saat selesai), deskripsi 2 baris `line-clamp-2 text-ink-muted text-sm`.
- **Meta:** pill prioritas (pastel + ikon), pill tenggat (ikon kalender; Coral bila terlambat, Peach bila hari ini), indikator subtask `2/5`, label sebagai titik berwarna.
- **Saat di-drag:** `scale 1.03`, `rotate 2deg`, `shadow-hard-lg`, kartu asli menjadi garis putus-putus placeholder.

### 6.4 Bento Metric Card (`<BentoStatCard />`)
- `rounded-card p-5 border-2 border-ink` berlatar pastel (Mint, Peach, Lavender, Pink), opsional `shadow-hard`.
- Angka besar di kiri bawah, **ring progres melingkar** di kanan atas, label kecil di atas angka.
- Contoh isi: *Tugas Aktif*, *Selesai Hari Ini*, *Streak*, *Menit Fokus*.

### 6.5 Calendar Strip (`<CalendarStrip />`)
- 7 kapsul vertikal (Sen–Min), nama hari kecil di atas, tanggal besar di bawah.
- **Hari ini:** kapsul `bg-ink text-canvas`. **Hari terpilih:** kapsul `bg-brand` dengan outline.
- **Titik indikator** di bawah tanggal untuk hari yang punya tugas (titik Coral jika ada yang terlambat).
- Geser horizontal untuk berganti minggu; tombol "Hari ini" untuk kembali.

### 6.6 Badge, Chip & Tag
`rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-wider` dengan latar pastel + teks ink. Chip yang dapat dihapus memiliki ikon `×`.

### 6.7 Progress Ring
SVG lingkaran `stroke-width 6`, jalur `line`, isi `brand-strong` (atau warna tema proyek), ujung `round`, animasi isi 600ms `ease-out`. Persentase di tengah memakai `tabular-nums`.

### 6.8 Slide-over / Bottom Sheet Detail Tugas
- Desktop: panel kanan lebar 480px, outline kiri 2px; mobile: bottom sheet `rounded-t-[28px]` dengan *drag handle*.
- Konten: judul editable inline, baris properti (Status, Prioritas, Tenggat, Proyek, Label), deskripsi Markdown, checklist subtask, tombol **Mulai Fokus**, riwayat aktivitas, aksi hapus/duplikat.

### 6.9 Modal & Command Palette
- Modal: `rounded-card border-2 border-ink shadow-hard-lg`, latar blur lembut `bg-ink/30 backdrop-blur-sm`.
- Command Palette: kolom pencarian besar, hasil dikelompokkan (Tugas, Proyek, Aksi), baris terpilih berlatar `brand-tint`, ikon pintasan keyboard di kanan.

### 6.10 Toast & Banner Status
- Toast kapsul di bawah/atas, latar `ink`, teks `canvas`, ada tombol **Urungkan**.
- Banner status jaringan: **Offline** (Peach), **Menyinkronkan** (Sky, spinner), **Tersinkron ✓** (Mint, hilang otomatis), **Gagal** (Coral + "Coba lagi").

### 6.11 Empty State
Kara + kalimat hangat + satu tombol aksi. Contoh Hari Ini kosong: *"Kosong melompong! Mau tambah tugas, atau nikmati harimu?"*

### 6.12 Skeleton & Loading
Blok `canvas-sunken` dengan *shimmer* halus; tidak ada spinner layar penuh. Aplikasi memuat dari IndexedDB sehingga hampir selalu instan.

---

## 7. Kara, Sang Maskot

**Konsep:** sebuah **centang (✓) bulat bermata** berwarna mint dengan outline ink 2px, pipi pink kecil, dan senyum sederhana. Bentuknya sederhana (vektor SVG) agar mudah dianimasikan dan ringan.

### 7.1 Ekspresi
| Ekspresi | Kapan muncul |
| :--- | :--- |
| **Senang** | Default, sapaan pagi |
| **Semangat** | Saat membuka Mode Fokus, tugas besar dimulai |
| **Merayakan** | Tugas selesai, target harian tercapai (confetti, lompat) |
| **Santai** | Semua selesai/tidak ada tugas |
| **Cemas** | Banyak tugas terlambat/menumpuk (lembut, tidak menghakimi) |
| **Tidur** | Malam hari, mode hening, offline |
| **Bingung** | Halaman 404 / hasil pencarian kosong |

### 7.2 Aturan
- Ukuran: 32px (inline), 64px (kartu), 160–240px (onboarding/empty/landing).
- Mood dihitung dari rasio selesai hari ini, jumlah terlambat, dan jam.
- Teks Kara memakai gelembung ucapan `rounded-2xl` outline 2px, maksimum 2 baris.
- Nada: ramah, ringan, tidak pernah menyalahkan ("Tidak apa-apa, besok kita lanjut ya").
- Dapat disembunyikan di Pengaturan; animasi mengikuti `prefers-reduced-motion`.

---

## 8. Elemen Dekoratif & Ilustrasi

- **Garis putus-putus melengkung** (SVG `stroke-dasharray: 6 8`, warna `ink` opasitas 35%) melintas di latar landing dan onboarding, memberi kesan "jalur perjalanan".
- **Blob & bentuk organik** pastel di balik mockup hero (mint, peach, lavender).
- **Stiker/coretan:** bintang, percikan, tanda centang kecil di sudut kartu sorotan.
- **Pola latar halus** (grid titik `ink` 6% opasitas) pada area kosong tertentu.
- **Ilustrasi karakter** gaya garis tebal dan warna datar, konsisten dengan Kara.
- **Hero komposisi:** blok besar `rounded-[40px]` mint berisi mockup ponsel + Kara, dikelilingi kartu tugas melayang (*floating cards*) dengan rotasi ±3°.

---

## 9. Ikonografi

- Pustaka: **Lucide** (garis konsisten), `stroke-width 2`, ujung `round`.
- Ukuran: 16 (inline), 20 (nav), 24 (aksi utama).
- Ikon aktif ditempatkan di atas kapsul mint.
- Emoji dipakai terbatas untuk ikon proyek (pilihan pengguna) dan sapaan.

---

## 10. Animasi & Interaksi Mikro (Framer Motion)

| Interaksi | Spesifikasi |
| :--- | :--- |
| Transisi halaman / modal | `spring`, `stiffness 350`, `damping 28` |
| Tombol ditekan | Naik 1px saat hover, turun 1px + bayangan hilang saat aktif |
| Drag kartu | `scale 1.03`, `rotate 2deg`, `shadow-hard-lg` |
| **Selesai tugas** | (1) Checkbox terisi mint dengan efek *pop* (scale 0.8→1.15→1), (2) judul tercoret berurutan, (3) kartu melompat ke Done / memudar, (4) ring progres terisi, (5) confetti mint-peach-lavender singkat (≤ 800ms), (6) Kara berekspresi merayakan |
| Munculnya daftar | *Stagger* 40ms per item |
| Ring progres | Isi 600ms `ease-out` |
| Toast | Masuk dari bawah dengan pegas, keluar 200ms |
| Kara | Berkedip acak tiap 4–7 detik, memiringkan kepala saat hover |

**Aturan:** durasi mikro-interaksi 150–250ms, perayaan maksimal 800ms. Semua animasi dinonaktifkan atau disederhanakan ketika `prefers-reduced-motion: reduce`, atau jika pengguna mematikan "Efek perayaan" di Pengaturan.

---

## 11. Mode Fokus (Tampilan Khusus)

- Latar penuh `brand-tint` (atau warna tema proyek) tanpa navigasi.
- Ring timer besar di tengah (`stroke` mint, lebar 10), waktu `text-7xl`.
- Judul tugas di atas ring; di bawah: tombol **Jeda**, **Selesai**, **Keluar**.
- Kara duduk di sudut dengan ekspresi semangat → merayakan saat sesi selesai.
- Layar dijaga tetap menyala (Wake Lock bila didukung).

---

## 12. Tampilan Landing Page

**Urutan seksi:**
1. **Navbar** kapsul melayang: logo, Fitur, Demo, Masuk, tombol **Mulai Gratis**.
2. **Hero:** headline kontras tipografi, sub-teks, dua CTA (Mulai Gratis, Coba Demo Instan), blok mint besar dengan mockup + Kara + kartu melayang.
3. **Bento Feature Grid:** kartu berwarna beda ukuran (Quick Capture, Hari Ini, Kanban, Offline/PWA, Mode Fokus, Rekap Mingguan). Quick Capture memakai demo input animasi yang mengetik sendiri.
4. **Mini-Playground:** Kanban interaktif di dalam bingkai perangkat.
5. **Seksi "Gratis":** kartu besar peach/mint: "Gratis. Tanpa iklan. Datamu milikmu."
6. **Pasang sebagai Aplikasi:** penjelasan PWA + tombol Pasang.
7. **FAQ** (akordeon kapsul), **CTA penutup** dengan Kara, **Footer**.

---

## 13. Pedoman Konten & Nada Bahasa

- **Suara:** santai, hangat, jelas; sapaan "kamu", bukan "Anda".
- **Tombol:** kata kerja pendek ("Simpan", "Tambah tugas", "Mulai fokus").
- **Pesan galat:** manusiawi dan memberi solusi ("Belum tersambung. Tenang, tugasmu aman dan akan disinkronkan nanti.").
- **Hindari:** istilah teknis, nada menghakimi, tanda seru berlebihan.
- **Contoh microcopy:**
  - Kosong: "Belum ada tugas. Ketik sesuatu di atas untuk mulai."
  - Selesai semua: "Semua beres! Waktunya istirahat sebentar."
  - Terlambat: "Ada 2 tugas yang tertinggal. Mau dijadwalkan ulang?"

---

## 14. Aksesibilitas

- Kontras teks ≥ **4,5:1** (WCAG AA); `mint-700` untuk teks tautan di atas terang, **Ink** untuk teks di atas mint.
- **Fokus terlihat:** cincin `ring-4` `brand-strong` + offset 2px pada semua elemen interaktif.
- Area sentuh ≥ 44×44px; jarak antar target ≥ 8px.
- Drag-and-drop punya alternatif keyboard dan menu "Pindah ke…".
- Informasi tidak bergantung warna saja (ikon + teks untuk prioritas/status).
- `aria-live` untuk toast dan status sinkronisasi; label ARIA di ikon-saja.
- Mendukung `prefers-reduced-motion`, `prefers-color-scheme`, dan ukuran teks hingga 200%.

---

## 15. Aset PWA & Identitas

| Aset | Spesifikasi |
| :--- | :--- |
| **Logo** | Wordmark "Taskara" (Plus Jakarta Sans 800) + ikon Kara-centang; versi horizontal dan ikon saja |
| **Ikon aplikasi** | 192×192, 512×512, **maskable** 512×512 (area aman 80%), latar mint `#8FE3B0` dengan Kara/centang ink |
| **Apple touch icon** | 180×180 |
| `theme_color` | `#8FE3B0` |
| `background_color` | `#F9F8F6` |
| **Splash** | Latar krem, Kara di tengah |
| **Favicon** | SVG centang mint + PNG 32×32 |
| **Open Graph** | 1200×630, hero mint + Kara + tagline |
| **Screenshots manifest** | Mobile (Hari Ini, Kanban) dan desktop (Hari Ini) |

---

## 16. Mode Gelap

- Latar `#151513`, permukaan `#232320`, outline memakai `line` lebih terang atau `ink` (krem) pada elemen sorotan.
- Brand mint sedikit lebih lembut (`#7ADBA0`); pastel diredam (opasitas lebih rendah) agar tidak menyilaukan.
- Bayangan keras menjadi hitam pekat; bayangan lembut dimatikan.
- Kara memakai versi outline krem.
- Default mengikuti sistem, dapat dipaksa Terang/Gelap di Pengaturan.

---

## 17. Do & Don't

| ✅ Lakukan | ❌ Hindari |
| :--- | :--- |
| Mint sebagai warna identitas tunggal | Memakai kuning sebagai warna dominan/aksen utama |
| Outline 2px + hard shadow pada elemen sorotan | Bayangan keras di semua kartu |
| Teks Ink di atas pastel | Teks putih di atas mint/pastel |
| Pill untuk elemen interaktif | Sudut tajam atau kotak pada tombol |
| Animasi singkat dan bermakna | Animasi panjang yang menunda pekerjaan |
| Kara muncul di momen penting | Kara memenuhi layar kerja |
| Ikon + teks untuk status/prioritas | Mengandalkan warna saja |

---

## 18. Konvensi Komponen (React + TypeScript)

- Komponen berupa fungsi dengan **props bertipe eksplisit** dan file berekstensi `.tsx`; ekspor bernama, satu komponen utama per file.
- Varian gaya memakai `class-variance-authority` (cva) agar kombinasi varian aman tipe, digabung dengan `clsx` + `tailwind-merge` lewat helper `cn()`.
- Contoh `PillButton`:

```tsx
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const pillButton = cva(
  'inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all disabled:opacity-50 disabled:shadow-none',
  {
    variants: {
      variant: {
        primary:   'bg-brand text-ink border-2 border-ink shadow-hard hover:-translate-y-0.5 hover:shadow-hard-lg active:translate-y-0.5 active:shadow-none',
        dark:      'bg-ink text-canvas hover:opacity-90',
        secondary: 'bg-surface text-ink border-2 border-ink hover:bg-brand-tint',
        ghost:     'text-ink-soft hover:bg-canvas-sunken',
        danger:    'bg-coral text-ink border-2 border-ink',
      },
      size: { md: 'px-5 py-2.5 text-sm', lg: 'px-6 py-3 text-base', icon: 'size-12' },
    },
    defaultVariants: { variant: 'primary', size: 'md' },
  },
);

type PillButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> &
  VariantProps<typeof pillButton>;

export function PillButton({ variant, size, className, ...props }: PillButtonProps) {
  return <button className={cn(pillButton({ variant, size }), className)} {...props} />;
}
```

- Props domain (Task, Project, Column) diimpor dari `@/types` (hasil generate dari DTO Laravel), bukan didefinisikan ulang di komponen.
- Komponen tidak mengakses `localStorage`/IndexedDB langsung; gunakan hook/store bertipe (`useTasks`, `useOutbox`).
- Pengujian: komponen inti diuji dengan Vitest + Testing Library, ditambah cek aksesibilitas dasar (`vitest-axe`).

---

## 19. Checklist Implementasi

- [ ] Token warna & CSS variables terpasang; tidak ada hex kuning tersisa di kode.
- [ ] Tailwind v4 `@theme` dikonfigurasi di `app.css`; `tokens.ts` bertipe tersedia.
- [ ] Semua komponen `.tsx` dengan props bertipe; `tsc --noEmit` lulus.
- [ ] Font di-*self-host* dan tersedia offline.
- [ ] Komponen inti: PillButton, BentoCard, TaskCard, CalendarStrip, ProgressRing, Modal, Toast, Kara.
- [ ] IconRail (desktop) dan BottomPillNav dengan tombol tengah mint (mobile).
- [ ] Quick Capture dengan chip parsing.
- [ ] Animasi selesai + opsi kurangi gerakan.
- [ ] Mode gelap.
- [ ] Ikon PWA maskable, `theme_color #8FE3B0`.
- [ ] Audit kontras dan fokus keyboard.
