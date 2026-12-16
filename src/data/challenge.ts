export interface ChallengeBeat {
  step: number;
  kicker: string;
  title: string;
  body: string;
  metricValue: string;
  metricLabel: string;
  visualCaption: string;
}

export const CHALLENGE_BEATS: ChallengeBeat[] = [
  {
    step: 1,
    kicker: 'Konteks 01 · Adopsi AI 2030',
    title: 'Gelombang Otomatisasi Merambah Melampaui Kerja Fisik',
    body: 'Menjelang tahun 2030, percepatan adopsi Artificial Intelligence di Indonesia mengubah struktur tugas di lintas sektor industri. Otomatisasi kini tidak hanya menyentuh pekerjaan manual yang berulang, tetapi juga tugas pengolahan informasi dan analisis rutin.',
    metricValue: '2030',
    metricLabel: 'Horizon proyeksi transformasi tenaga kerja',
    visualCaption: 'Pergeseran batas tugas yang dapat diotomatisasi oleh sistem AI generasi baru.',
  },
  {
    step: 2,
    kicker: 'Konteks 02 · Karakteristik Pekerjaan',
    title: 'Nama Jabatan Saja Tidak Cukup Mengukur Kerentanan',
    body: 'Dua posisi pada industri berbeda dapat memiliki tingkat kerentanan yang bertolak belakang. Risiko otomatisasi dibentuk oleh kombinasi 24 karakteristik pekerjaan: mulai dari tingkat repetisi tugas, kebutuhan kreativitas, interaksi sosial, kematangan alat AI, hingga ketatnya regulasi dan risiko etis.',
    metricValue: '24',
    metricLabel: 'Karakteristik profil pekerjaan yang dianalisis',
    visualCaption: 'Interaksi multi-dimensi antara tugas rutin, keahlian manusia, kematangan AI, dan regulasi.',
  },
  {
    step: 3,
    kicker: 'Konteks 03 · Program Reskilling Nasional',
    title: 'Mandat Kementerian Transformasi Tenaga Kerja',
    body: 'Dalam skenario kompetisi, Kementerian Transformasi Tenaga Kerja merancang Program Reskilling Nasional untuk membantu pekerja beradaptasi sebelum disrupsi meluas. Tantangannya: memetakan risiko dari 40.000 profil pekerjaan secara objektif dan konsisten.',
    metricValue: '40.000',
    metricLabel: 'Profil pekerjaan dalam dataset kompetisi',
    visualCaption: 'Pemetaan skor risiko kontinu automation_risk_score pada rentang 0.00 hingga 1.00.',
  },
  {
    step: 4,
    kicker: 'Konteks 04 · Keterbatasan Anggaran',
    title: 'Anggaran Terbatas Menuntut Prioritas Berbasis Prediksi',
    body: 'Pelatihan ulang berskala nasional tidak dapat dibagikan merata tanpa prioritas. Model machine learning yang memprediksi automation_risk_score secara akurat menjadi alat bantu keputusan agar alokasi dana pelatihan difokuskan pada kelompok pekerjaan paling rentan.',
    metricValue: '0.00 - 1.00',
    metricLabel: 'Skala target regresi automation_risk_score',
    visualCaption: 'Perbandingan alokasi seragam tanpa model melawan prioritisasi berbasis skor prediksi risiko.',
  },
];

