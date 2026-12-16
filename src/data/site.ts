export interface ChapterItem {
  number: string;
  id: string;
  shortLabel: string;
  title: string;
  quickNav?: boolean;
}

export const SITE_META = {
  title: 'Indonesia 2030: Siapa yang Tergantikan AI? | Data Science IGNITE 2026',
  description:
    'WebStory riset dan pemodelan Data Science IGNITE 2026: memprediksi automation_risk_score pada 40.000 profil pekerjaan untuk mendukung Program Reskilling Nasional.',
  competitionLabel: 'DATA SCIENCE IGNITE 2026 · LAPORAN RISET & PEMODELAN',
  teamName: '[Nama Tim: TBD]',
  teamMembers: '[Daftar Anggota Tim: TBD]',
  institution: '[Institusi / Afiliasi: TBD]',
  repoUrl: null as string | null,
  notebookSource: 'Input Data-Preprocessing.ipynb',
};

export const CHAPTERS: ChapterItem[] = [
  { number: '01', id: 'hero', shortLabel: 'Hero', title: 'Indonesia 2030: Siapa yang Tergantikan AI?' },
  { number: '02', id: 'challenge', shortLabel: 'Tantangan', title: 'Ketika AI Mengubah Dunia Kerja' },
  { number: '03', id: 'data', shortLabel: 'Data', title: 'Memahami Karakteristik Dunia Kerja', quickNav: true },
  { number: '04', id: 'preparation', shortLabel: 'Preparasi', title: 'Dari Data Mentah Menjadi Data Siap Model' },
  { number: '05', id: 'models', shortLabel: 'Model', title: 'Tiga Pendekatan, Satu Tujuan', quickNav: true },
  { number: '06', id: 'evaluation', shortLabel: 'Evaluasi', title: 'The Verdict: Mengukur Performa Model', quickNav: true },
  { number: '07', id: 'xai', shortLabel: 'XAI', title: 'Behind the Prediction: Memahami Keputusan Model', quickNav: true },
  { number: '08', id: 'conclusion', shortLabel: 'Kesimpulan', title: 'Preparing the Future of Work' },
];

