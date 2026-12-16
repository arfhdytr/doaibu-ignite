export interface PrepBranch {
  id: 'tree' | 'nn' | 'tabfm';
  name: string;
  shortLabel: string;
  colorVar: string;
  targetModels: string[];
  encoding: string;
  numericHandling: string;
  artifacts: string[];
  notes: string;
}

export interface PrepDecisionRow {
  topic: string;
  decision: string;
  rationale: string;
}

export const CV_CONFIG = {
  method: '5-Fold Stratified Cross-Validation',
  stratification: '10 Desil Target (pd.qcut(y, 10))',
  seed: 42,
  folds: 5,
  exportStatus: 'Placeholder (file prep/*.parquet & prep_config.json belum diekspor ke repo lokal)',
};

export const PREP_BRANCHES: PrepBranch[] = [
  {
    id: 'tree',
    name: 'Jalur Tree (Conventional ML)',
    shortLabel: 'tree',
    colorVar: '--model-ml',
    targetModels: ['LightGBM', 'XGBoost', 'CatBoost', 'Random Forest', 'HistGB'],
    encoding: 'education_level -> ordinal int8 (0-3); 3 nominal (job_role, industry_sector, ai_tool_availability) -> pandas category dengan urutan terkunci.',
    numericHandling: 'Seluruh 20 fitur numerik dipertahankan pada skala asli tanpa scaling maupun transformasi log.',
    artifacts: ['prep/X_tree.parquet (TBD)', 'prep/X_tree_test.parquet (TBD)'],
    notes: 'Model berbasis pohon invarian terhadap transformasi monotonik skala fitur numerik dan memanfaatkan split kategorikal native.',
  },
  {
    id: 'nn',
    name: 'Jalur Neural Network (Deep Learning)',
    shortLabel: 'nn',
    colorVar: '--model-dl',
    targetModels: ['MLP Tabular', 'FT-Transformer', 'TabNet'],
    encoding: 'education_level -> ordinal + StandardScaler; 3 nominal disediakan dalam 2 bentuk: integer index (embedding) dan one-hot encoding melalui sklearn ColumnTransformer.',
    numericHandling: 'Transformasi log1p pada kolom skala besar non-negatif dengan |skew| > 1 (daftar runtime LOG_COLS: TBD), dilanjutkan StandardScaler yang di-fit hanya pada data train.',
    artifacts: [
      'prep/X_nn_num.parquet (TBD)',
      'prep/X_nn_cat.parquet (TBD)',
      'prep/X_nn_onehot.parquet (TBD)',
      'prep/nn_preprocessor.joblib (TBD)',
    ],
    notes: 'Validasi internal Sel 3.5 memastikan output ColumnTransformer identik dengan transformasi manual (selisih maksimum < 1e-4) tanpa target leakage.',
  },
  {
    id: 'tabfm',
    name: 'Jalur TabFM (Tabular Foundation Models)',
    shortLabel: 'tabfm',
    colorVar: '--model-tabfm',
    targetModels: ['TabM', 'TabPFN 2.5', 'TabDPT', 'TabICLv2'],
    encoding: 'education_level -> ordinal int8 (0-3); 3 nominal dipertahankan sebagai string beserta daftar indeks kolom kategorikal (TABFM_CAT_IDX).',
    numericHandling: 'Nilai numerik mentah dipertahankan agar diproses oleh mekanisme normalisasi internal masing-masing foundation model.',
    artifacts: ['prep/X_tabfm.parquet (TBD)', 'prep/X_tabfm_test.parquet (TBD)', 'prep/prep_config.json (TBD)'],
    notes: 'Menggunakan urutan baris, ID, dan indeks 5-Fold yang 100% identik dengan jalur tree dan nn agar evaluasi lintas paradigma adil.',
  },
];

export const PREP_DECISIONS: PrepDecisionRow[] = [
  {
    topic: 'Missing Value',
    decision: 'Tidak ada imputasi',
    rationale: 'Tidak ditemukan missing value sejati; nilai "None" pada ai_tool_availability adalah kategori sah.',
  },
  {
    topic: 'Duplikat',
    decision: 'Tidak ada baris dibuang',
    rationale: 'Tidak terdapat baris maupun ID duplikat pada pemeriksaan integritas data.',
  },
  {
    topic: 'Koreksi Tipe Data',
    decision: 'education_level -> ordinal; 3 nominal -> category / indeks / string',
    rationale: 'Menyesuaikan sifat variabel serta kebutuhan spesifik masing-masing keluarga model.',
  },
  {
    topic: 'Outlier',
    decision: 'Tidak dibuang atau di-clip',
    rationale: 'Ekor distribusi skala besar (gaji & jam pelatihan) diredam dengan log1p khusus jalur NN; model tree tidak sensitif.',
  },
  {
    topic: 'Transformasi & Scaling',
    decision: 'log1p + StandardScaler khusus jalur NN (fit hanya di train)',
    rationale: 'Menstabilkan gradien neural network tanpa kebocoran data; jalur tree dan TabFM tidak membutuhkan scaling.',
  },
  {
    topic: 'Feature Engineering & Selection',
    decision: 'Ditunda hingga pasca-Baseline (Status: TBD)',
    rationale: 'Sesuai Notebook 01 Sel 3.1, FE/FS dikerjakan terpisah setelah baseline agar dampak setiap fitur baru terukur objektif.',
  },
];

