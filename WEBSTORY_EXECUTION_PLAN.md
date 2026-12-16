# WEBSTORY EXECUTION PLAN
## DATA SCIENCE IGNITE 2026: INDONESIA 2030 — SIAPA YANG TERGANTIKAN AI?

> **Status Dokumen:** Blueprint Final Pra-Implementasi (Single Source of Truth)
> **Target Waktu Pembangunan:** 1 Hari Kerja (8–10 Jam Efektif, Berorientasi MVP Berkualitas Editorial)
> **Framework & Deployment:** Astro (Static Output) → GitHub → Vercel
> **Audit Sumber Data Aktual:** `Input Data-Preprocessing.ipynb` telah diinspeksi penuh; angka hasil eksperimen yang belum tersimpan outputnya ditandai secara eksplisit sebagai `TBD`.

---

## Ringkasan Audit Workspace & Status Notebook Aktual

Sebelum masuk ke spesifikasi desain dan arsitektur, berikut hasil inspeksi langsung terhadap lingkungan kerja `d:\Dataku\ignite-ws` dan file `Input Data-Preprocessing.ipynb` (memenuhi kewajiban integritas konten):

### A. Temuan File di Workspace
- File yang tersedia saat ini hanya satu: `Input Data-Preprocessing.ipynb` (46.444 byte, `nbformat 4.5`).
- File dataset (`train.csv`, `test.csv`, `sample_submission.csv`), hasil ekspor `prep/*.parquet`, `prep_config.json`, dan file plot gambar **belum tersedia di workspace lokal** (notebook dirancang untuk berjalan di lingkungan `/kaggle/input/**` dan `/kaggle/working/prep`).
- Seluruh sel kode di dalam `Input Data-Preprocessing.ipynb` memiliki `execution_count: null` dan `outputs: []`. Artinya, **rancangan kode, kamus data, dan keputusan metodologi sudah terverifikasi**, tetapi **angka hasil komputasi (skor statistik, p-value, korelasi aktual, plot gambar, skor holdout, Adversarial AUC)** belum tersimpan di file notebook lokal sehingga seluruh angka hasil komputasi **wajib ditandai `TBD`** hingga diekspor dari Kaggle.

### B. Pemetaan Progres Data Science Roadmap (Fakta vs. Asumsi)

| Tahap Roadmap | Status Aktual di Notebook | Bukti / Catatan Teknis |
|---|---|---|
| **1. Data Input & Data Understanding** | **Kode Selesai / Output `TBD`** | Kamus lengkap 26 kolom (`ID`, 24 fitur, 1 target), `keep_default_na=False` agar `"None"` pada `ai_tool_availability` terbaca sebagai kategori sah, pengecekan integritas ID/duplikat/rentang. |
| **2. Exploratory Data Analysis (EDA)** | **Kode Selesai / Output `TBD`** | Kode lengkap: Data Quality Scorecard, Target Analysis (KS vs Uniform, Mean Baseline), Univariate + IQR Outlier + `log1p`, Categorical (crosstab `job_role × industry_sector`, Kruskal-Wallis, eta-squared), Korelasi Pearson/Spearman + VIF + Mutual Information, Non-linear 20-quantile, Sinyal Awal HistGB holdout 80:20 + Permutation Importance, Feature Interaction Analysis (Ridge vs Boosting Aditif vs Boosting Penuh + heatmap 5×5), Covariate Shift (KS 2-samp, Chi-square, Adversarial Validation AUC). |
| **3. Data Preprocessing** | **Kode Selesai / Output `TBD`** | 5-Fold Stratified CV berbasis 10 desil target (`SEED=42`), 3 jalur dataset paralel identik urutan baris & fold (`tree`, `nn`, `tabfm`), `ColumnTransformer` (`nn_preprocessor.joblib`), ekspor 12 file `.parquet` + `prep_config.json`. |
| **4. Feature Engineering & Selection** | **Ditunda (Belum Dilakukan)** | **Koreksi terhadap asumsi awal:** Sel 3.1 notebook secara eksplisit menyatakan *"Feature engineering: Ditunda. Dikerjakan sebagai eksperimen terpisah setelah baseline agar kontribusinya terukur."* Baru ada eksplorasi awal MI & Permutation Importance. |
| **5. Baseline Modeling** | **Belum Tersedia (`TBD`)** | Baru ada uji sinyal cepat holdout 80:20 di tahap EDA, belum 5-Fold CV penuh. |
| **6. Model Development & Tuning (ML, DL, TabFM)** | **Belum Tersedia (`TBD`)** | Belum ada notebook modeling maupun hasil eksperimen ML, DL, dan TabFM di workspace. |
| **7. Model Evaluation** | **Belum Tersedia (`TBD`)** | Metrik 5-Fold CV (MAE, MSE, RMSE, R²), residual, actual vs predicted, waktu training/inferensi masih `TBD`. |
| **8. Explainable AI (SHAP / Interpretasi)** | **Belum Tersedia (`TBD`)** | Belum ada notebook XAI/SHAP di workspace; seluruh interpretasi pengaruh fitur masih `TBD`. |

### C. Klasifikasi Sumber Informasi untuk Menjaga Integritas Konten
Setiap konten di WebStory wajib dipisahkan sumbernya di lapisan data (`src/data/`):
1. **Fakta Guidebook Kompetisi:** Skenario Kementerian Transformasi Tenaga Kerja (fiktif), Program Reskilling Nasional dengan keterbatasan anggaran, 40.000 profil pekerjaan (32.000 train, 8.000 test), 24 fitur prediktor, 1 target `automation_risk_score`.
2. **Fakta Terverifikasi dari Notebook 01:** Nama & deskripsi 24 fitur, 4 kategorikal (`job_role` 20 jenis, `industry_sector` 10 jenis, `education_level` 4 tingkat ordinal, `ai_tool_availability` dengan `"None"` sebagai kategori sah), 20 numerik, skema 5-Fold Stratified CV (`SEED=42`), arsitektur 3 jalur preprocessing (`tree`, `nn`, `tabfm`), dan penundaan Feature Engineering hingga pasca-baseline.
3. **Rencana Eksperimen (Hipotesis):** Uji banding ML vs DL vs TabFM (menguji hipotesis keseimbangan kecepatan & akurasi), rencana analisis non-linearitas & interaksi fitur, rencana evaluasi residual & SHAP.
4. **Hasil Eksperimen Aktual (`TBD`):** Seluruh angka metrik, durasi training/inferensi, plot distribusi/korelasi/SHAP, dan penetapan model terbaik. **Tidak boleh ada angka fiktif.**

---

## 1. Project Overview

### 1.1 Project Objective
Membangun website **interactive editorial data storytelling (WebStory)** untuk menyampaikan metodologi, proses eksperimen, dan hasil akhir tim pada kompetisi **Data Science / Data Mining IGNITE 2026** bertema *"Indonesia 2030: Siapa yang Tergantikan AI?"*.

Website harus mampu:
1. Menjelaskan masalah kebijakan publik (alokasi anggaran Program Reskilling Nasional) secara jernih dan membumi.
2. Membuktikan kedalaman teknis pemodelan regresi `automation_risk_score` (membandingkan Conventional ML, Deep Learning, dan Tabular Foundation Models secara adil).
3. Beroperasi sebagai **living competition showcase** yang selesai dibangun dalam 1 hari dengan arsitektur data-driven, sehingga seluruh angka `TBD` dan grafik eksperimen final dapat diisi hanya dengan memperbarui file JSON dan aset gambar tanpa merombak layout atau kode komponen.

### 1.2 Target Audience & Kebutuhan Utama

| Segmen Audiens | Pertanyaan Utama yang Ingin Dijawab | Cara Website Melayani Mereka |
|---|---|---|
| **Juri Kompetisi** | Apakah metodologi valid, tidak ada data leakage, evaluasi objektif, dan relevan dengan kebijakan reskilling? | Menampilkan bukti rigor metodologi (5-Fold Stratified CV, `keep_default_na=False`, 3 jalur preprocessing paralel, perbandingan adil ML vs DL vs TabFM, dan kejujuran limitasi). |
| **Praktisi Data Science** | Kenapa model tertentu unggul? Apakah interaksi fitur berpengaruh? Bagaimana trade-off compute vs akurasi? | Diagram pipeline teknis, fitur eksplorasi 24 variabel, uji hipotesis interaksi fitur, tabel perbandingan komprehensif, dan panel evaluasi + XAI. |
| **Mahasiswa & Akademisi** | Bagaimana alur kerja CRISP-DM dari data mentah hingga model interpretabel? | Struktur naratif 8 bab yang runtut, definisi metrik yang jelas, dan visualisasi pipeline bertahap. |
| **Pembaca Umum** | Mengapa AI memengaruhi pekerjaan di 2030 dan karakteristik pekerjaan apa yang rentan? | Tipografi editorial yang nyaman dibaca, pacing naratif bertahap, visualisasi jelas tanpa jargon berlebihan, dan kesimpulan kebijakan yang kontekstual. |

### 1.3 Storytelling Concept
Mengusung struktur **Investigative Research Feature** (gaya laporan riset visual *The Pudding* / *Financial Times* / *Maglr editorial longread*) dalam 8 babak yang mengalir dari **Konteks Makro (Manusia & Kebijakan)** → **Bedah Data (Anatomi 40.000 Pekerjaan)** → **Rekayasa & Kompetisi Model (ML vs DL vs TabFM)** → **Pembuktian & Interpretasi (Evaluasi & XAI)** → **Aksi Kebijakan (Reskilling Nasional 2030)**.

### 1.4 Design Direction
**Immersive Editorial + Technical Research Showcase.**
- **Bukan** template SaaS landing page (tidak ada gradien biru-ungu, tidak ada kartu 3 kolom generik berikon sparkle, tidak ada fake terminal window, tidak ada testimonial fiktif).
- **Bukan** dashboard admin (tidak ada sidebar abu-abu penuh KPI card seragam yang menumpuk data mentah tanpa narasi).
- **Melainkan** majalah riset digital berbasis kertas hangat (*Warm Archival Paper*) yang diapit oleh sampul pembuka dan penutup dramatis (*Deep Ink Obsidian*), dengan tipografi serif editorial yang berwibawa, whitespace terencana, dan visualisasi data berakurasi tinggi.

### 1.5 Success Criteria (MVP 1 Hari)
1. Seluruh 8 section utama terimplementasi penuh dengan alur cerita utuh dan navigasi chapter aktif.
2. Seluruh data aktual dari `Input Data-Preprocessing.ipynb` terpetakan akurat, dan seluruh hasil yang belum tersedia tampil rapi dengan status `TBD` terstruktur (nol angka fiktif).
3. Komponen perbandingan 3 pendekatan model (ML, DL, TabFM) memiliki bobot visual setara dan dapat di-update dalam < 5 menit via file JSON.
4. Responsif tanpa cela di Desktop (`>= 1024px`), Tablet (`768px–1023px`), dan Mobile (`360px–767px`), tanpa horizontal overflow.
5. Skor Lighthouse target: Performance `>= 90`, Accessibility `>= 95`, Best Practices `>= 95`.
6. Mendukung `prefers-reduced-motion`, navigasi keyboard penuh, dan progressive enhancement (konten terbaca penuh meski JS dimatikan).
7. Berhasil build statis (`npm run build`) dan live di URL produksi Vercel melalui workflow GitHub.

---

## 2. Reference Analysis

### Keterbatasan Akses Referensi Langsung (Transparansi Wajib)
Pada sesi analisis ini, **browser otomasi Chrome DevTools tidak dapat terhubung ke sesi browser lokal** (error: `DevToolsActivePort` tidak aktif karena Chrome remote debugging belum dinyalakan), sehingga kedua URL publikasi Maglr berikut **tidak dapat diinspeksi secara visual piksel-demi-piksel secara langsung**:
- `https://netmotionsoftware.maglr.com/the-future-of-work/report`
- `https://gezondheidsgids.maglr.com/gids-in-gezondheid-2019/muziek-als-medicijn`

Sesuai aturan integritas, dokumen ini **tidak mengklaim telah melihat detail piksel, kode warna eksak, atau jenis font spesifik** yang tidak dapat dibuka di browser. Analisis di bawah didasarkan pada metadata publik yang terindeks dari kedua publikasi tersebut, dokumentasi resmi pola desain **Maglr Pro Editorial / Scrollytelling**, serta dokumentasi teknis resmi **Scrollama**, **GSAP ScrollTrigger**, dan **Quarto Closeread** yang dapat diakses penuh.

### 2.1 Analisis Referensi 1: Maglr — *The Future of Work* (NetMotion Software)
**Informasi Terverifikasi dari Sumber Publik:**
- Merupakan laporan riset digital interaktif (*interactive editorial report*) mengenai transformasi dunia kerja (kerja hibrida, tantangan produktivitas/teknologi, dan pergeseran persepsi ruang kerja) yang menggantikan format laporan PDF statis menjadi pengalaman baca web bertahap.
- Dibangun dengan pendekatan Maglr Pro: mengombinasikan **pembuka layar penuh (editorial opener)**, **pemecahan data menjadi bab-bab visual pendek**, **penggunaan whitespace untuk mengisolasi angka/temuan kunci**, dan **visualisasi data tertanam yang mengikuti ritme membaca**.
- **Catatan Keterbatasan Referensi:** Laporan Maglr jenis ini umumnya dioptimalkan kuat untuk desktop; jika ditiru mentah-mentah dengan positioning absolut seperti kanvas majalah cetak, pengalaman mobile akan pecah atau terasa kaku.

**Prinsip yang Diadopsi:**
- Struktur laporan berbasis bab (Chapter-based navigation + reading progress).
- Pemisahan tegas antara narasi editorial (kolom teks terukur 60–68 karakter per baris) dan panggung visual/data.
- Pacing lambat-cepat: tidak semua informasi dituang sekaligus; angka kunci diberi ruang bernapas sebelum masuk ke tabel/grafik mendalam.

### 2.2 Analisis Referensi 2: Maglr — *Muziek als Medicijn* (Gezondheidsgids)
**Informasi Terverifikasi dari Sumber Publik:**
- Merupakan fitur jurnalisme kesehatan/sains interaktif di platform Maglr yang mengangkat topik ilmiah (peran musik dalam mengurangi stres dan nyeri medis) untuk audiens campuran (praktisi dan masyarakat umum).
- Karakteristik pola interaktif Maglr Pro untuk topik ilmiah: menggunakan **content reveal bertahap saat digulir**, **elemen visual berlapis (foreground narasi vs background/sticky visual)**, dan **interaksi ringan berbasis eksplorasi pembaca** (seperti tab, switcher, atau step highlight) agar topik riset tidak terasa seperti makalah teks padat.

**Prinsip yang Diadopsi:**
- Menerjemahkan konsep sains/teknis (seperti preprocessing paralel, korelasi non-linear, SHAP) menjadi interaksi terarah (tabs, filter kelompok fitur, stepper pipeline).
- Transisi antar-keadaan (*state transitions*) yang lembut untuk mempertahankan fokus pembaca pada satu ide per layar.

### 2.3 Analisis Referensi Animasi & Scrollytelling

| Teknologi | Cara Kerja Inti | Kekuatan | Keterbatasan untuk Proyek Ini | Keputusan |
|---|---|---|---|---|
| **GSAP + ScrollTrigger** | Engine animasi JS + plugin pengikat scroll (`trigger`, `start/end`, `scrub`, `pin`, `onEnter`, `gsap.matchMedia()`). | Presisi tinggi untuk timeline Hero, scrubbed progress bar, step callback, dan cleanup otomatis saat berpindah breakpoint atau reduced-motion. | Ukuran bundle ~40–45 KB gzip (masih ringan jika di-load terpisah/defer), butuh disiplin agar tidak over-animate. | **DIPILIH (Single Scroll Engine)** |
| **Scrollama** | Wrapper tipis di atas `IntersectionObserver` (~3 KB) untuk menembakkan callback `onStepEnter` saat blok teks melewati garis ambang. | Sangat ringan dan idiomatik untuk pola teks bergulir + grafik sticky. | Tidak menyediakan timeline animasi (Hero, transisi SVG, progress bar). Memakai Scrollama *bersamaan* dengan GSAP ScrollTrigger menimbulkan dua observer/resize cycle yang redundant. | **TIDAK DIPASANG** (pola step-nya direplikasi rapi dengan `ScrollTrigger.create`) |
| **Quarto Closeread** | Ekstensi Markdown Quarto (`::: cr-section`) untuk menulis artikel scrollytelling dengan panel visual sticky di sisi teks. | Konsep luar biasa untuk jurnalisme data: 1 visual sticky, banyak *focus beat* narasi yang menyorot bagian berbeda dari visual yang sama. | Terikat ekosistem Quarto/Pandoc, bukan Astro. | **ADOPSI KONSEPTUAL SAJA** (pola komponen `ScrollySection.astro` + `ScrollyStep.astro`) |

### 2.4 Ringkasan: Adopsi vs. Hindari

| Diadopsi | Diadaptasi / Dihindari |
|---|---|
| Pembuka editorial layar penuh dengan hierarki tipografi kuat | Hindari layout kanvas absolut/fixed-pixel khas Maglr yang sulit responsif di mobile |
| Pola Closeread: 1 visual sticky + langkah narasi bergulir (Section 02 & 07) | Hindari pin panjang berlapis di setiap section yang membuat pembaca lelah (*scroll hijacking*) |
| Ritme visual bervariasi antar section (terang–batu–gelap, split–full–tabs) | Hindari *curtain transition* berat atau animasi parallax agresif yang memicu *layout shift* (CLS) |
| Navigasi bab yang memudahkan juri melompat langsung ke Evaluasi / XAI | Hindari suara/autoplay media atau overlay popup yang mengganggu alur baca |

---

## 3. Creative Direction & Design System

### 3.1 Visual Identity & Editorial Character
- **Konsep Visual:** *"Laporan Riset Kebijakan Masa Depan Kerja Indonesia"* — perpaduan ketajaman publikasi jurnalisme data modern dengan ketenangan arsip riset ilmiah.
- **Motif Identitas (Identity Motif):**
  1. **Garis Indeks & Nomor Bab Editorial (`01` s.d. `08`)** dengan aturan tipis horizontal (`1px solid`) sebagai penanda transisi babak.
  2. **Spektrum Risiko Otomatisasi (`0.00` — `1.00`)**: garis skala kontinu yang muncul sebagai motif visual di Hero, Challenge, dan XAI, menghubungkan langsung estetika dengan target regresi `automation_risk_score`.
- **Dials Desain (Kontrol Konsistensi):**
  - **Energy:** `2 / 3` (Tegas dan berkarakter melalui kontras tipografi dan perpindahan kanvas gelap–terang, bukan meriah atau penuh neon).
  - **Rhythm:** `3 / 3` (Bervariasi antar section: tidak ada dua section berurutan yang memakai struktur grid identik).
  - **Motion:** `2 / 3` (Koreografi terarah pada Hero, progress bar, sticky narrative step, dan pipeline reveal; nol animasi loop/bounce tanpa tujuan).

### 3.2 Color Palette (Terverifikasi WCAG 2.1 AA secara Matematis)

Semua pasangan warna berikut telah dihitung rasio kontrasnya menggunakan rumus luminance WCAG 2.1 (ambang minimum: `>= 4.5:1` teks normal, `>= 3.0:1` teks besar dan batas komponen non-teks):

#### A. Surface & Neutral Tokens

| Token CSS | Nama | Hex | Fungsi Utama |
|---|---|---|---|
| `--bg-paper` | Warm Archival Paper | `#F6F4EF` | Latar baca utama (Sections 02, 03, 05, 07) |
| `--bg-surface` | Pure Editorial White | `#FFFFFF` | Kartu data, tabel perbandingan, panggung grafik (Section 06) |
| `--bg-stone` | Warm Stone | `#EAE6DD` | Pita pemisah tonal (Section 04 Data Preparation & callout box) |
| `--bg-obsidian` | Deep Ink Obsidian | `#121619` | Kanvas pembuka & penutup dramatis (Section 01 Hero & Section 08 Conclusion) |
| `--ink-primary` | Deep Ink | `#121619` | Teks utama di latar terang (`16.55:1` di Paper, `18.19:1` di White — PASS) |
| `--ink-secondary` | Slate Charcoal | `#454C52` | Subjudul & teks pendukung di Paper (`7.93:1` — PASS) |
| `--ink-muted` | Ash Grey | `#5B6268` | Caption, label sumbu grafik, metadata (`5.63:1` di Paper — PASS) |
| `--ink-on-dark` | Soft Paper | `#F6F4EF` | Teks utama di Obsidian (`16.55:1` — PASS) |
| `--ink-on-dark-muted` | Cool Mist | `#C2C8CE` | Subjudul & metadata di Obsidian (`10.78:1` — PASS) |
| `--border-subtle` | Warm Hairline | `#8C887E` | Garis pemisah & border komponen non-teks (`3.22:1` di Paper — PASS UI 3:1) |
| `--border-strong` | Charcoal Rule | `#6E6B63` | Fokus border, garis tabel utama, kontrol aktif (`4.84:1` di Paper — PASS) |

#### B. Accent & Semantic Data Palette

| Token CSS | Nama | Hex | Rasio Kontras Terverifikasi | Aturan Pemakaian (Ketat) |
|---|---|---|---|---|
| `--accent-risk` | Signal Vermilion | `#B82E1A` | `5.55:1` di Paper, `6.10:1` di White, `6.10:1` (teks putih di atasnya) | **Satu aksen editorial utama:** penanda risiko otomatisasi tinggi, angka sorotan krusial, indikator bab aktif. Tidak disebar ke semua tombol/ikon. |
| `--accent-risk-dark` | Warm Coral | `#F06A54` | `5.97:1` di Obsidian | Aksen khusus di latar gelap (Hero & Conclusion). |
| `--model-ml` | Deep Cobalt | `#1D4E89` | `8.39:1` di White, `7.63:1` di Paper | Identitas seri data **Conventional ML** (setara visual). |
| `--model-dl` | Deep Teal | `#17665E` | `6.78:1` di White, `6.17:1` di Paper | Identitas seri data **Deep Learning** (setara visual). |
| `--model-tabfm` | Warm Ochre | `#8F510D` | `6.27:1` di White, `5.70:1` di Paper | Identitas seri data **Tabular Foundation Models** (setara visual — sengaja tidak memakai merah aksen agar tidak memihak sebelum ada bukti evaluasi). |
| `--status-tbd-bg` | Stone Tint | `#EFECE4` | Dipasangkan dengan `--ink-secondary` (`#3E454B`, `7.81:1`) | Latar badge & blok status `TBD` (jujur, tenang, non-alarmist). |

> **Aturan Larangan Visual:** Dilarang menggunakan gradien biru-ungu/neon, radial blur orb dekoratif, glow di seluruh kartu, glassmorphism di banyak elemen sekaligus (maksimal 1 elemen: sticky top bar dengan `backdrop-filter: blur(8px)`), atau ikon dekoratif AI (sparkle/robot/magic).

### 3.3 Typography Recommendation

Pemilihan typeface didasarkan pada karakter produk (**Riset Masa Depan Kerja Indonesia**), bukan font default AI:

| Peran | Typeface | Sumber Instalasi | Alasan Pemilihan |
|---|---|---|---|
| **Display & Editorial Headings** | **Newsreader** (Variable, Optical Size) | `@fontsource-variable/newsreader` | Serif editorial modern yang dirancang khusus untuk bacaan panjang digital; memberi wibawa jurnalisme investigatif yang kontras dengan angka teknis. |
| **Body, UI, & Navigation** | **Plus Jakarta Sans** (Variable) | `@fontsource-variable/plus-jakarta-sans` | Sans-serif geometris-humanis rancangan foundry Indonesia (Tokotype); sangat jernih untuk bahasa Indonesia, tabel, dan layar mobile, sekaligus memperkuat identitas lokal proyek. |
| **Data, Metrics & Identifiers** | **IBM Plex Mono** (400, 500) | `@fontsource/ibm-plex-mono` | Digunakan **khusus** untuk angka tabular (`font-variant-numeric: tabular-nums`), skor metrik (`RMSE`, `MAE`, `R²`), dan nama kolom dataset (`automation_risk_score`). Dilarang dipakai sebagai judul besar dekoratif. |

#### Fluid Type Scale (`clamp()`)

| Level | CSS Variable | Formula `clamp()` | Line Height | Tracking |
|---|---|---|---|---|
| **Hero H1** | `--text-hero` | `clamp(2.35rem, 5.2vw, 4.75rem)` | `1.05` | `-0.025em` |
| **Section H2** | `--text-h2` | `clamp(1.85rem, 3.2vw, 3.1rem)` | `1.12` | `-0.02em` |
| **Subheading H3** | `--text-h3` | `clamp(1.25rem, 1.8vw, 1.65rem)` | `1.25` | `-0.01em` |
| **Lead Paragraph** | `--text-lead` | `clamp(1.08rem, 1.35vw, 1.3rem)` | `1.6` | `0` |
| **Body Copy** | `--text-body` | `clamp(1rem, 1.05vw, 1.0625rem)` | `1.7` | `0` |
| **Editorial Caption / Meta** | `--text-meta` | `0.875rem` (14px minimum) | `1.45` | `0.02em` |
| **Stat Figure (Hero/KPI)** | `--text-stat` | `clamp(2rem, 3.5vw, 3.5rem)` | `1.0` | `-0.03em` |

### 3.4 Layout Principles & Spacing System
- **Max Reading Container:** `1240px` (`--container-wide`) untuk grid data/grafik; `720px` (`--container-prose`) untuk kolom narasi panjang (`60–72ch`) agar mata tidak cepat lelah.
- **Spacing Scale (Base 4px/8px):**
  - Micro: `4px`, `8px`, `12px`, `16px`.
  - Component: `24px`, `32px`, `48px`.
  - Section Vertical Rhythm (bervariasi, bukan seragam):
    - Desktop: `clamp(4.5rem, 8vw, 8rem)` untuk section standar; `clamp(6rem, 10vw, 10rem)` untuk transisi babak besar.
    - Mobile: dipangkas ~50% (`3rem` hingga `4.5rem`) agar tidak ada ruang kosong berlebih saat menggulir di ponsel.
- **Border Radius Hierarchy:**
  - `0px` / `2px`: garis editorial, tabel riset, kotak kutipan.
  - `6px`: kartu data, tab panel, chart frame.
  - `999px`: hanya untuk indicator step atau tombol skip/nav pill jika dibutuhkan — **tidak** membuat semua kartu dan tombol berbentuk pill.
- **Elevation (Shadow):** Hampir seluruh permukaan tampil **flat** dengan batas tipis (`1px solid`) untuk estetika cetak-editorial. Shadow lembut hanya diizinkan pada maksimum 2 elemen: sticky navbar saat scroll dan panel drawer menu mobile.

### 3.5 Image & Visual Direction
Karena deadline 1 hari dan sifat proyek berbasis riset data, visualisasi dibagi menjadi 3 kelas aset yang saling melengkapi:
1. **Editorial Generative/Vector Art (Inline SVG):** Ilustrasi abstrak terukur (spektrum risiko pekerjaan di Hero, diagram alokasi anggaran di Challenge, diagram 3-jalur preprocessing di Data Preparation) — 0 KB permintaan jaringan tambahan, tajam di layar Retina, dan 100% selaras palet warna.
2. **Interactive Data Charts (Chart.js):** Grafik komparasi model, waktu training vs akurasi, dan ranking feature importance yang dirender dari JSON.
3. **Notebook Figure Slots (High-DPI PNG/SVG dari Kaggle):** Slot responsif dengan zoom/caption untuk grafik statistik kompleks (Distribusi Target + Q-Q Plot, Heatmap Korelasi 20×20, Heatmap Interaksi 5×5, Residual Plot, SHAP Summary Beeswarm). Saat belum diekspor dari Kaggle, slot menampilkan **Blueprint Placeholder State** yang informatif (menjelaskan gambar apa yang akan masuk dan dari sel notebook mana asalnya), bukan kotak abu-abu kosong.

### 3.6 Animation Principles
1. **Narrative Function First:** Setiap animasi harus membantu orientasi pembaca (menunjukkan progres, menghubungkan teks dengan grafik, atau memperlihatkan alur transformasi data).
2. **GPU-Only Properties:** Hanya menganimasikan `transform` (`translate`, `scale`) dan `opacity` (serta `stroke-dashoffset` pada SVG) agar 0 Layout Shift (CLS = 0) dan stabil di 60fps.
3. **No Perpetual Loops:** Tidak ada elemen yang memantul (*bounce*) atau berkedip (*pulse*) terus-menerus.
4. **Instant Readability Fallback:** Elemen HTML dirender terlihat secara default di CSS; animasi masuk hanya diterapkan jika JS aktif (`html.js-ready`) dan `prefers-reduced-motion: no-preference`.

---

## 4. Information Architecture

### 4.1 Struktur Keseluruhan Website (Single-Page Editorial Longread)
Website dibangun sebagai **satu halaman WebStory kontinu** (`src/pages/index.astro`) dengan anchor semantik per babak. Pendekatan single-page dipilih karena:
- Mempertahankan alur *scrollytelling* tak terputus dari masalah → data → pemodelan → kesimpulan.
- Memudahkan juri meninjau keseluruhan presentasi tanpa terputus perpindahan halaman, namun tetap bisa melompat instan ke babak tertentu lewat navigasi bab.

### 4.2 Urutan 8 Section & Anchor Map

| No | Anchor ID | Nama Bab | Fokus Naratif | Tonal Kanvas |
|---|---|---|---|---|
| **01** | `#hero` | Indonesia 2030: Siapa yang Tergantikan AI? | Pengait emosional & identitas riset | Deep Obsidian (`#121619`) |
| **02** | `#challenge` | The Challenge: Ketika AI Mengubah Dunia Kerja | Konteks reskilling & keterbatasan anggaran | Warm Paper (`#F6F4EF`) |
| **03** | `#data` | Know the Data: Memahami Karakteristik Dunia Kerja | Anatomi 40.000 baris, 24 fitur, kualitas data & temuan EDA | Pure White / Warm Paper |
| **04** | `#preparation` | Data Preparation: Dari Data Mentah Menjadi Data Siap Model | 5-Fold Stratified CV & 3 jalur preprocessing paralel | Warm Stone (`#EAE6DD`) |
| **05** | `#models` | The Model Battle: Tiga Pendekatan, Satu Tujuan | Pertarungan adil ML vs DL vs TabFM + matriks perbandingan | Warm Paper (`#F6F4EF`) |
| **06** | `#evaluation` | Model Evaluation: The Verdict | Evaluasi objektif MAE/MSE/RMSE/R², residual & efisiensi | Pure White (`#FFFFFF`) |
| **07** | `#xai` | Explainable AI: Behind the Prediction | Feature importance, SHAP & interpretasi karakteristik kerja | Warm Paper (`#F6F4EF`) |
| **08** | `#conclusion` | Conclusion: Preparing the Future of Work | Ringkasan, implikasi kebijakan, limitasi, tim & referensi | Deep Obsidian (`#121619`) |

### 4.3 Sistem Navigasi (Tanpa Dead Links)
1. **Top Reading Bar (Sticky Compact, tinggi `56px`):**
   - Kiri: Identitas singkat `IGNITE 2026` (klik → kembali ke `#hero`).
   - Tengah (Desktop `>= 1024px`): Indikator bab aktif saat ini (mis. `04 / 08 · Data Preparation`) + tombol daftar isi (`Daftar Bab`) yang membuka popover/drawer daftar 8 section.
   - Kanan (Desktop): Tautan pintas cepat ke 4 titik evaluasi utama yang paling dicari juri (`Data`, `Model`, `Evaluasi`, `XAI`) + tombol `Daftar Bab` (semua mengarah ke `#id` yang benar-benar ada).
   - Bawah Top Bar: **Reading Progress Line** (`2px` tinggi, warna `--accent-risk`) yang tersinkronisasi halus dengan scroll halaman.
2. **Side Chapter Rail (Khusus Desktop `>= 1280px`):**
   - Indikator vertikal minimalis di sisi kanan dengan 8 titik + nomor bab (`01`–`08`) yang menampilkan tooltip nama bab saat hover/focus keyboard.
3. **Mobile Navigation (`< 1024px`):**
   - Top bar ringkas (`52px`): judul singkat + indikator bab aktif (`03/08`) + tombol berlabel jelas `Bab` (bukan ikon hamburger kosong tanpa label) dengan tap target minimal `44×44px` yang membuka slide-over drawer berisi 8 bab dan dapat ditutup dengan tombol `Tutup` atau tombol `Escape`.

### 4.4 Hubungan Naratif Antarsection (Storytelling Bridge)
Setiap section ditutup dengan satu kalimat jembatan (*narrative transition line*) menuju section berikutnya:
- `01 → 02`: Dari pertanyaan besar ("Siapa yang tergantikan?") ke urgensi kebijakan (Program Reskilling Nasional).
- `02 → 03`: Untuk memprioritaskan anggaran secara akurat, kita harus membedah data 40.000 profil pekerjaan terlebih dahulu.
- `03 → 04`: Temuan data (kategori `"None"`, skala timpang, potensi sinyal non-linear/interaksi) menentukan cara data harus disiapkan.
- `04 → 05`: Tiga jalur preprocessing paralel (`tree`, `nn`, `tabfm`) membuka panggung perbandingan yang adil bagi tiga paradigma model.
- `05 → 06`: Setelah ketiga paradigma bertanding pada 5-Fold CV yang identik, saatnya mengukur performa secara objektif.
- `06 → 07`: Skor prediksi yang akurat belum cukup bagi pembuat kebijakan; kita harus memahami *mengapa* suatu pekerjaan berisiko tinggi.
- `07 → 08`: Menerjemahkan temuan model dan interpretasi fitur menjadi rekomendasi strategis Program Reskilling Nasional 2030.

---

## 5. Section-by-Section Design Specification

---

### SECTION 01 — HERO: `INDONESIA 2030: SIAPA YANG TERGANTIKAN AI?`

- **Section Objective:** Membangun impresi editorial yang kuat dalam 3 detik pertama, memperkenalkan tema kompetisi Data Science IGNITE 2026, serta mengarahkan pembaca masuk ke narasi.
- **Content Requirements:**
  - Label identitas kompetisi (teks editorial biasa, bukan pill badge bercahaya): `DATA SCIENCE IGNITE 2026 · LAPORAN RISET & PEMODELAN`.
  - Main Headline (`H1`): `Indonesia 2030: Siapa yang Tergantikan AI?`
  - Supporting Subtitle: Penjelasan ringkas 2 kalimat mengenai pemodelan prediksi `automation_risk_score` pada 40.000 profil pekerjaan untuk mendukung prioritas Program Reskilling Nasional.
  - Metadata Bar: Identitas Tim (`[Nama Tim — TBD]`), Anggota Tim (`[Daftar Anggota — TBD]`), Tahun/Dataset (`40.000 Profil Pekerjaan · 24 Karakteristik`).
  - Primary Action: Tautan jangkar spesifik `Mulai Membaca Laporan` (scroll halus ke `#challenge`) dan tautan sekunder `Langsung ke Perbandingan Model` (scroll ke `#models`).
- **Layout Description:**
  - Kanvas `#121619` (Obsidian), grid asimetris 12 kolom pada desktop: kolom kiri (7 kolom) memegang headline, subtitle, CTA, dan metadata; kolom kanan (5 kolom) memegang visual editorial SVG spektrum risiko `0.00 → 1.00`.
  - Tinggi section menggunakan `min-height: min(100svh, 900px)` di desktop dan `auto` dengan padding terukur di mobile (menghindari jebakan `100vh`).
- **Visual Elements:**
  - **Editorial Risk Spectrum SVG:** Visual vektor presisi berupa 24 garis fitur yang berkonvergensi menuju skala risiko `0.00` hingga `1.00`, dengan titik fokus warna Coral (`#F06A54`). Tidak memakai stok foto generik atau robot 3D.
- **Interaction Behavior:** Klik `Mulai Membaca Laporan` menggulir halus ke `#challenge`. Hover/focus pada tautan navigasi menampilkan underline tegas.
- **Animation Specification:**
  - One-shot `gsap.timeline()` saat halaman siap (`js-ready`): (1) teks metadata & headline muncul berurutan (`y: 20 → 0`, `opacity: 0 → 1`, durasi `0.65s`, stagger `0.08s`); (2) garis SVG spektrum risiko tergambar (`stroke-dashoffset`, durasi `0.9s`); (3) garis vertikal scroll indicator muncul lembut (statis setelah masuk, tanpa bounce loop).
- **Desktop Behavior:** Split 7/5 berdampingan, tipografi `H1` mencapai `4.75rem`, metadata bar horizontal di tepi bawah Hero.
- **Mobile Behavior:** Satu kolom vertikal: headline & subtitle di atas, visual SVG spektrum dipadatkan menjadi strip horizontal ringkas di bawah CTA, metadata menjadi daftar vertikal rapat.
- **Required Assets:** Custom Inline SVG `HeroSpectrum.svg`, font `Newsreader`, `Plus Jakarta Sans`, `IBM Plex Mono`.
- **Placeholder Requirements:** Nama Tim, Nama Anggota Tim, dan Logo Tim/Kompetisi (`[Nama Tim — TBD]`, `[Logo — TBD]`).

---

### SECTION 02 — THE CHALLENGE: `Ketika AI Mengubah Dunia Kerja`

- **Section Objective:** Membingkai masalah dunia nyata (konteks fiktif Kementerian Transformasi Tenaga Kerja) sehingga pembaca memahami *mengapa* memprediksi `automation_risk_score` penting secara ekonomi dan sosial.
- **Content Requirements:**
  - 4 Beat Narasi (selaras panduan kompetisi):
    1. **Gelombang Adopsi AI 2030:** Otomatisasi kini merambah bukan hanya pekerjaan fisik rutin, tetapi juga tugas analitis dan administratif.
    2. **Pergeseran Karakteristik Pekerjaan:** Risiko suatu profesi tidak ditentukan oleh nama jabatannya semata, melainkan kombinasi repetisi tugas, kreativitas, interaksi sosial, regulasi, dan kematangan alat AI.
    3. **Program Reskilling Nasional:** Kementerian Transformasi Tenaga Kerja perlu melatih ulang pekerja yang paling rentan sebelum disrupsi meluas.
    4. **Keterbatasan Anggaran & Kebutuhan Model Prediktif:** Anggaran pelatihan terbatas; pemerintah memerlukan sistem skor objektif (`automation_risk_score` 0–1) untuk memprioritaskan intervensi tepat sasaran.
- **Layout Description:**
  - **Pola Closeread Sticky Split-Screen (Desktop `>= 1024px`):**
    - Kolom kiri (45% lebar): 4 blok narasi editorial (`ScrollyStep`) dengan jarak vertikal memadai agar tiap beat mendapat fokus penuh saat digulir.
    - Kolom kanan (55% lebar): Panggung visual `position: sticky; top: 88px` yang berubah state seiring langkah aktif (`step 1` → `step 4`).
- **Visual Elements:**
  - 4 State Visual SVG/Editorial di Sticky Panel:
    - State 1: Tipografi besar angka target `2030` + kontras tugas rutin vs kreatif.
    - State 2: Diagram radar/matriks sederhana dimensi pekerjaan (Repetisi, Kreativitas, Regulasi, Kematangan AI).
    - State 3: Visualisasi corong prioritas Program Reskilling Nasional (40.000 profil pekerjaan → pemetaan risiko).
    - State 4: Visualisasi kendala anggaran (ilustrasi perbandingan alokasi merata tanpa model vs alokasi terarah berbasis prediksi `automation_risk_score`).
- **Interaction Behavior:**
  - Di desktop, perubahan state visual mengikuti scroll secara otomatis, **plus** tombol navigasi step manual (`1 / 2 / 3 / 4`) di bagian bawah panel sticky agar pengguna keyboard atau juri yang tidak ingin scroll panjang bisa mengeklik antar state.
- **Animation Specification:**
  - `ScrollTrigger.create` pada tiap `.scrolly-step` (`start: 'top 55%'`, `end: 'bottom 45%'`) memicu perpindahan class `data-active-step="1..4"` dan crossfade `opacity`/`transform` halus (`0.35s`) pada panel visual sticky.
- **Desktop Behavior:** Split-screen 2 kolom dengan panel kanan sticky.
- **Mobile Behavior:** **Tidak menggunakan sticky split-screen** (untuk menghindari ruang sempit). Berubah menjadi urutan vertikal 4 kartu editorial terpadu: tiap beat menampilkan visual kompaknya tepat di atas narasi teksnya.
- **Required Assets:** 4 komposisi Inline SVG / komponen editorial (`ChallengeVisual.astro`).
- **Placeholder Requirements:** Tidak ada angka statistik eksternal fiktif; hanya menggunakan angka resmi dari guidebook kompetisi (`2030`, `40.000` profil pekerjaan, `24` karakteristik, skala target `0–1`).

---

### SECTION 03 — KNOW THE DATA: `Memahami Karakteristik Dunia Kerja`

- **Section Objective:** Memperkenalkan dataset kompetisi secara transparan dan memperlihatkan hasil eksplorasi awal yang dirancang di Notebook 01 (`Input Data-Preprocessing.ipynb`).
- **Content Requirements:**
  1. **Dataset Overview (Fakta Terverifikasi):** `40.000` total profil pekerjaan (`JOB_00001`–`JOB_40000`), `32.000` training (80%), `8.000` testing (20%), `24` fitur prediktor (`4` kategorikal + `20` numerik), `1` target regresi (`automation_risk_score`, skala 0–1).
  2. **Feature Taxonomy Explorer (24 Fitur Aktual dari Notebook 01, 4 Klaster Tematik):**
     - *Klaster 1 — Identitas & Kualifikasi (5):* `job_role` (20 profesi), `industry_sector` (10 sektor), `education_level` (ordinal: High School < Bachelor < Master < PhD), `experience_required_years`, `domain_specific_knowledge_level`.
     - *Klaster 2 — Sifat Tugas & Human Skills (7):* `task_repetition_level`, `creativity_requirement`, `physical_labor_level`, `analytical_complexity`, `social_interaction_level`, `communication_requirement`, `team_collaboration_level`.
     - *Klaster 3 — Eksposur & Kematangan AI (5):* `ai_tool_availability` (catatan: `"None"` = kategori sah), `ai_tool_maturity_score`, `percent_tasks_automatable`, `ai_dependency_current`, `ai_dependency_future`.
     - *Klaster 4 — Ekonomi, Regulasi & Risiko (7):* `avg_salary_idr`, `job_growth_rate` (bisa negatif), `skill_complexity_score`, `regulation_strictness_level`, `ethical_risk_level`, `training_hours_needed`, `job_demand_index`. *(Total tepat = 5 + 7 + 5 + 7 = 24 fitur).*
  3. **Data Quality Scorecard (7 Pemeriksaan Aktual Sel 2.1 Notebook):**
     - Missing value (0 train / 0 test — tidak ada imputasi; menunggu konfirmasi angka final output).
     - Penanganan `"None"` pada `ai_tool_availability` (`keep_default_na=False` agar tidak salah dianggap NaN).
     - Duplikat baris & integritas ID.
     - Validasi rentang `[0, 1]` pada fitur `UNIT_COLS` dan keabsahan nilai negatif `job_growth_rate`.
     - Pemeriksaan outlier IQR & keputusan tidak membuang baris.
     - Pemeriksaan kategori baru di test (unseen categories) & Covariate Shift (KS 2-samp, Chi-square, Adversarial Validation AUC: `TBD`).
  4. **EDA Deep Dive Tabs:**
     - Tab A: **Distribusi Target (`automation_risk_score`)** — Histogram, Boxplot, Q-Q vs Uniform, Baseline Rata-rata (`TBD`).
     - Tab B: **Kategorikal & Profesi** — Rata-rata risiko per `job_role`, `industry_sector`, `education_level`, `ai_tool_availability` + Kruskal-Wallis & eta-squared (`TBD`).
     - Tab C: **Korelasi, Multikolinearitas & Non-Linearitas** — Spearman/Pearson, VIF, Mutual Information, dan kurva 20-kuantil (`TBD`).
     - Tab D: **Uji Interaksi Fitur & Covariate Shift** — Menjelaskan desain eksperimen penting dari Sel 2.7 Notebook (perbandingan Ridge linear vs Boosting aditif vs Boosting penuh untuk menguji apakah sinyal datang dari interaksi fitur) + Adversarial Validation AUC (`TBD`).
- **Layout Description:**
  - Strip ringkasan 4 angka fakta di atas (bergaris tipis horizontal, bukan kartu berbayang generik).
  - Grid asimetris: Feature Taxonomy Explorer dengan filter klaster interaktif (tabs + daftar ringkas yang memperlihatkan nama kolom monospace, tipe data, dan deskripsi Bahasa Indonesia).
  - Blok callout khusus (`Data Integrity Highlight`) menyoroti penemuan krusial `"None"` pada `ai_tool_availability`.
  - Panel EDA 4-tab yang menampung slot chart/gambar notebook + ringkasan temuan (`TBD`).
- **Visual Elements:** Bar rasio 80/20 Train-Test, tabel Data Quality Scorecard, slot grafik EDA (`ChartFrame` / `FigureFrame` berstatus `TBD`).
- **Interaction Behavior:**
  - Filter klaster fitur (`Semua (24)` | `Identitas (5)` | `Tugas & Human (7)` | `Eksposur AI (5)` | `Ekonomi & Regulasi (7)`) bekerja instan di sisi klien dengan tombol keyboard-accessible (`role="tablist"`).
  - Switcher tab EDA berpindah panel tanpa reload dan mempertahankan tinggi minimum agar tidak melompat.
- **Animation Specification:** Reveal halus sekali pakai (`once: true`, `opacity: 0 → 1`, `y: 16 → 0`) saat bagian Scorecard dan EDA memasuki viewport. Tidak ada animasi pada perpindahan filter fitur selain transisi CSS cepat (`150ms`) agar responsif.
- **Desktop Behavior:** Filter 1 baris horizontal, daftar fitur 2 kolom rapi, panel EDA menampilkan visual (65%) + catatan interpretasi (35%) berdampingan.
- **Mobile Behavior:** Filter tab dapat di-scroll horizontal dengan indikator tepi halus (atau wrap rapi 2 baris), daftar fitur 1 kolom, panel EDA bertumpuk (visual di atas, catatan di bawah).
- **Required Assets:** Data JSON terstruktur `src/data/dataset.json` (24 fitur aktual); slot gambar/data EDA (`TBD` sampai ekspor Kaggle).
- **Placeholder Requirements:** Semua angka statistik hasil eksekusi (mean/SD target, % `"None"`, jumlah outlier IQR, VIF, skor MI, skor Ridge vs Boosting Aditif vs Penuh, `ADV_AUC`) wajib bertanda `TBD`.

---

### SECTION 04 — DATA PREPARATION: `Dari Data Mentah Menjadi Data Siap Model`

- **Section Objective:** Memperlihatkan ketelitian engineering tim dalam mencegah *data leakage* dan merancang **tiga jalur preprocessing paralel** yang adil untuk ML, DL, dan TabFM (sesuai tepat dengan Sel 3.1–3.7 `Input Data-Preprocessing.ipynb`).
- **Content Requirements:**
  - **Prinsip Utama:** Satu skema `5-Fold Stratified Cross-Validation` berbasis 10 desil target (`SEED = 42`), urutan baris dan ID identik di seluruh jalur.
  - **Tahapan Aktual dari Notebook 01:**
    1. *Ingest Aman:* `pd.read_csv(..., keep_default_na=False, na_values=[""])`.
    2. *Validasi & Keputusan Kualitas:* Tanpa imputasi (0 missing), tanpa penghapusan outlier/duplikat.
    3. *Train-Validation Split Bersama:* `train_meta.parquet` & `test_meta.parquet` (5-Fold Stratified pada desil target).
    4. *Percabangan 3 Jalur Preprocessing Paralel:*
       - **Jalur `tree` (`X_tree.parquet`):** Untuk LightGBM, XGBoost, CatBoost, Random Forest, HistGB → `education_level` ordinal (`int8`), 3 nominal ber-dtype `category`, numerik mentah apa adanya.
       - **Jalur `nn` (`X_nn_num`, `X_nn_cat`, `X_nn_onehot` + `nn_preprocessor.joblib`):** Untuk MLP, FT-Transformer, TabNet → `log1p` pada kolom skala besar miring (`|skew| > 1`, daftar eksak `TBD`), `StandardScaler` (di-fit hanya pada train), `education_level` ordinal + scaling, 3 nominal sebagai integer index (embedding) & one-hot via `ColumnTransformer`.
       - **Jalur `tabfm` (`X_tabfm.parquet`):** Untuk TabPFN 2.5, TabM, TabDPT, TabICLv2 → nilai numerik mentah, `education_level` ordinal (`int8`), 3 nominal bertipe string beserta indeks `TABFM_CAT_IDX`.
    5. *Status Feature Engineering & Selection (Transparansi Wajib):* Kotak catatan metodologis yang secara jujur menyatakan bahwa berdasarkan Notebook 01 Sel 3.1, **Feature Engineering sengaja ditunda hingga pasca-baseline** agar kontribusi setiap fitur baru dapat diukur secara objektif terhadap skor baseline; hasil eksperimen FE/FS lanjutan bertanda `TBD`.
- **Layout Description:**
  - Latar Warm Stone (`#EAE6DD`) untuk membedakan babak engineering ini dari babak analisis data.
  - **Interactive Pipeline Blueprint:** Diagram SVG alir horizontal (Desktop) / vertikal (Mobile) di atas, dipasangkan dengan 3 kartu spesifikasi jalur (`tree`, `nn`, `tabfm`) dan tabel Keputusan Preprocessing (`Topik | Keputusan | Alasan`) yang disarikan langsung dari Sel 3.1.
- **Visual Elements:** Custom Responsive SVG Pipeline Diagram (Raw CSV → 5-Fold CV Split → 3 cabang berwarna `--model-ml`, `--model-dl`, `--model-tabfm` → Output Parquet & Joblib).
- **Interaction Behavior:** Mengklik salah satu cabang (`Tree` / `NN` / `TabFM`) pada diagram atau tombol pemilih akan menyorot jalurnya di SVG dan menampilkan detail transformasi serta file output `.parquet`-nya.
- **Animation Specification:** Saat section masuk viewport, garis konektor SVG pipeline tergambar berurutan dari kiri ke kanan (`stroke-dashoffset`, `once: true`, durasi `0.8s`), diikuti highlight jalur default (`Semua Jalur`).
- **Desktop Behavior:** Diagram alur horizontal 4 tahap dengan 3 cabang paralel sejajar di bawahnya.
- **Mobile Behavior:** Diagram beralih ke versi vertikal ringkas (atau accordion 3 jalur `Tree`, `NN`, `TabFM` yang mudah ditekan dengan tap target `>= 44px`).
- **Required Assets:** Komponen SVG `PrepPipelineDiagram.astro`, data terstruktur `src/data/preprocessing.json`.
- **Placeholder Requirements:** Daftar eksak `LOG_COLS` hasil runtime, jumlah kolom akhir `X_nn_onehot`, serta status eksperimen lanjutan Feature Engineering & Feature Selection (`TBD`).

---

### SECTION 05 — THE MODEL BATTLE: `Tiga Pendekatan, Satu Tujuan`

- **Section Objective:** Menyajikan perbandingan tiga paradigma pemodelan (**Conventional ML**, **Deep Learning**, dan **Tabular Foundation Models**) secara objektif dan setara, membingkai kecepatan vs. akurasi sebagai **hipotesis ilmiah yang diuji**.
- **Content Requirements:**
  - Framing Hipotesis: Menjelaskan mengapa tim menguji 3 paradigma berbeda pada dataset tabular 40.000 baris (apakah GBDT masih tak tergoyahkan, apakah arsitektur DL tabular mampu menangkap interaksi halus, dan apakah TabFM generasi baru mampu menawarkan keseimbangan kecepatan dan akurasi yang kompetitif).
  - **3 Kartu/Panel Paradigma Setara** (ML, DL, TabFM) — detail skema lengkap pada **Bagian 6**.
  - **Comparison Matrix Table** (6 baris wajib: Training time, Inference time, MAE, RMSE, R², Complexity × 3 kolom ML, DL, TabFM — seluruh nilai `TBD`).
  - **Visualisasi Trade-off Waktu vs Akurasi** (Chart.js scatter/grouped bar berstatus `TBD`).
- **Layout Description:**
  - Header editorial + pernyataan hipotesis di atas.
  - 3 kolom setara pada desktop (`grid-template-columns: repeat(3, minmax(0, 1fr))`) untuk kartu pendekatan ML, DL, TabFM — memiliki dimensi, tipografi, dan hierarki yang **seimbang** agar tidak ada bias visual ke salah satu kandidat sebelum hasil keluar.
  - Di bawahnya: Tabel Perbandingan Utama (`ComparisonTable.astro`) full-width dengan header sticky, diikuti panel Grafik Trade-off (`ChartFrame.astro`).
- **Visual Elements:** Garis aksen atas tipis ber-kode warna semantik yang merujuk legenda paradigma (`#1D4E89` ML, `#17665E` DL, `#8F510D` TabFM — berfungsi sebagai pengenal seri data, bukan hiasan acak), tabel riset bergaya jurnal, dan slot Chart.js.
- **Interaction Behavior:**
  - Tombol toggle detail (`Lihat Konfigurasi & Catatan` / accordion) pada tiap panel model untuk membuka konfigurasi eksperimen, daftar algoritma kandidat, kelebihan, dan keterbatasan tanpa membuat kartu terlalu panjang.
  - Pada tabel perbandingan: tombol pengurutan / highlight metrik (aktif saat data numerik terisi; saat masih `TBD`, menampilkan keterangan status jujur *"Menunggu hasil eksperimen 5-Fold CV"*).
- **Animation Specification:** Staggered entrance lembut (`0.08s` antar kartu, `once: true`) saat 3 kartu masuk viewport. Tidak ada animasi hover berlebihan yang menggeser layout.
- **Desktop Behavior:** 3 kartu berdampingan + tabel perbandingan penuh 4 kolom + panel chart lebar.
- **Mobile Behavior:** Tab switcher (`ML` | `DL` | `TabFM` | `Semua`) atau stack vertikal kartu agar mudah dibandingkan tanpa scroll berulang; tabel perbandingan menggunakan kontainer scroll horizontal berindikator (`overflow-x: auto` dengan shadow tepi dan kolom `Parameter` sticky di kiri).
- **Required Assets:** `src/data/models.json`, `ModelCard.astro`, `ModelComparisonTable.astro`, `ModelTradeoffChart.astro`.
- **Placeholder Requirements:** **100% angka metrik, training time, inference time, complexity rating, dan visualisasi hasil bertanda `TBD`** sampai eksperimen selesai.

---

### SECTION 06 — MODEL EVALUATION: `The Verdict: Mengukur Performa Model`

- **Section Objective:** Menyajikan evaluasi model secara objektif, transparan, dan mudah dipahami baik oleh juri teknis maupun pembaca kebijakan.
- **Content Requirements:**
  1. **Metric Explainer Strip (Fakta Metodologis):** Penjelasan ringkas namun tajam mengenai 4 metrik regresi (`MAE`, `MSE`, `RMSE`, `R²`) dan relevansinya terhadap anggaran Program Reskilling Nasional (mis. mengapa error besar pada profesi berisiko tinggi berbahaya → relevansi RMSE).
  2. **Multi-View Evaluation Stage (5 Tab Terorganisir):**
     - *Tab 1 — Cross-Validation & Leaderboard:* Perbandingan skor 5-Fold CV (Mean ± SD) seluruh model kandidat (`TBD`).
     - *Tab 2 — Actual vs Predicted:* Scatter plot kesesuaian prediksi terhadap nilai aktual `automation_risk_score` (`TBD`).
     - *Tab 3 — Residual Analysis:* Distribusi error & heteroskedastisitas di rentang skor `0–1` (`TBD`).
     - *Tab 4 — Overfitting & Underfitting Check:* Perbandingan Train vs Validation score per fold (`TBD`).
     - *Tab 5 — Compute vs Performance:* Perbandingan efisiensi waktu training & inferensi terhadap skor RMSE/R² (`TBD`).
  3. **Model Selection Verdict Card:** Panel keputusan objektif untuk menetapkan model terbaik berdasarkan bukti evaluasi (saat ini dalam status terkunci `TBD — Menunggu Evaluasi Final 5-Fold CV`).
- **Layout Description:**
  - Kanvas `#FFFFFF` bersih untuk memaksimalkan keterbacaan angka dan grafik analitik.
  - Bagian atas: 4 kolom ringkas definisi metrik.
  - Bagian utama: Tab bar horizontal + area stage besar (Chart/Figure di kiri 65%, Anotasi Analitik & Ringkasan Temuan di kanan 35%).
  - Bagian bawah: Verdict Banner berbingkai tegas (`1px solid --border-strong`).
- **Visual Elements:** Chart.js grouped bar (CV comparison) + FigureFrame untuk plot Actual vs Predicted dan Residual dari notebook evaluasi.
- **Interaction Behavior:** Navigasi antar 5 tab evaluasi dengan dukungan keyboard penuh (`ArrowLeft`/`ArrowRight`, `Enter`/`Space`), ARIA `role="tablist"` & `aria-controls`. Setiap grafik menyediakan tombol `Lihat Tabel Data` (`<details>`) untuk aksesibilitas.
- **Animation Specification:** Transisi panel tab cepat dan halus (`opacity` 180ms); chart bar menganimasikan pertumbuhan saat pertama kali terlihat (`prefers-reduced-motion` langsung tampil statis).
- **Desktop Behavior:** 4 kolom definisi metrik, stage evaluasi split 65/35.
- **Mobile Behavior:** Definisi metrik menjadi grid 2×2 atau accordion; tab evaluasi bergulir horizontal dengan tap target `44px`; stage evaluasi bertumpuk (grafik di atas, catatan analisis di bawah).
- **Required Assets:** `src/data/evaluation.json`, komponen `EvaluationTabs.astro`, slot gambar/chart `TBD`.
- **Placeholder Requirements:** Seluruh skor MAE, MSE, RMSE, R², plot Actual vs Predicted, plot Residual, tabel Train vs Val, dan keputusan model terbaik bertanda `TBD`.

---

### SECTION 07 — EXPLAINABLE AI: `Behind the Prediction: Memahami Keputusan Model`

- **Section Objective:** Membuka "kotak hitam" model agar juri dan pembuat kebijakan memahami karakteristik pekerjaan apa yang paling mendorong atau menekan `automation_risk_score`.
- **Content Requirements:**
  1. **Mengapa Explainability Penting untuk Kebijakan Reskilling:** Skor risiko tanpa alasan tidak dapat diterjemahkan menjadi kurikulum pelatihan ulang.
  2. **Global Feature Importance & SHAP Summary:** Slot utama untuk grafik Feature Importance (Permutation / Gain) dan SHAP Summary Plot (Beeswarm) dari model terpilih (`TBD`).
  3. **Feature Contribution & Occupational Anatomy (Interactive Frame):** Kerangka eksplorasi 3–4 studi kasus profil pekerjaan (mis. Risiko Tinggi, Menengah, Rendah — `TBD` menunggu hasil SHAP lokal/waterfall plot) yang menghubungkan nilai fitur aktual (`task_repetition_level`, `creativity_requirement`, `ai_tool_maturity_score`, `ethical_risk_level`, `regulation_strictness_level`) dengan arah kontribusi SHAP.
  4. **Batasan Integritas:** Catatan eksplisit bahwa seluruh interpretasi arah dan besaran pengaruh fitur akan diisi langsung dari output SHAP model terpilih, **tidak dikarang sebelum eksperimen selesai**.
- **Layout Description:**
  - Kembali ke kanvas Warm Paper (`#F6F4EF`) dengan **pola Sticky Narrative (Closeread-inspired)** kedua di situs ini:
    - Kiri (55%): Panggung visual sticky yang berganti antara (1) Global Feature Importance Chart, (2) SHAP Summary Plot, dan (3) SHAP Local Waterfall / Case Comparison (`TBD`).
    - Kanan (45%): 3 narasi interpretasi bertahap yang memandu pembaca membaca setiap grafik.
- **Visual Elements:** Chart.js horizontal bar (Top-10 Feature Importance) + FigureFrame untuk SHAP Summary & Waterfall plot + penanda arah kontribusi (Mendorong Risiko vs Menekan Risiko).
- **Interaction Behavior:** Stepper scroll otomatis (desktop) + tombol manual untuk berpindah antar visual XAI; filter contoh profil pekerjaan (ketika data lokal SHAP tersedia).
- **Animation Specification:** Sama seperti Section 02 (`ScrollTrigger.create` dengan transisi state `0.35s`), terintegrasi `gsap.matchMedia()` agar tidak sticky di mobile.
- **Desktop Behavior:** Sticky visual di kiri, 3 langkah interpretasi bergulir di kanan.
- **Mobile Behavior:** Bertumpuk penuh 1 kolom (tiap visual diikuti langsung oleh teks interpretasinya).
- **Required Assets:** `src/data/xai.json`, `XaiExplorer.astro`, slot gambar SHAP (`TBD`).
- **Placeholder Requirements:** Urutan ranking fitur final, nilai mean `|SHAP|`, gambar beeswarm/waterfall, dan interpretasi profil pekerjaan bertanda `TBD`.

---

### SECTION 08 — CONCLUSION: `Preparing the Future of Work`

- **Section Objective:** Menutup WebStory dengan kesimpulan riset yang tajam, implikasi nyata bagi Program Reskilling Nasional, pengakuan limitasi secara ilmiah, serta kredit tim dan referensi.
- **Content Requirements:**
  1. **Ringkasan Hasil & Model Terpilih:** Slot ringkasan 3 poin utama + model terpilih (`TBD`).
  2. **Implikasi untuk Program Reskilling Nasional:** Kerangka kebijakan berbasis bukti (prioritisasi segmen risiko tinggi dengan anggaran terbatas, fokus pelatihan pada dimensi keterampilan yang menekan risiko berdasarkan temuan XAI final).
  3. **Limitasi Penelitian (Kejujuran Ilmiah):**
     - Dataset berasal dari skenario/data kompetisi (bukan survei BPS langsung); generalisasi ke kebijakan riil membutuhkan kalibrasi data ketenagakerjaan nasional.
     - Potensi pergeseran distribusi (*covariate shift*) dan sifat dinamis teknologi AI setelah 2026–2030.
     - Model memprediksi skor risiko pada level profil pekerjaan, bukan keputusan PHK individual.
  4. **Rekomendasi Strategis:** Langkah konkret bagi pemerintah/kementerian dan penelitian lanjutan (monitoring berkala, integrasi data lokal, evaluasi bias).
  5. **Pesan Penutup (Human Adaptation):** Pernyataan editorial kuat mengenai kolaborasi manusia–AI dan urgensi adaptasi keterampilan.
  6. **Colophon, Identitas Tim & Referensi:** Nama tim & anggota (`TBD`), daftar pustaka/referensi teknis (Astro, GSAP, Scikit-Learn, pustaka ML/DL/TabFM yang dipakai), tautan repositori GitHub / notebook (`TBD`), dan tombol `Kembali ke Atas`.
- **Layout Description:**
  - Kanvas penutup `#121619` (Obsidian) sebagai *bookend* simetris dengan Hero.
  - Grid editorial 2 kolom untuk Ringkasan & Implikasi Kebijakan, diikuti baris terpisah 2 kolom untuk Limitasi & Rekomendasi, ditutup oleh kutipan editorial lebar penuh dan footer colophon sederhana (bukan footer template SaaS 4 kolom).
- **Visual Elements:** Garis spektrum risiko penutup (versi tenang dari motif Hero) dan tipografi kutipan `Newsreader` italic berukuran besar.
- **Interaction Behavior:** Tautan referensi valid, tombol `Kembali ke Atas` (`#hero`) berfungsi penuh.
- **Animation Specification:** Reveal halus pada pernyataan penutup (`opacity: 0 → 1`, `y: 18 → 0`, `once: true`).
- **Desktop Behavior:** Grid 2 kolom lega dengan colophon bersih di tepi bawah.
- **Mobile Behavior:** Stack 1 kolom vertikal dengan pemisah garis tipis antar sub-bagian.
- **Required Assets:** `src/data/conclusion.json`.
- **Placeholder Requirements:** Ringkasan skor final, model terpilih, insight utama berbasis hasil akhir, nama tim/anggota, dan tautan GitHub/Kaggle (`TBD`).

---

## 6. Model Comparison Specification (ML vs DL vs TabFM)

Bagian ini menjadi jantung teknis Section 05 & 06. Seluruh arsitektur komponen dirancang agar **tidak bias sebelum data evaluasi final tersedia** dan **dapat diperbarui hanya lewat satu file JSON (`src/data/models.json`)**.

### 6.1 Struktur Kartu / Panel per Pendekatan (Setara Visual)
Setiap paradigma (Conventional ML, Deep Learning, Tabular Foundation Models) dirender oleh komponen yang sama (`ModelParadigmCard.astro`) dengan 9 slot wajib:

1. **Header & Identitas Warna Seri:** Nama pendekatan + label jalur preprocessing yang digunakan (`X_tree` / `X_nn` / `X_tabfm`).
2. **Deskripsi Singkat:** Peran pendekatan dalam eksperimen (1–2 kalimat netral).
3. **Daftar Algoritma / Kandidat Model:**
   - **ML:** XGBoost, CatBoost, LightGBM, Random Forest, Linear Regression (serta HistGradientBoosting pada sinyal awal EDA).
   - **DL:** MLP (Tabular), FT-Transformer, TabNet *(mengacu pada Sel 3.1 Notebook 01)*.
   - **TabFM:** TabM, TabPFN 2.5, TabDPT, TabICLv2 *(mengacu pada roadmap tim)*.
4. **Konfigurasi Eksperimen:** Skema CV (`5-Fold Stratified CV, SEED=42` — terverifikasi), hardware/accelerator (`TBD`), tuning strategy (`TBD`).
5. **Training Time:** Slot nilai + satuan (`TBD`).
6. **Inference Time:** Slot nilai + satuan untuk 8.000 baris test (`TBD`).
7. **Evaluation Metrics (5-Fold OOF):** MAE (`TBD`), RMSE (`TBD`), R² (`TBD`).
8. **Visualisasi Hasil Mini / Slot Grafik:** Link atau pratinjau grafik learning curve / CV fold stability (`TBD`).
9. **Catatan Kelebihan & Keterbatasan:** Dipisahkan tegas antara *Hipotesis Teoretis* (ditulis sekarang) dan *Temuan Empiris* (`TBD`).

### 6.2 Comparison Table (Matrix Utama)

Komponen `ModelComparisonTable.astro` membaca langsung `src/data/models.json` dan merender struktur persis berikut (default pra-eksperimen):

| Parameter | Conventional ML (`tree`) | Deep Learning (`nn`) | Tabular Foundation Models (`tabfm`) |
|---|---|---|---|
| **Training Time** | `TBD` | `TBD` | `TBD` |
| **Inference Time** | `TBD` | `TBD` | `TBD` |
| **MAE** | `TBD` | `TBD` | `TBD` |
| **RMSE** | `TBD` | `TBD` | `TBD` |
| **R²** | `TBD` | `TBD` | `TBD` |
| **Complexity** | `TBD` | `TBD` | `TBD` |

**Aturan Visual Tabel:**
- Tidak ada badge "Winner" atau "Best" yang aktif selama `status !== "completed"`.
- Saat `status === "completed"` dan angka numerik sudah masuk, komponen otomatis menandai sel terbaik per baris dengan indikator teks + gaya cetak tebal (bukan warna saja, demi aksesibilitas colorblind), tetap menampilkan nilai absolut dan standar deviasi antar-fold bila tersedia.

### 6.3 Visualisasi Training/Inference Time vs Akurasi
Komponen `ModelTradeoffChart.astro` (berbasis Chart.js) mendukung dua mode tampilan yang bisa di-toggle pengguna:
- **Mode A (Trade-off Scatter):** Sumbu X = Training Time (detik, skala log opsional bila rentang jauh), Sumbu Y = RMSE (makin rendah makin baik) atau R², ukuran titik = Inference Time, warna = paradigma (`--model-ml`, `--model-dl`, `--model-tabfm`).
- **Mode B (Grouped Bar):** Perbandingan langsung MAE, RMSE, dan R² antar paradigma.
- **State Pra-Eksperimen (`status: "tbd"`):** Menampilkan kanvas grafik berkerangka sumbu berlabel jelas dengan overlay informatif *"Data eksperimen 5-Fold CV belum diisi (`status: tbd`). Perbarui `src/data/models.json` untuk merender grafik otomatis."* (bukan data palsu/dummy bar!).

### 6.4 Placeholder Data Schema (`src/data/models.json`)

```json
{
  "experimentStatus": "tbd",
  "lastUpdated": null,
  "cvProtocol": "5-Fold Stratified CV (10 target deciles, SEED=42)",
  "hypothesisNote": "Kecepatan komputasi dan akurasi ketiga paradigma diuji secara objektif pada fold identik; tidak ada pemenang sebelum evaluasi selesai.",
  "selectedModelId": null,
  "paradigms": [
    {
      "id": "ml",
      "name": "Conventional Machine Learning",
      "shortLabel": "ML",
      "colorToken": "--model-ml",
      "prepBranch": "tree (X_tree.parquet)",
      "summary": "Baseline dan kandidat utama berbasis pohon keputusan serta model linear dengan fitur kategorikal native dan numerik mentah.",
      "algorithms": ["XGBoost", "CatBoost", "LightGBM", "Random Forest", "Linear Regression"],
      "bestCandidate": "TBD",
      "config": {
        "cv": "5-Fold Stratified (SEED=42)",
        "hardware": "TBD",
        "tuning": "TBD"
      },
      "metrics": {
        "trainingTimeSec": null,
        "inferenceTimeSec": null,
        "mae": null,
        "mse": null,
        "rmse": null,
        "r2": null,
        "complexity": "TBD"
      },
      "visualAsset": {
        "src": null,
        "alt": "Visualisasi hasil eksperimen Conventional ML (TBD)",
        "caption": "Menunggu output eksperimen 5-Fold CV."
      },
      "strengths": ["TBD (hasil empiris menunggu eksperimen)"],
      "limitations": ["TBD (hasil empiris menunggu eksperimen)"]
    },
    {
      "id": "dl",
      "name": "Deep Learning (Tabular)",
      "shortLabel": "DL",
      "colorToken": "--model-dl",
      "prepBranch": "nn (X_nn_num + X_nn_cat / X_nn_onehot)",
      "summary": "Arsitektur neural network tabular dengan input numerik tertransformasi log1p + StandardScaler serta embedding/one-hot kategorikal.",
      "algorithms": ["MLP", "FT-Transformer", "TabNet"],
      "bestCandidate": "TBD",
      "config": {
        "cv": "5-Fold Stratified (SEED=42)",
        "hardware": "TBD",
        "tuning": "TBD"
      },
      "metrics": {
        "trainingTimeSec": null,
        "inferenceTimeSec": null,
        "mae": null,
        "mse": null,
        "rmse": null,
        "r2": null,
        "complexity": "TBD"
      },
      "visualAsset": {
        "src": null,
        "alt": "Visualisasi hasil eksperimen Deep Learning (TBD)",
        "caption": "Menunggu output eksperimen 5-Fold CV."
      },
      "strengths": ["TBD (hasil empiris menunggu eksperimen)"],
      "limitations": ["TBD (hasil empiris menunggu eksperimen)"]
    },
    {
      "id": "tabfm",
      "name": "Tabular Foundation Models",
      "shortLabel": "TabFM",
      "colorToken": "--model-tabfm",
      "prepBranch": "tabfm (X_tabfm.parquet)",
      "summary": "Foundation models khusus data tabular yang menerima nilai mentah dan indeks kategorikal internal untuk menguji hipotesis keseimbangan kecepatan dan akurasi.",
      "algorithms": ["TabM", "TabPFN 2.5", "TabDPT", "TabICLv2"],
      "bestCandidate": "TBD",
      "config": {
        "cv": "5-Fold Stratified (SEED=42)",
        "hardware": "TBD",
        "tuning": "TBD"
      },
      "metrics": {
        "trainingTimeSec": null,
        "inferenceTimeSec": null,
        "mae": null,
        "mse": null,
        "rmse": null,
        "r2": null,
        "complexity": "TBD"
      },
      "visualAsset": {
        "src": null,
        "alt": "Visualisasi hasil eksperimen Tabular Foundation Models (TBD)",
        "caption": "Menunggu output eksperimen 5-Fold CV."
      },
      "strengths": ["TBD (hasil empiris menunggu eksperimen)"],
      "limitations": ["TBD (hasil empiris menunggu eksperimen)"]
    }
  ]
}
```

### 6.5 Prosedur Memperbarui Konten Setelah Eksperimen Selesai (Zero-Refactor Update)
1. Ekspor metrik akhir 5-Fold CV dari notebook modeling ke file JSON sesuai skema `src/data/models.json` (serta `evaluation.json`, `eda.json`, `xai.json`, `conclusion.json`).
2. Ubah `"experimentStatus": "tbd"` menjadi `"completed"`, isi angka `null` dengan angka riil (4 desimal untuk metrik, 2 desimal untuk detik), dan isi `"selectedModelId"` sesuai bukti evaluasi.
3. Simpan gambar plot beresolusi tinggi (`.webp` atau `.png` 2x) ke `public/images/results/` dan isi field `visualAsset.src`.
4. Jalankan `npm run build` dan cek pratinjau lokal; tabel, badge pemenang, grafik Chart.js, dan panel verdict otomatis aktif tanpa menyentuh file `.astro` atau `.js`.
5. `git commit` dan `git push` ke `main` → Vercel otomatis mem-build dan menayangkan versi final dalam ~45 detik.

---

## 7. Animation & Interaction Architecture

### 7.1 Pilihan Library & Rasional Teknis

| Library | Keputusan | Alasan |
|---|---|---|
| **GSAP (`gsap` + `gsap/ScrollTrigger`)** | **DIGUNAKAN (Utama)** | Satu mesin terpadu untuk Hero timeline, scrubbed reading progress bar, discrete sticky narrative triggers (pengganti Scrollama), SVG draw reveal, dan `gsap.matchMedia()` untuk responsivitas + `prefers-reduced-motion`. |
| **Scrollama** | **TIDAK DIGUNAKAN** | Menghindari dua scroll-observer terpisah. Pola *step-based scrollytelling* Scrollama/Closeread diimplementasikan langsung dengan `ScrollTrigger.create({ onEnter, onEnterBack })` + CSS `position: sticky`. |
| **Chart.js (`chart.js`)** | **DIGUNAKAN (Tree-shaken)** | Hanya mendaftarkan controller yang dipakai (`BarController`, `ScatterController`, `LinearScale`, `CategoryScale`, `Tooltip`, `Legend`), ukuran kecil, responsif, dan ramah tap di mobile. |
| **Vanilla JS (Modular ES)** | **DIGUNAKAN** | Untuk interaksi UI diskret non-scroll (filter 24 fitur, tab evaluasi, switcher cabang pipeline, mobile chapter drawer, keyboard trap & Escape handler). |

### 7.2 Pembagian Tugas Animasi (Strict Separation of Concerns)

| Jenis Interaksi / Animasi | Penanggung Jawab | Modul Script |
|---|---|---|
| Reading progress bar & active chapter spy | GSAP ScrollTrigger | `src/scripts/animations/progressAndNav.js` |
| Hero entrance choreography & SVG spectrum draw | GSAP Timeline | `src/scripts/animations/heroMotion.js` |
| Sticky scrollytelling steps (Section 02 & Section 07) | CSS `position: sticky` + GSAP `ScrollTrigger.create` | `src/scripts/animations/scrollySteps.js` |
| Pipeline SVG draw & one-shot section reveals | GSAP ScrollTrigger (`once: true`) | `src/scripts/animations/sectionReveals.js` |
| Tabs (EDA, Evaluasi), Filter Fitur, Pipeline Branch Selector, Mobile Drawer | Vanilla JS + ARIA state | `src/scripts/interactions/*.js` |
| Chart rendering & state switching (`tbd` vs `completed`) | Chart.js (lazy init via `IntersectionObserver`) | `src/scripts/interactions/chartsInit.js` |

### 7.3 Scroll Interaction Map & Timeline per Section

| Section | Trigger Scroll | Efek Visual | Durasi / Easing | Desktop vs Mobile |
|---|---|---|---|---|
| **Global** | `body` 0%–100% | Progress bar `scaleX(0 → 1)` + update chapter aktif di navbar | `scrub: 0.15` | Aktif keduanya |
| **01 Hero** | Load halaman | Stagger teks (`y: 20 → 0`, `opacity: 0 → 1`) + draw SVG spektrum | `0.65s`, `power3.out` | Mobile: durasi diperpendek (`0.4s`), jarak `y: 12` |
| **02 Challenge** | Tiap `.scrolly-step` (`top 55%`) | Pindah state visual sticky (`1 → 4`) via crossfade `opacity/transform` | `0.35s`, `power2.out` | **Mobile: Sticky dimatikan**; kartu tampil berurutan dengan reveal sederhana |
| **03 Data** | Blok Scorecard & EDA (`top 82%`) | One-shot fade-up ringan (`y: 16 → 0`) | `0.5s`, `power2.out`, `once: true` | Sama, jarak `y: 10` di mobile |
| **04 Prep** | Diagram Pipeline (`top 78%`) | Garis SVG konektor tergambar bertahap | `0.8s`, `power2.inOut`, `once: true` | Mobile: fade-in ringan tanpa scrub/pin |
| **05 Models** | Grid 3 kartu (`top 80%`) | Stagger halus 3 kartu (`0.08s`) | `0.5s`, `power2.out`, `once: true` | Mobile: reveal per kartu saat masuk layar |
| **06 Eval** | Stage evaluasi (`top 80%`) | Reveal panel + inisialisasi lazy Chart.js | `0.45s`, `once: true` | Sama |
| **07 XAI** | Tiap `.scrolly-step` (`top 55%`) | Pindah state visual sticky XAI (`1 → 3`) | `0.35s`, `power2.out` | **Mobile: Sticky dimatikan**; visual dan teks bertumpuk |
| **08 Conclusion** | Kutipan penutup (`top 82%`) | Fade-up lembut | `0.6s`, `power2.out`, `once: true` | Sama |

### 7.4 Sticky Element Behavior (Anti-Bug Rules)
- **Wajib CSS `position: sticky`** pada wrapper internal (bukan GSAP `pin: true` pada elemen berisi teks panjang) untuk menghindari lonjakan scrollbar dan masalah iOS Safari.
- **Aturan Overflow Parent:** Tidak boleh ada ancestor dari elemen sticky yang memiliki `overflow: hidden` — gunakan `overflow-x: clip` pada `<main>` untuk mencegah horizontal scroll tanpa mematahkan `position: sticky`!
- Tinggi panel sticky dibatasi `max-height: calc(100svh - 112px)` agar tidak pernah terpotong di layar laptop 13 inci (`768px` height).

### 7.5 Mobile Fallback, Accessibility & Cleanup
- **Single Media Manager (`gsap.matchMedia()`):**
  ```js
  const mm = gsap.matchMedia();
  mm.add(
    {
      isDesktop: '(min-width: 1024px) and (prefers-reduced-motion: no-preference)',
      isMobile: '(max-width: 1023px) and (prefers-reduced-motion: no-preference)',
      reduceMotion: '(prefers-reduced-motion: reduce)',
    },
    (context) => {
      const { isDesktop, reduceMotion } = context.conditions;
      if (reduceMotion) return; // Konten langsung tampil penuh tanpa animasi gerak
      // Registrasi animasi sesuai breakpoint; cleanup otomatis saat resize
    }
  );
  ```
- **Cleanup Listener:** Semua event listener dan `ScrollTrigger` didaftarkan dengan fungsi `cleanup()` pada `pagehide` / `astro:before-swap` agar tidak terjadi memory leak.
- **Progressive Enhancement (No-JS):** CSS tidak pernah menyembunyikan elemen dengan `opacity: 0` secara global; penyembunyian awal hanya aktif jika script menambahkan class `js-anim-ready` dan `prefers-reduced-motion: no-preference`, dengan timeout fail-safe `1500ms` agar konten mustahil terjebak tak terlihat.

---

## 8. Responsive Design Specification

Pendekatan: **Desktop-first editorial design dengan mobile reflow terencana** (tiga state nyata di seluruh rentang layar — bukan sekadar menyusutkan desktop ke ponsel).

### 8.1 Breakpoint System (Content-Driven 3-State Reflow)

| State | Rentang Lebar | Perilaku Layout Inti |
|---|---|---|
| **Mobile** | `< 768px` (uji utama: `360px`, `390px`) | 1 kolom penuh, semua split-screen & sticky scrollytelling melebur menjadi kartu berurutan, padding section 50% lebih rapat, navigasi drawer berlabel. |
| **Tablet / Small Laptop** | `768px – 1023px` (uji utama: `768px`, `900px`) | Grid 2 kolom untuk fitur & kartu metrik; 3 kartu model menjadi 2+1 atau tab switcher; diagram pipeline horizontal kompak; belum memakai side rail kanan. |
| **Desktop** | `>= 1024px` (uji utama: `1280px`, `1440px`) | Layout editorial penuh: Hero 7/5, Sticky Split-Screen (Section 02 & 07), 3 kolom setara Model Battle, Side Chapter Rail aktif di `>= 1280px`. |

### 8.2 Layout Transformation Matrix

| Komponen | Desktop (`>= 1024px`) | Tablet (`768px–1023px`) | Mobile (`< 768px`) |
|---|---|---|---|
| **Top Nav & Chapter Rail** | Top bar + 4 pintas + Daftar Bab + Side Rail (`>=1280px`) | Top bar + tombol Daftar Bab | Top bar kompak (`52px`) + indikator `01/08` + tombol `Bab` (`44×44px`) → Drawer |
| **Hero (01)** | 2 kolom asimetris (7/5), `min-height: min(100svh, 900px)` | 1 kolom dengan visual sedang di bawah | 1 kolom vertikal, tinggi `auto`, visual spektrum strip kompak |
| **Scrollytelling (02 & 07)** | 2 kolom dengan panel visual `position: sticky` | 1 kolom vertikal berpasangan (visual + teks) | 1 kolom vertikal berpasangan, tanpa sticky |
| **Feature Explorer (03)** | 2 kolom daftar fitur + filter 1 baris | 2 kolom daftar fitur | 1 kolom daftar fitur + filter horizontal scroll / wrap |
| **Prep Pipeline (04)** | SVG alur horizontal + 3 kartu jalur sejajar | 3 kartu jalur (2+1) + diagram skala penuh | Diagram vertikal ringkas + 3 accordion jalur |
| **Model Battle (05)** | 3 kartu sejajar (`repeat(3, minmax(0, 1fr))`) | Tab/2+1 kartu agar tidak sempit | Tab selector (`ML` / `DL` / `TabFM`) + opsi Lihat Semua |
| **Comparison Table (05)** | Tabel penuh 4 kolom tanpa scroll | Tabel penuh 4 kolom | Scroll horizontal terkendali + kolom `Parameter` sticky kiri |
| **Evaluation Stage (06)** | Split 65% Grafik / 35% Anotasi | Bertumpuk (Grafik penuh di atas, Anotasi 2 kolom di bawah) | Bertumpuk 1 kolom penuh |

### 8.3 Typography, Charts & Touch Adaptation
- **Typography Scaling:** Semua ukuran font memakai `clamp()` berbasis `rem` sehingga responsif mulus sekaligus menghormati zoom browser hingga `200%` (WCAG 1.4.4). Body text tidak pernah lebih kecil dari `16px`, caption tidak lebih kecil dari `14px`.
- **Chart Adaptation:**
  - Setiap canvas Chart.js dibungkus kontainer dengan `aspect-ratio` adaptif (`16/9` di desktop, `4/3` atau `1/1` di mobile) dan `min-width: 0`.
  - Label sumbu panjang dipersingkat otomatis pada `< 640px`, legenda berpindah ke bawah grafik di mobile, dan tooltip mendukung **tap-to-inspect** (bukan hover-only).
- **Touch & Safe Area Rules:**
  - Seluruh tombol, tab, tautan navigasi, dan kontrol drawer memiliki ukuran minimal `44×44px` dengan jarak antar-target minimal `8px`.
  - Kontainer utama memakai `overflow-x: clip` serta `max-width: 100%` pada semua media/SVG agar **zero horizontal overflow**.

---

## 9. Astro Project Architecture

### 9.1 Struktur Folder Optimal

```text
ignite-ws/
├── Input Data-Preprocessing.ipynb       # Notebook sumber (tetap utuh, tidak diubah)
├── WEBSTORY_EXECUTION_PLAN.md           # Dokumen blueprint ini
├── astro.config.mjs                     # Static output config (tanpa adapter SSR)
├── package.json
├── tsconfig.json
├── public/
│   ├── favicon.svg                      # Ikon minimal spektrum risiko (dibuat sendiri)
│   └── images/
│       └── results/                     # Folder drop-in plot PNG/WebP hasil ekspor Kaggle
│           └── .gitkeep
└── src/
    ├── layouts/
    │   └── BaseLayout.astro             # HTML shell, metadata SEO/OG, font imports, skip-link
    ├── pages/
    │   └── index.astro                  # Komposisi 8 section WebStory + init scripts
    ├── data/                            # Single Source of Truth konten & metrik (JSON/TS)
    │   ├── site.ts                      # Judul, metadata tim (TBD), daftar 8 chapter nav
    │   ├── challenge.ts                 # 4 beat narasi Section 02
    │   ├── dataset.ts                   # 24 fitur aktual dari Notebook 01 + Data Quality Scorecard
    │   ├── preprocessing.ts             # 3 jalur (tree/nn/tabfm) + tabel keputusan Sel 3.1
    │   ├── models.json                  # Data ML/DL/TabFM + tabel perbandingan (siap update)
    │   ├── evaluation.json              # Definisi metrik + data 5 tab evaluasi (TBD)
    │   ├── xai.json                     # Kerangka XAI & data SHAP/Feature Importance (TBD)
    │   └── conclusion.json              # Ringkasan, implikasi, limitasi, rekomendasi, referensi
    ├── components/
    │   ├── layout/
    │   │   ├── TopNav.astro             # Sticky top bar + progress line + mobile drawer trigger
    │   │   ├── SideChapterRail.astro    # Indikator 8 bab di tepi kanan (desktop >= 1280px)
    │   │   └── MobileDrawer.astro       # Slide-over daftar 8 bab (accessible + Escape close)
    │   ├── storytelling/
    │   │   ├── SectionHeader.astro      # Nomor bab editorial (`01`–`08`), H2, lead, garis batas
    │   │   ├── ScrollyContainer.astro   # Wrapper pola Closeread (sticky desktop / stack mobile)
    │   │   └── NarrativeBridge.astro    # Kalimat penghubung antarsection
    │   ├── ui/
    │   │   ├── StatusBadge.astro        # Penanda status jujur (`Terverifikasi`, `Hipotesis`, `TBD`)
    │   │   ├── FigureFrame.astro        # Bingkai gambar notebook + caption + state TBD informatif
    │   │   ├── ChartFrame.astro         # Wrapper Chart.js + 4 state (ready/tbd/empty/error) + `<details>` tabel
    │   │   └── CalloutBox.astro         # Kotak sorotan editorial (mis. temuan `"None"` & status FE)
    │   ├── charts/
    │   │   ├── ModelTradeoffChart.astro # Scatter/Bar waktu vs performa (reads models.json)
    │   │   ├── EvalComparisonChart.astro# Grouped Bar 5-Fold CV (reads evaluation.json)
    │   │   └── FeatureImportanceChart.astro # Horizontal Bar Top Features (reads xai.json)
    │   └── sections/
    │       ├── Sec01Hero.astro
    │       ├── Sec02Challenge.astro
    │       ├── Sec03KnowTheData.astro
    │       ├── Sec04DataPrep.astro
    │       ├── Sec05ModelBattle.astro
    │       ├── Sec06Evaluation.astro
    │       ├── Sec07ExplainableAI.astro
    │       └── Sec08Conclusion.astro
    ├── scripts/
    │   ├── main.js                      # Entry point tunggal yang memanggil modul animasi & interaksi
    │   ├── animations/
    │   │   ├── heroMotion.js
    │   │   ├── progressAndNav.js
    │   │   ├── scrollySteps.js
    │   │   └── sectionReveals.js
    │   └── interactions/
    │       ├── drawer.js                # Mobile chapter drawer + focus management
    │       ├── featureExplorer.js       # Filter 4 klaster dari 24 fitur
    │       ├── pipelineSelector.js      # Interaksi 3 cabang Tree / NN / TabFM
    │       ├── tabs.js                  # Reusable ARIA tabs (EDA, Evaluasi, Model mobile)
    │       └── chartsInit.js            # Lazy Chart.js bootstrap dengan guard status `tbd`
    └── styles/
        ├── tokens.css                   # Seluruh warna WCAG-verified, spacing, radius, font vars
        ├── reset.css                    # Modern CSS reset + focus-visible ring + reduced-motion base
        ├── typography.css               # Fluid type scale & prose rules
        ├── layout.css                   # Container, grid helpers, sticky rules, responsive utilities
        └── components.css               # Gaya tabel riset, badges, buttons, drawer
```

### 9.2 Prinsip Arsitektur & Maintainability
- **Zero Framework Bloat (No React/Vue/Svelte needed):** Astro merender 100% HTML statis pada build time. Interaktivitas ringan memakai ES module Vanilla JS + GSAP + Chart.js yang di-bundle otomatis oleh Vite di dalam Astro. Hasilnya: JavaScript payload sangat minimal dan Time-to-Interactive sangat cepat.
- **Data-Driven Separation:** Tidak ada angka metrik atau daftar 24 fitur yang di-hardcode di markup HTML. Komponen membaca `src/data/*.ts` dan `src/data/*.json` pada saat build, serta menyuntikkan JSON ringan via `<script type="application/json" id="...">` hanya untuk modul Chart.js yang memerlukannya.
- **Single Animation Entrypoint (`src/scripts/main.js`):** Mencegah pemanggilan ganda `gsap.registerPlugin(ScrollTrigger)` dan memastikan seluruh animasi berada di bawah satu `gsap.matchMedia()` lifecycle.
- **Reusability:** `SectionHeader`, `ScrollyContainer`, `ChartFrame`, `FigureFrame`, dan `tabs.js` dipakai berulang di lintas section sehingga jumlah kode tetap ramping untuk deadline 1 hari.

### 9.3 Konfigurasi Dependency Minimal (`package.json`)
- `astro` (core static site generator)
- `gsap` (termasuk `ScrollTrigger` bawaan)
- `chart.js` (tree-shaken chart rendering)
- `@fontsource-variable/newsreader`
- `@fontsource-variable/plus-jakarta-sans`
- `@fontsource/ibm-plex-mono`

Total hanya **3 dependency fungsional + 3 paket font self-hosted** (nol permintaan Google Fonts eksternal saat runtime, nol FOUT berkepanjangan, performa LCP optimal).

---

## 10. Implementation Roadmap (Target: 1 Hari Kerja / 8 Jam Efektif)

### 10.1 Jadwal Implementasi Bertahap

| Phase | Task | Deliverable | Priority | Estimated Time |
|---|---|---|---|---|
| **Phase 0: Setup & Foundation** | Inisialisasi Astro static project di repo, pasang 6 paket inti, atur `astro.config.mjs`, buat `tokens.css`, `reset.css`, `typography.css`, `layout.css`, `BaseLayout.astro`. | Proyek Astro jalan di `localhost:4321` dengan design system & font aktif. | **Must Have** | **45 menit** |
| **Phase 1: Data Layer & Shell** | Buat seluruh file `src/data/` (`site.ts`, `dataset.ts` 24 fitur aktual, `preprocessing.ts`, `models.json`, `evaluation.json`, `xai.json`, `conclusion.json`) + `TopNav`, `MobileDrawer`, `SideChapterRail`, `SectionHeader`, `StatusBadge`, `FigureFrame`, `ChartFrame`. | Seluruh data terstruktur & kerangka navigasi responsif bekerja penuh. | **Must Have** | **60 menit** |
| **Phase 2: Sections 01–04 (Story & Data)** | Bangun `Sec01Hero` (+ SVG spektrum), `Sec02Challenge` (ScrollyContainer + 4 state SVG), `Sec03KnowTheData` (Feature Explorer 24 fitur + Scorecard + EDA tabs), `Sec04DataPrep` (SVG 3-branch pipeline + tabel keputusan). | Paruh pertama WebStory selesai & responsif desktop/mobile. | **Must Have** | **105 menit** |
| **Phase 3: Sections 05–08 (Models, Verdict, XAI, Conclusion)** | Bangun `Sec05ModelBattle` (3 kartu setara + comparison table + tradeoff chart slot), `Sec06Evaluation` (5-tab evaluation stage + verdict lock), `Sec07ExplainableAI` (ScrollyContainer XAI + slot SHAP), `Sec08Conclusion` (ringkasan, implikasi, limitasi, colophon). | Seluruh 8 section terpasang lengkap dalam satu alur kontinu. | **Must Have** | **105 menit** |
| **Phase 4: Interactions & Chart Engine** | Implementasikan `drawer.js`, `featureExplorer.js`, `pipelineSelector.js`, `tabs.js`, dan `chartsInit.js` (dengan penanganan 4 state: `ready`, `tbd`, `empty`, `error` + `<details>` tabel fallback). | Semua kontrol interaktif berfungsi nyata (klik & keyboard). | **Must Have** | **55 menit** |
| **Phase 5: Motion & Scrollytelling** | Implementasikan `heroMotion.js`, `progressAndNav.js`, `scrollySteps.js`, `sectionReveals.js` di bawah `gsap.matchMedia()` dengan fallback mobile & `prefers-reduced-motion`. | Pengalaman scrollytelling mulus 60fps tanpa CLS. | **Should Have** | **50 menit** |
| **Phase 6: QA, Accessibility & Responsive Polish** | Audit di 360px, 768px, 1280px, 1440px; uji keyboard-only, 200% zoom, `prefers-reduced-motion`, no-JS fallback, Lighthouse audit, dan `npm run build`. | Zero error console, zero overflow, aksesibilitas & performa lolos target. | **Must Have** | **40 menit** |
| **Phase 7: GitHub & Vercel Deployment** | Commit bersih, push ke GitHub, hubungkan ke Vercel, verifikasi Preview & Production URL di desktop dan ponsel asli. | URL Produksi Vercel live dan siap dinilai juri. | **Must Have** | **20 menit** |

**Total Estimasi Waktu:** **480 menit (8,0 jam kerja efektif)** — menyisakan buffer 1–2 jam dalam satu hari penuh untuk integrasi aset/angka jika tim sudah mengekspor output awal dari Kaggle.

### 10.2 Prioritas Scope (Manajemen Risiko Keterlambatan)
- **Must Have (Wajib Selesai di Hari 1):**
  - 8 section lengkap, navigasi 8 bab (desktop & mobile drawer), Feature Taxonomy 24 fitur, Data Quality Scorecard, Diagram 3-Jalur Preprocessing, 3 Kartu Model Setara + Comparison Table, Evaluation 5-Tab Stage, XAI Frame, Conclusion, Responsive 3 breakpoint, Deploy Vercel.
- **Should Have (Dikerjakan pada Phase 5 jika jadwal on-track):**
  - GSAP Hero timeline + SVG stroke animation, Sticky Closeread transitions pada Section 02 & 07, Side Chapter Rail desktop, Chart.js interactive mode switching (Scatter vs Grouped Bar).
- **Nice to Have (Hanya setelah MVP live di Vercel):**
  - Lightbox zoom modal pada `FigureFrame` saat gambar hasil Kaggle sudah masuk; tombol "Salin Sitasi / Ringkasan" di Conclusion; animasi micro-transition tambahan pada grafik.

---

## 11. Asset Requirements

| Kategori Aset | Item Spesifik | Section | Status Saat Ini | Strategi Pemenuhan |
|---|---|---|---|---|
| **Typography** | Newsreader, Plus Jakarta Sans, IBM Plex Mono | Global | **Tersedia (npm)** | Pasang via `@fontsource` (self-hosted, 0 latency eksternal). |
| **Hero Visual** | Editorial Risk Spectrum SVG (`0.00 → 1.00`) | Section 01 | **Perlu Dibuat (Kode)** | Dibuat langsung sebagai komponen Inline SVG saat Phase 2. |
| **Supporting Visuals** | 4 State Visual Challenge + Diagram 3-Branch Pipeline | Section 02 & 04 | **Perlu Dibuat (Kode)** | Dibuat langsung sebagai Inline SVG semantik yang responsif. |
| **Icons** | Ikon fungsional minimal (close drawer, chevron, external link, expand) | Global UI | **Perlu Dibuat (Kode)** | Maksimal 6–8 ikon SVG stroke seragam (`1.5px`) inline tanpa library ikon besar. |
| **Favicon & OG Image** | `favicon.svg` + `og-cover.png` (1200×630) | Global / Meta | **Perlu Dibuat** | `favicon.svg` dibuat langsung; `og-cover.png` opsional dari screenshot Hero setelah live. |
| **Identitas & Logo** | Nama Tim, Nama Anggota, Logo Tim/IGNITE 2026 | Section 01 & 08 | **Placeholder (`TBD`)** | Tampilkan teks editorial jujur `[Nama Tim — TBD]` hingga tim menyerahkan aset logo resmi. |
| **EDA Figures** | Plot Distribusi Target + Q-Q, Heatmap Korelasi, Heatmap Interaksi 5×5, Covariate Shift Scatter | Section 03 | **Placeholder (`TBD`)** | Ekspor dari Kaggle Notebook 01 ke `public/images/results/eda-*.png` + isi `src/data/dataset.ts`. |
| **Model & Eval Data/Plots** | Metrik 5-Fold CV (ML/DL/TabFM), Actual vs Predicted, Residual Plot, Train vs Val | Section 05 & 06 | **Placeholder (`TBD`)** | Isi `src/data/models.json` & `evaluation.json` + ekspor plot ke `public/images/results/eval-*.png`. |
| **XAI Plots & Data** | Top Feature Importance JSON, SHAP Beeswarm Plot, SHAP Local Waterfall Examples | Section 07 | **Placeholder (`TBD`)** | Isi `src/data/xai.json` + ekspor plot ke `public/images/results/xai-*.png`. |

---

## 12. Testing & Quality Assurance

Semua item di bawah wajib diuji sebelum menandai rilis selesai:

### A. Responsiveness & Layout Integrity
- [ ] **Desktop (`1280×800` & `1440×900`):** Hero proporsional di atas fold, Sticky Scrollytelling (Section 02 & 07) menempel mulus tanpa terpotong, 3 kartu Model Battle sejajar setara, Side Chapter Rail tidak menabrak konten.
- [ ] **Tablet (`768×1024` & `900×700`):** Tidak ada grid terhimpit maupun tumpukan terlalu lebar; transisi 2-kolom berjalan rapi.
- [ ] **Mobile (`360×800` & `390×844`):** `document.documentElement.scrollWidth <= window.innerWidth` (zero horizontal overflow), semua tap target minimal `44×44px` dengan jarak aman, tabel perbandingan bisa digeser horizontal tanpa memecah lebar halaman.

### B. Navigation & Interactive Verification (Click-Through Wajib)
- [ ] Setiap link di TopNav, SideChapterRail, dan MobileDrawer menggulir akurat ke 8 anchor section (`#hero` s.d. `#conclusion`) dengan offset `scroll-margin-top` yang tidak tertutup sticky navbar.
- [ ] MobileDrawer membuka saat tombol `Bab` ditekan, menutup saat link diklik, tombol `Tutup` diklik, backdrop diklik, atau tombol `Escape` ditekan.
- [ ] Feature Taxonomy Explorer menyaring tepat 24 fitur (5 + 7 + 5 + 7 = 24) tanpa kesalahan hitung.
- [ ] Pipeline Branch Selector (`Semua` / `Tree` / `NN` / `TabFM`) memperbarui highlight SVG dan panel detail.
- [ ] Seluruh tab EDA (4 tab) dan Evaluasi (5 tab) berpindah panel via klik dan tombol panah keyboard.
- [ ] Tidak ada tombol mati atau tautan menuju `#` kosong.

### C. Animation, Scroll & Performance
- [ ] Scroll dari atas ke bawah lalu kembali ke atas tidak memicu lonjakan layout (`CLS < 0.05`).
- [ ] Mengubah ukuran jendela (*resize* desktop ↔ mobile) membersihkan `ScrollTrigger` lama via `gsap.matchMedia()` tanpa error console.
- [ ] Mode `prefers-reduced-motion: reduce` (diuji via DevTools Rendering emulation) menampilkan seluruh konten, visual, dan teks secara statis tanpa animasi gerak.
- [ ] Uji **No-JS Fallback** (disable JavaScript di DevTools): seluruh 8 section, tabel, 24 fitur, dan narasi tetap terbaca 100% tanpa blok tak terlihat (`opacity: 0`).
- [ ] Lighthouse audit pada build produksi (`astro preview`): Performance `>= 90`, Accessibility `>= 95`, Best Practices `>= 95`.

### D. Accessibility, Content Integrity & Build Validation
- [ ] Navigasi keyboard penuh (`Tab` / `Shift+Tab` / `Enter` / `Space` / `Escape`) menampilkan indikator `:focus-visible` berketebalan jelas (kontras `>= 3:1`) di latar terang maupun gelap.
- [ ] Uji zoom teks browser `200%` di desktop dan mobile tanpa teks terpotong.
- [ ] Verifikasi konten: **nol angka fiktif**, nol klaim pemenang sebelum evaluasi, status `TBD` jelas di semua slot hasil eksperimen.
- [ ] Cross-browser check: Chrome/Edge (Chromium) dan Firefox (serta WebKit/mobile viewport emulation).
- [ ] `npm run build` selesai dengan exit code `0` tanpa warning kritis atau broken asset path.

---

## 13. Deployment Plan (Local → GitHub → Vercel)

### 13.1 Konfigurasi Astro Static (`astro.config.mjs`)
Karena situs 100% statis (tanpa SSR/API server), **tidak diperlukan `@astrojs/vercel` adapter**:

```js
import { defineConfig } from 'astro/config';

export default defineConfig({
  output: 'static',
  build: {
    assets: '_astro',
  },
});
```

### 13.2 Build & Output Specification
- **Install Command:** `npm ci` (atau `npm install` default Vercel)
- **Build Command:** `npm run build` (`astro build`)
- **Output Directory:** `dist`
- **Node Version:** `22.x` (selaras dengan environment lokal `v22.17.0`, dikunci di `"engines": { "node": ">=20 <23" }` pada `package.json`).

### 13.3 Git Workflow (Aman & Ringkas untuk 1 Hari)
1. Inisialisasi `.gitignore` (abaikan `node_modules/`, `dist/`, `.astro/`, `.vercel/`, file `.csv`/`.parquet` besar jika suatu saat disalin lokal).
2. Branch utama: `main` (terhubung langsung ke Production Vercel).
3. Branch pengerjaan fitur/update hasil eksperimen: `feat/webstory-mvp` (dan nanti `data/experiment-results` saat mengisi angka akhir dari Kaggle) → Pull Request ke `main`.

### 13.4 Preview & Production Deployment di Vercel
1. Push repositori ke GitHub.
2. Masuk ke Vercel Dashboard → **Add New Project** → impor repositori GitHub.
3. Vercel otomatis mendeteksi **Framework Preset: Astro**, Build Command `astro build`, Output Directory `dist`. Klik **Deploy**.
4. Setiap Pull Request otomatis menghasilkan **Preview Deployment URL** unik agar seluruh anggota tim bisa meninjau tampilan & memverifikasi angka hasil eksperimen sebelum di-merge ke `main`.
5. Merge ke `main` memicu **Production Deployment** otomatis.

### 13.5 Final Production Verification
- Buka Production URL di desktop dan ponsel asli (uji koneksi seluler).
- Verifikasi semua font `@fontsource` termuat (cek Network tab — nol 404).
- Uji seluruh anchor `#hero` s.d. `#conclusion`, mobile drawer, tab interaktif, dan OG/meta tags (`title`, `description`, `favicon`).

---

## 14. Final Execution Checklist (Panduan Eksekusi Berurutan untuk AI Coding Agent)

Gunakan checklist berikut secara berurutan saat memulai tahap implementasi. Jangan lanjut ke tahap berikutnya sebelum kriteria verifikasi tahap saat ini terpenuhi.

### Tahap A — Inisialisasi & Design System
- [ ] Inisialisasi proyek Astro (`output: 'static'`) di root workspace tanpa menghapus atau memodifikasi `Input Data-Preprocessing.ipynb` maupun `WEBSTORY_EXECUTION_PLAN.md`.
- [ ] Instal dependency tepat guna: `gsap`, `chart.js`, `@fontsource-variable/newsreader`, `@fontsource-variable/plus-jakarta-sans`, `@fontsource/ibm-plex-mono`.
- [ ] Buat `.gitignore` yang melindungi repo dari `node_modules`, `dist`, `.astro`, dan file dataset besar (`*.csv`, `*.parquet`).
- [ ] Implementasikan `src/styles/tokens.css`, `reset.css`, `typography.css`, `layout.css`, dan `components.css` dengan seluruh token warna terverifikasi WCAG AA dari Bagian 3.2.
- [ ] Buat `src/layouts/BaseLayout.astro` (skip-to-content link, metadata halaman Bahasa Indonesia, impor font lokal, `overflow-x: clip` pada wrapper utama).

### Tahap B — Lapisan Data & Komponen UI Inti
- [ ] Buat `src/data/site.ts` dan `src/data/challenge.ts` berisi struktur 8 bab dan 4 beat narasi Challenge.
- [ ] Buat `src/data/dataset.ts` memuat tepat 24 fitur aktual dari kamus data `Input Data-Preprocessing.ipynb` (4 klaster: 5 + 7 + 5 + 7) serta 7 item Data Quality Scorecard.
- [ ] Buat `src/data/preprocessing.ts` memuat 5-Fold Stratified CV (`SEED=42`), 3 cabang (`tree`, `nn`, `tabfm`), tabel keputusan Sel 3.1, dan catatan penundaan Feature Engineering.
- [ ] Buat `src/data/models.json`, `evaluation.json`, `xai.json`, dan `conclusion.json` sesuai skema Bagian 6.4 dengan status awal `"tbd"` dan nol angka fiktif.
- [ ] Buat komponen layout & UI reusable: `TopNav.astro`, `MobileDrawer.astro`, `SideChapterRail.astro`, `SectionHeader.astro`, `NarrativeBridge.astro`, `StatusBadge.astro`, `ScrollyContainer.astro`, `FigureFrame.astro`, `ChartFrame.astro`, dan `CalloutBox.astro`.

### Tahap C — Implementasi 8 Section WebStory
- [ ] Implementasikan `Sec01Hero.astro` (kanvas Obsidian, layout 7/5, Inline SVG spektrum risiko `0.00 → 1.00`, metadata tim `TBD`, CTA ke `#challenge` & `#models`).
- [ ] Implementasikan `Sec02Challenge.astro` (`ScrollyContainer` sticky desktop / stacked mobile dengan 4 state visual SVG).
- [ ] Implementasikan `Sec03KnowTheData.astro` (strip fakta 40.000/32.000/8.000/24, Feature Taxonomy Explorer interaktif, callout `"None"`, Data Quality Scorecard, 4 tab EDA berstatus `TBD`).
- [ ] Implementasikan `Sec04DataPrep.astro` (kanvas Warm Stone, SVG diagram 3-jalur paralel interaktif, tabel keputusan preprocessing, catatan jujur penundaan Feature Engineering).
- [ ] Implementasikan `Sec05ModelBattle.astro` (pernyataan hipotesis netral, 3 kartu ML/DL/TabFM setara visual, `ModelComparisonTable` 6 parameter × 3 model bertanda `TBD`, `ModelTradeoffChart` berstatus `TBD`).
- [ ] Implementasikan `Sec06Evaluation.astro` (kanvas White, 4 kartu definisi metrik, 5 tab evaluasi, Verdict Card terkunci `TBD`).
- [ ] Implementasikan `Sec07ExplainableAI.astro` (`ScrollyContainer` XAI dengan slot Feature Importance, SHAP Summary, dan anatomi profil pekerjaan `TBD`).
- [ ] Implementasikan `Sec08Conclusion.astro` (kanvas Obsidian penutup, ringkasan `TBD`, implikasi Program Reskilling Nasional, limitasi ilmiah, rekomendasi, colophon tim & referensi).
- [ ] Rangkai seluruh 8 section di `src/pages/index.astro` lengkap dengan jembatan naratif antarsection.

### Tahap D — Interaktivitas, Chart & Animasi GSAP
- [ ] Implementasikan modul interaksi Vanilla JS (`drawer.js`, `featureExplorer.js`, `pipelineSelector.js`, `tabs.js`) dengan atribut ARIA lengkap dan dukungan keyboard (`Tab`, `Arrow`, `Enter`, `Space`, `Escape`).
- [ ] Implementasikan `chartsInit.js` memakai Chart.js tree-shaken yang membaca JSON dari DOM, merender state `TBD` jujur saat data belum ada, dan otomatis merender grafik responsif + `<details>` tabel saat data terisi.
- [ ] Implementasikan `heroMotion.js`, `progressAndNav.js`, `scrollySteps.js`, dan `sectionReveals.js` lewat satu entry `src/scripts/main.js` berbasis `gsap.matchMedia()` (desktop sticky vs mobile non-sticky vs `prefers-reduced-motion`).

### Tahap E — Verifikasi, Build & Deployment
- [ ] Jalankan `npm run dev` dan lakukan click-through test seluruh kontrol interaktif di Desktop (`1440px`, `1280px`), Tablet (`768px`), dan Mobile (`360px`, `390px`).
- [ ] Verifikasi zero console error, zero horizontal overflow, keyboard focus ring, `200%` zoom, `prefers-reduced-motion`, dan No-JS readability.
- [ ] Jalankan `npm run build` dan `npm run preview`, lalu verifikasi Lighthouse (Performance `>= 90`, Accessibility `>= 95`).
- [ ] Push ke GitHub repository dan hubungkan ke Vercel (static preset, output `dist`).
- [ ] Verifikasi Production URL Vercel di browser desktop dan ponsel, lalu simpan catatan prosedur update JSON (Bagian 6.5) di `README.md` untuk tim.
