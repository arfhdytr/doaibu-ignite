export type FeatureClusterId = 'all' | 'identity' | 'tasks' | 'ai' | 'economy';

export interface DatasetFeature {
  name: string;
  cluster: Exclude<FeatureClusterId, 'all'>;
  kind: 'Kategorikal (Nominal)' | 'Kategorikal (Ordinal)' | 'Numerik (Skala 0-1)' | 'Numerik (Skala Besar)';
  description: string;
  note?: string;
}

export interface QualityCheckItem {
  check: string;
  method: string;
  statusLabel: string;
  action: string;
  resultValue: string;
}

export interface EdaTabItem {
  id: string;
  label: string;
  heading: string;
  status: 'tbd' | 'completed';
  methodology: string;
  notebookRef: string;
  figurePath: string | null;
  figureAlt: string;
  expectedArtifacts: string[];
  summaryPoints: string[];
}

export const DATASET_OVERVIEW = [
  { value: '40.000', label: 'Total Profil Pekerjaan', sub: 'JOB_00001 s.d. JOB_40000' },
  { value: '32.000', label: 'Data Training (80%)', sub: 'Dengan target automation_risk_score' },
  { value: '8.000', label: 'Data Testing (20%)', sub: 'Evaluasi akhir submisi kompetisi' },
  { value: '24 + 1', label: 'Fitur Prediktor & Target', sub: '4 kategorikal + 20 numerik + 1 target' },
];

export const FEATURE_CLUSTERS: { id: FeatureClusterId; label: string; count: number }[] = [
  { id: 'all', label: 'Semua Fitur', count: 24 },
  { id: 'identity', label: 'Identitas & Kualifikasi', count: 5 },
  { id: 'tasks', label: 'Sifat Tugas & Human Skills', count: 7 },
  { id: 'ai', label: 'Eksposur & Kematangan AI', count: 5 },
  { id: 'economy', label: 'Ekonomi, Regulasi & Pasar', count: 7 },
];

export const DATASET_FEATURES: DatasetFeature[] = [
  // Klaster 1: Identitas & Kualifikasi (5)
  {
    name: 'job_role',
    cluster: 'identity',
    kind: 'Kategorikal (Nominal)',
    description: 'Nama profesi pekerjaan (20 jenis profesi berbeda).',
  },
  {
    name: 'industry_sector',
    cluster: 'identity',
    kind: 'Kategorikal (Nominal)',
    description: 'Sektor industri tempat posisi bekerja (10 sektor industri).',
  },
  {
    name: 'education_level',
    cluster: 'identity',
    kind: 'Kategorikal (Ordinal)',
    description: 'Tingkat pendidikan minimum berurutan: High School < Bachelor < Master < PhD.',
    note: 'Di-encode ordinal 0 s.d. 3 secara konsisten di seluruh jalur.',
  },
  {
    name: 'experience_required_years',
    cluster: 'identity',
    kind: 'Numerik (Skala Besar)',
    description: 'Lama pengalaman kerja yang dibutuhkan dalam satuan tahun.',
  },
  {
    name: 'domain_specific_knowledge_level',
    cluster: 'identity',
    kind: 'Numerik (Skala 0-1)',
    description: 'Tingkat kebutuhan pengetahuan khusus bidang pekerjaan.',
  },

  // Klaster 2: Sifat Tugas & Human Skills (7)
  {
    name: 'task_repetition_level',
    cluster: 'tasks',
    kind: 'Numerik (Skala 0-1)',
    description: 'Seberapa berulang pola tugas sehari-hari pada posisi tersebut.',
  },
  {
    name: 'creativity_requirement',
    cluster: 'tasks',
    kind: 'Numerik (Skala 0-1)',
    description: 'Tingkat kebutuhan kreativitas dan pemecahan masalah terbuka.',
  },
  {
    name: 'physical_labor_level',
    cluster: 'tasks',
    kind: 'Numerik (Skala 0-1)',
    description: 'Porsi kerja fisik langsung dalam aktivitas harian.',
  },
  {
    name: 'analytical_complexity',
    cluster: 'tasks',
    kind: 'Numerik (Skala 0-1)',
    description: 'Kerumitan analisis kognitif yang dituntut oleh pekerjaan.',
  },
  {
    name: 'social_interaction_level',
    cluster: 'tasks',
    kind: 'Numerik (Skala 0-1)',
    description: 'Intensitas interaksi langsung dengan manusia atau klien.',
  },
  {
    name: 'communication_requirement',
    cluster: 'tasks',
    kind: 'Numerik (Skala 0-1)',
    description: 'Kebutuhan keterampilan komunikasi dan persuasi.',
  },
  {
    name: 'team_collaboration_level',
    cluster: 'tasks',
    kind: 'Numerik (Skala 0-1)',
    description: 'Intensitas kolaborasi lintas peran di dalam tim.',
  },

  // Klaster 3: Eksposur & Kematangan AI (5)
  {
    name: 'ai_tool_availability',
    cluster: 'ai',
    kind: 'Kategorikal (Nominal)',
    description: 'Ketersediaan alat AI pada bidang terkait.',
    note: 'Penting: nilai "None" adalah kategori sah, bukan missing value (dibaca dengan keep_default_na=False).',
  },
  {
    name: 'ai_tool_maturity_score',
    cluster: 'ai',
    kind: 'Numerik (Skala 0-1)',
    description: 'Tingkat kematangan teknologi AI yang relevan di bidang tersebut.',
  },
  {
    name: 'percent_tasks_automatable',
    cluster: 'ai',
    kind: 'Numerik (Skala 0-1)',
    description: 'Porsi tugas pekerjaan yang secara teknis dapat diotomatisasi.',
  },
  {
    name: 'ai_dependency_current',
    cluster: 'ai',
    kind: 'Numerik (Skala 0-1)',
    description: 'Tingkat ketergantungan operasional terhadap AI pada kondisi saat ini.',
  },
  {
    name: 'ai_dependency_future',
    cluster: 'ai',
    kind: 'Numerik (Skala 0-1)',
    description: 'Perkiraan ketergantungan terhadap AI pada masa mendatang.',
  },

  // Klaster 4: Ekonomi, Regulasi & Pasar (7)
  {
    name: 'avg_salary_idr',
    cluster: 'economy',
    kind: 'Numerik (Skala Besar)',
    description: 'Rata-rata kompensasi gaji dalam satuan rupiah (IDR).',
  },
  {
    name: 'job_growth_rate',
    cluster: 'economy',
    kind: 'Numerik (Skala Besar)',
    description: 'Laju pertumbuhan lapangan kerja (nilai negatif sah menurut panduan).',
  },
  {
    name: 'skill_complexity_score',
    cluster: 'economy',
    kind: 'Numerik (Skala 0-1)',
    description: 'Kerumitan keseluruhan keterampilan yang dituntut profesi.',
  },
  {
    name: 'regulation_strictness_level',
    cluster: 'economy',
    kind: 'Numerik (Skala 0-1)',
    description: 'Ketatnya regulasi hukum atau standar kepatuhan sektor.',
  },
  {
    name: 'ethical_risk_level',
    cluster: 'economy',
    kind: 'Numerik (Skala 0-1)',
    description: 'Tingkat risiko etis apabila keputusan pekerjaan diotomatisasi.',
  },
  {
    name: 'training_hours_needed',
    cluster: 'economy',
    kind: 'Numerik (Skala Besar)',
    description: 'Estimasi jumlah jam pelatihan yang dibutuhkan untuk menguasai peran.',
  },
  {
    name: 'job_demand_index',
    cluster: 'economy',
    kind: 'Numerik (Skala 0-1)',
    description: 'Indeks permintaan pasar tenaga kerja terhadap posisi tersebut.',
  },
];

export const DATA_QUALITY_SCORECARD: QualityCheckItem[] = [
  {
    check: 'Missing Value (Train / Test)',
    method: 'read_csv(..., keep_default_na=False, na_values=[""])',
    statusLabel: 'Terverifikasi (Keputusan Sel 3.1)',
    action: 'Tidak ada imputasi; tidak ditemukan missing value sejati.',
    resultValue: '0 / 0 (konfirmasi log output: TBD)',
  },
  {
    check: 'Kategori "None" pada ai_tool_availability',
    method: 'Pengecekan proporsi string "None" pada train dan test',
    statusLabel: 'Terverifikasi (Sel 1.3 & 3.1)',
    action: 'Dipertahankan sebagai kategori sah agar informasi tidak hilang sebagai NaN.',
    resultValue: 'Proporsi eksak train/test: TBD',
  },
  {
    check: 'Baris & ID Duplikat',
    method: 'is_unique pada ID dan duplicated() tanpa kolom ID',
    statusLabel: 'Terverifikasi (Keputusan Sel 3.1)',
    action: 'Tidak ada baris yang dibuang; urutan test sejajar dengan sample_submission.',
    resultValue: '0 duplikat (konfirmasi log output: TBD)',
  },
  {
    check: 'Rentang Nilai Fitur Skala 0-1 & Nilai Negatif',
    method: 'Validasi batas [0, 1] pada UNIT_COLS dan verifikasi job_growth_rate',
    statusLabel: 'Kode Siap / Output TBD',
    action: 'Nilai negatif pada job_growth_rate sah; tidak dilakukan koreksi paksa.',
    resultValue: 'Jumlah pelanggaran [0,1]: TBD',
  },
  {
    check: 'Outlier Numerik (Metode IQR 1.5x)',
    method: 'Deteksi ekor distribusi pada kolom skala besar (gaji & jam pelatihan)',
    statusLabel: 'Terverifikasi (Keputusan Sel 3.1)',
    action: 'Outlier tidak dibuang/di-clip; log1p diterapkan khusus pada jalur NN.',
    resultValue: 'Jumlah baris outlier eksak: TBD',
  },
  {
    check: 'Kategori Baru di Test (Unseen Categories)',
    method: 'set(test[c]) - set(train[c]) pada seluruh 4 fitur kategorikal',
    statusLabel: 'Tervalidasi via Assert Sel 3.3',
    action: 'Urutan kategori dikunci identik di ketiga jalur preprocessing.',
    resultValue: '0 kategori baru (konfirmasi log output: TBD)',
  },
  {
    check: 'Train-Test Covariate Shift',
    method: 'Uji KS 2-sampel (Bonferroni), Chi-square, dan Adversarial Validation AUC',
    statusLabel: 'Output Eksperimen TBD',
    action: 'Menilai seberapa andal skor validasi lokal CV terhadap distribusi test.',
    resultValue: 'Adversarial AUC: TBD',
  },
];

export const EDA_TABS: EdaTabItem[] = [
  {
    id: 'eda-target',
    label: 'Distribusi Target',
    heading: 'Analisis Target automation_risk_score (0-1)',
    status: 'tbd',
    methodology:
      'Histogram + KDE, Boxplot, Q-Q plot terhadap distribusi Uniform(0,1), uji Kolmogorov-Smirnov, serta penghitungan Mean Baseline (acuan performa minimum model).',
    notebookRef: 'Input Data-Preprocessing.ipynb · Sel 2.2',
    figurePath: null,
    figureAlt: 'Slot grafik distribusi target, boxplot, dan Q-Q plot automation_risk_score (TBD)',
    expectedArtifacts: [
      'Statistik ringkas: Mean, Median, SD, Skewness, Kurtosis (TBD)',
      'Hasil uji KS terhadap Uniform(0,1): D-stat & p-value (TBD)',
      'Baseline rata-rata: RMSE & MAE acuan (TBD)',
    ],
    summaryPoints: [
      'Menjadi dasar penentuan stratifikasi 10 desil pada skema 5-Fold Stratified CV.',
      'Angka eksak dan grafik 3-panel akan otomatis tampil setelah ekspor dari Kaggle diletakkan di public/images/results/.',
    ],
  },
  {
    id: 'eda-categorical',
    label: 'Kategorikal & Profesi',
    heading: 'Sebaran Risiko Lintas Profesi, Sektor, dan Pendidikan',
    status: 'tbd',
    methodology:
      'Crosstab heatmap job_role x industry_sector, bar chart rata-rata target + 95% CI untuk 4 fitur kategorikal, serta uji non-parametrik Kruskal-Wallis dan ukuran efek eta-squared.',
    notebookRef: 'Input Data-Preprocessing.ipynb · Sel 2.4',
    figurePath: null,
    figureAlt: 'Slot grafik rata-rata target per kategori dan heatmap job_role x industry_sector (TBD)',
    expectedArtifacts: [
      'Heatmap sebaran 20 job_role x 10 industry_sector (TBD)',
      'Peringkat eta-squared & p-value Kruskal-Wallis untuk 4 fitur kategorikal (TBD)',
      'Perbandingan rata-rata risiko antara kategori "None" vs ketersediaan alat AI lain (TBD)',
    ],
    summaryPoints: [
      'Memastikan kategori kecil tetap terwakili seimbang dan menguji seberapa kuat label jabatan menjelaskan variasi risiko.',
    ],
  },
  {
    id: 'eda-nonlinear',
    label: 'Korelasi & Non-Linearitas',
    heading: 'Korelasi, Multikolinearitas (VIF), Mutual Information & Pola Non-Linear',
    status: 'tbd',
    methodology:
      'Perbandingan Pearson vs Spearman terhadap target, matriks Spearman antar-fitur, perhitungan VIF dari invers matriks korelasi, Mutual Information Regression, serta plot rata-rata target per 20 kuantil untuk Top-6 fitur MI.',
    notebookRef: 'Input Data-Preprocessing.ipynb · Sel 2.5 & 2.6',
    figurePath: null,
    figureAlt: 'Slot grafik korelasi Spearman, Mutual Information, dan kurva 20-kuantil non-linear (TBD)',
    expectedArtifacts: [
      'Daftar pasangan fitur dengan |rho| > 0.30 dan nilai VIF tertinggi (TBD)',
      'Peringkat Top-6 fitur numerik berdasarkan Mutual Information (TBD)',
      'Kurva 20-kuantil + 95% CI untuk mendeteksi hubungan non-monotonik (TBD)',
    ],
    summaryPoints: [
      'Sel 2.6 juga menjalankan uji sinyal cepat HistGradientBoosting holdout 80:20 dan Permutation Importance (hasil skor: TBD).',
    ],
  },
  {
    id: 'eda-interaction',
    label: 'Interaksi & Covariate Shift',
    heading: 'Uji Interaksi Fitur & Validasi Pergeseran Distribusi Train-Test',
    status: 'tbd',
    methodology:
      'Eksperimen kontrol 3 arah: (a) Ridge Linear, (b) HistGB Aditif dengan interaction_cst tanpa interaksi antar-fitur, dan (c) HistGB Penuh dengan interaksi, ditambah heatmap 5x5 kuantil dan Adversarial Validation (Stratified 5-Fold Classifier Train vs Test).',
    notebookRef: 'Input Data-Preprocessing.ipynb · Sel 2.7 & 2.8',
    figurePath: null,
    figureAlt: 'Slot perbandingan R2 interaksi fitur dan scatter korelasi train vs test (TBD)',
    expectedArtifacts: [
      'Tabel R2 / RMSE / MAE: Ridge vs Boosting Aditif vs Boosting Penuh (TBD)',
      'Simpangan rata-rata & maksimum dari pola aditif pada pasangan Top-4 fitur (TBD)',
      'Skor Adversarial Validation AUC (ambang indikasi shift > 0.55): TBD',
    ],
    summaryPoints: [
      'Catatan metodologi Sel 2.7: apabila tambahan R2 dari interaksi nyata, model penangkap interaksi (GBDT, Deep Learning tabular, dan TabFM) menjadi kandidat kunci untuk diuji.',
    ],
  },
];

