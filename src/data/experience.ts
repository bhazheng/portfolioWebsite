import type { ImpactMetric } from '../types/career'
import type { Locale } from '../i18n'

export interface ExperienceEntry {
  id: string
  role: string
  team?: string
  organization: string
  period: string
  location: string
  current: boolean
  type: string
  bullets: string[]
  metrics: ImpactMetric[]
  tech: string[]
}

export const EXPERIENCE: Record<Locale, ExperienceEntry[]> = {
  en: [
    {
      id: 'pesta-pora',
      role: 'Strategic Business Analytic Officer',
      team: 'Project Management — External Relation & Facilities Maintenance',
      organization: 'PT. Pesta Pora Abadi',
      period: 'Jun 2026 — Present',
      location: 'Malang, East Java, ID',
      current: true,
      type: 'Full-time',
      bullets: [
        'Build and maintain an operations dashboard in Looker Studio and Power BI for Facilities and Maintenance (FnM) and External Relations to track 8,000+ documents and spot bottlenecks.',
        'Clean and analyze facilities and maintenance data in Excel and Google Sheets. For External Relations, analyze parking permit data and present it in weekly and monthly reporting decks.',
        'Work with IT project managers to document business requirements and turn facilities and maintenance workflows into prototypes.'
      ],
      metrics: [{ value: '8,000+', label: 'Documents tracked' }],
      tech: ['Looker Studio', 'Power BI', 'Google Sheets', 'Excel Analytics', 'BRD & Prototyping']
    },
    {
      id: 'ojk',
      role: 'Business Analyst Intern',
      team: 'Dept. of Regulation and Capital Market Development (DPPM)',
      organization: 'Otoritas Jasa Keuangan (OJK)',
      period: 'Nov 2025 — May 2026',
      location: 'Central Jakarta, ID',
      current: false,
      type: 'Internship',
      bullets: [
        'Helped draft OJK’s proposed digital asset regulation by comparing capital-market rules with international standards.',
        'Helped review capital-market rules by comparing proposed regional financing guidelines with existing requirements and reviewing reporting exemptions.',
        'Recorded meeting decisions and followed up on outstanding items.'
      ],
      metrics: [],
      tech: ['Regulatory Benchmarking', 'Capital Market Regulation', 'Compliance Analysis', 'Policy Alignment']
    },
    {
      id: 'lab-assistant',
      role: 'Laboratory Teaching Assistant',
      organization: 'Faculty of Computer Science, Universitas Brawijaya',
      period: 'Sep 2021 — Jul 2023',
      location: 'Malang, East Java, ID',
      current: false,
      type: 'Academic',
      bullets: [
        'Created programming and database learning materials for 270+ students.',
        'Led workshops on data modeling and guided students through entity relationship diagrams and SQL queries.',
        'Assessed students’ problem-solving and gave feedback.'
      ],
      metrics: [{ value: '270+', label: 'Students reached' }],
      tech: ['Advanced SQL', 'Data Modeling', 'ERD Architecture', 'Technical Mentoring']
    }
  ],
  id: [
    {
      id: 'pesta-pora',
      role: 'Strategic Business Analytic Officer',
      team: 'Manajemen Proyek — Hubungan Eksternal & Pemeliharaan Fasilitas',
      organization: 'PT. Pesta Pora Abadi',
      period: 'Jun 2026 — Sekarang',
      location: 'Malang, Jawa Timur, ID',
      current: true,
      type: 'Penuh waktu',
      bullets: [
        'Mengembangkan dan mengelola dashboard operasional di Looker Studio dan Power BI untuk tim Fasilitas dan Pemeliharaan (FnM) serta Hubungan Eksternal agar mereka dapat memantau 8.000+ dokumen dan menemukan hambatan proses.',
        'Membersihkan dan menganalisis data fasilitas dan pemeliharaan di Excel dan Google Sheets. Untuk Hubungan Eksternal, menganalisis data izin parkir dan menyajikannya dalam slide laporan mingguan dan bulanan.',
        'Bekerja sama dengan manajer proyek TI untuk mendokumentasikan kebutuhan bisnis dan membuat prototipe alur kerja fasilitas dan pemeliharaan.'
      ],
      metrics: [{ value: '8.000+', label: 'Dokumen dipantau' }],
      tech: ['Looker Studio', 'Power BI', 'Google Sheets', 'Analitik Excel', 'BRD & Prototyping']
    },
    {
      id: 'ojk',
      role: 'Business Analyst Intern',
      team: 'Departemen Pengaturan dan Pengembangan Pasar Modal (DPPM)',
      organization: 'Otoritas Jasa Keuangan (OJK)',
      period: 'Nov 2025 — Mei 2026',
      location: 'Jakarta Pusat, ID',
      current: false,
      type: 'Magang',
      bullets: [
        'Membantu menyusun Rancangan Peraturan OJK tentang Aset Digital dengan membandingkan aturan pasar modal dengan standar internasional.',
        'Membantu meninjau aturan pasar modal dengan membandingkan usulan pedoman pembiayaan daerah dengan ketentuan yang berlaku dan menelaah pengecualian pelaporan.',
        'Mencatat hasil rapat dan menindaklanjuti hal-hal yang belum selesai.'
      ],
      metrics: [],
      tech: ['Benchmarking Regulasi', 'Regulasi Pasar Modal', 'Analisis Kepatuhan', 'Keselarasan Kebijakan']
    },
    {
      id: 'lab-assistant',
      role: 'Asisten Praktikum Laboratorium',
      organization: 'Fakultas Ilmu Komputer, Universitas Brawijaya',
      period: 'Sep 2021 — Jul 2023',
      location: 'Malang, Jawa Timur, ID',
      current: false,
      type: 'Akademik',
      bullets: [
        'Menyusun materi pemrograman dan basis data untuk 270+ mahasiswa.',
        'Memfasilitasi lokakarya pemodelan data dan membimbing mahasiswa membuat diagram relasi entitas serta menulis kueri SQL.',
        'Menilai kemampuan pemecahan masalah mahasiswa dan memberikan umpan balik.'
      ],
      metrics: [{ value: '270+', label: 'Mahasiswa penerima materi' }],
      tech: ['SQL Lanjutan', 'Pemodelan Data', 'Arsitektur ERD', 'Mentoring Teknis']
    }
  ]
}
