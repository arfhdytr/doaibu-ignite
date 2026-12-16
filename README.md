# WebStory Data Science IGNITE 2026
## Indonesia 2030: Siapa yang Tergantikan AI?

Website editorial interaktif berbasis **Astro (Static Output)** untuk menyampaikan proses dan hasil pemodelan regresi `automation_risk_score` pada kompetisi Data Science / Data Mining IGNITE 2026.

### Stack Utama
- **Astro 5** (`output: 'static'`, tanpa SSR adapter untuk deploy langsung ke Vercel)
- **GSAP + ScrollTrigger** (`gsap.matchMedia()` untuk sinkronisasi scroll, progress bar, dan fallback `prefers-reduced-motion` serta mobile)
- **Chart.js** (tree-shaken, lazy-initialized saat data eksperimen sudah diisi)
- **Font Self-Hosted (`@fontsource`)**: Newsreader, Plus Jakarta Sans, IBM Plex Mono

### Menjalankan Secara Lokal

```bash
npm install
npm run dev
```

Build produksi statis:

```bash
npm run build
npm run preview
```

### Cara Mengisi Hasil Eksperimen Aktual (Dari `TBD` ke Data Final)

Seluruh hasil eksperimen dan output ekspor Kaggle (`prep/*.parquet`, `prep_config.json`, EDA plots, 5-Fold CV metrics ML/DL/TabFM, dan SHAP) dipisahkan dari komponen UI agar dapat diperbarui tanpa merombak kode `.astro`:

1. **Identitas Tim:** Perbarui `src/data/site.ts` (`teamName`, `teamMembers`, `institution`, `repoUrl`).
2. **Hasil EDA & Quality Scorecard:** Perbarui `src/data/dataset.ts` dan letakkan gambar ekspor plot (PNG/WebP) di `public/images/results/`, lalu isi field `figurePath`.
3. **Hasil Preprocessing (`prep_config.json`):** Perbarui catatan `LOG_COLS` dan status artifak pada `src/data/preprocessing.ts`.
4. **Perbandingan Model ML vs DL vs TabFM:** Perbarui `src/data/models.json`, ubah `"experimentStatus": "completed"`, isi metrik numerik dan `visualAsset.src`. Grafik Chart.js dan tabel matriks akan otomatis aktif.
5. **Evaluasi Model & Verdict:** Perbarui `src/data/evaluation.json`, ubah `"status": "completed"`, isi `cvLeaderboard`, `selectedModel`, dan `figurePath`.
6. **Explainable AI (SHAP):** Perbarui `src/data/xai.json`, ubah `"status": "completed"`, isi `topFeatures` dan `figurePath`.
7. **Kesimpulan:** Perbarui `src/data/conclusion.json` dengan ringkasan akhir.

### Deployment (GitHub -> Vercel)
- Framework Preset: **Astro**
- Build Command: `npm run build`
- Output Directory: `dist`
- Tidak memerlukan `@astrojs/vercel` adapter karena situs 100% statis.

