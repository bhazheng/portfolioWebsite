export type Locale = 'en' | 'id'

export const LOCALES: readonly Locale[] = ['en', 'id']
export const DEFAULT_LOCALE: Locale = 'en'

/** English lives at `/`, Indonesian at `/id/`. */
export function localePath(locale: Locale): string {
  return locale === DEFAULT_LOCALE ? '/' : `/${locale}/`
}


export interface UiStrings {
  htmlLang: string
  title: string
  description: string
  skipLink: string
  /** Nav labels keyed by `NAV_SECTIONS[].id`. */
  nav: Record<'hero' | 'experience' | 'education' | 'projects' | 'skills' | 'contact', string>
  header: {
    brandAria: string
    navLabel: string
    showNav: string
    toLight: string
    toDark: string
    languageLabel: string
  }
  hero: {
    intro: string
    paragraph: string
    emailCta: string
    moreContact: string
    copyEmail: string
    emailCopied: string
    cvCta: string
    newTab: string
    status: string
    projectsCta: string
    portraitAlt: string
  }
  experience: { heading: string; subtitle: string; stamp: string; more: string; less: string }
  education: { heading: string; subtitle: string }
  projects: {
    heading: string
    subtitle: string
    openCaseStudy: string
    close: string
    problem: string
    approach: string
    outcome: string
    viewGithub: string
    visitWebsite: string
    readPaper: string
  }
  skills: { heading: string; subtitle: string }
  contact: { heading: string; subtitle: string; copy: string; copied: string; whatsappHint: string; cvHint: string }
  footer: { rights: string }
}

/** Public Google Drive copy of the CV (view or download). */
export const CV_URL = 'https://drive.google.com/file/d/175hnUPSlgz3KgXQ4bfhhujAA4wTawXff/view?usp=sharing'

export const HERO_HEADLINE = ['Data Analytics', 'Machine Learning'] as const
export const OWNER_NAME = { first: 'Akbar', nickname: 'Lucky', last: 'Basuki' } as const
const TITLE = `${OWNER_NAME.first} ${OWNER_NAME.nickname} ${OWNER_NAME.last} — ${HERO_HEADLINE.join(' & ')}`

export const UI: Record<Locale, UiStrings> = {
  en: {
    htmlLang: 'en',
    title: TITLE,
    description:
      'Akbar Lucky Basuki builds operations dashboards and analyzes data. Explore his work in business intelligence, regulatory research, and machine learning.',
    skipLink: 'Skip to content',
    nav: {
      hero: 'Home',
      experience: 'Experience',
      education: 'Education',
      projects: 'Projects',
      skills: 'Skills',
      contact: 'Contact'
    },
    header: {
      brandAria: 'Akbar Lucky Basuki — home',
      navLabel: 'Main navigation',
      showNav: 'Show navigation',
      toLight: 'Switch to light theme',
      toDark: 'Switch to dark theme',
      languageLabel: 'Language'
    },
    hero: {
      intro: "Hello, I'm",
      paragraph:
        'I build dashboards that help operations teams spot bottlenecks. At Pesta Pora Abadi, my dashboard tracks 8,000+ documents. I previously supported regulatory research at OJK.',
      emailCta: 'Email me',
      moreContact: 'More contact options',
      copyEmail: 'Copy email',
      emailCopied: 'Email copied',
      cvCta: 'View CV',
      newTab: 'opens in a new tab',
      status: 'Open to data analytics, data science, and machine learning roles',
      projectsCta: 'Explore projects',
      portraitAlt: 'Akbar Lucky Basuki'
    },
    experience: {
      heading: 'Experience',
      subtitle: 'My work in analytics, compliance research, and academic mentoring.',
      stamp: 'Operations dashboards and regulatory research',
      more: 'Show {n} more',
      less: 'Show less'
    },
    education: {
      heading: 'Education',
      subtitle: 'Information Systems at Universitas Brawijaya and machine learning at Bangkit Academy.'
    },
    projects: {
      heading: 'Projects',
      subtitle: 'Case studies in product analytics, machine learning, and web development.',
      openCaseStudy: 'Open case study',
      close: 'Close dialog',
      problem: 'Problem',
      approach: 'Approach',
      outcome: 'Outcome',
      viewGithub: 'View on GitHub',
      visitWebsite: 'Visit website',
      readPaper: 'Read paper'
    },
    skills: {
      heading: 'Skills',
      subtitle: 'Dashboards, data analysis, and regulatory research.'
    },
    contact: {
      copy: 'Copy',
      copied: 'Copied',
      whatsappHint: 'Chat directly',
      cvHint: 'Google Drive',
      heading: 'Let’s talk',
      subtitle:
        'I’m open to roles in data analytics, data science, and machine learning.'
    },
    footer: { rights: 'All rights reserved.' }
  },
  id: {
    htmlLang: 'id',
    title: TITLE,
    description:
      'Akbar Lucky Basuki membuat dashboard dan menganalisis data operasional. Lihat karyanya di bidang business intelligence, riset regulasi, dan machine learning.',
    skipLink: 'Langsung ke konten',
    nav: {
      hero: 'Beranda',
      experience: 'Pengalaman',
      education: 'Pendidikan',
      projects: 'Proyek',
      skills: 'Keahlian',
      contact: 'Kontak'
    },
    header: {
      brandAria: 'Akbar Lucky Basuki — beranda',
      navLabel: 'Navigasi utama',
      showNav: 'Tampilkan navigasi',
      toLight: 'Ganti ke tema terang',
      toDark: 'Ganti ke tema gelap',
      languageLabel: 'Bahasa'
    },
    hero: {
      intro: 'Halo, saya',
      paragraph:
        'Saya membuat dashboard untuk membantu tim operasional menemukan hambatan. Di Pesta Pora Abadi, dashboard saya memantau 8.000+ dokumen. Sebelumnya, saya membantu riset regulasi di OJK.',
      emailCta: 'Kirim email',
      moreContact: 'Opsi kontak lainnya',
      copyEmail: 'Salin email',
      emailCopied: 'Email tersalin',
      cvCta: 'Lihat CV',
      newTab: 'terbuka di tab baru',
      status: 'Terbuka untuk peran di bidang analitik data, sains data, dan machine learning',
      projectsCta: 'Lihat proyek',
      portraitAlt: 'Akbar Lucky Basuki'
    },
    experience: {
      heading: 'Pengalaman',
      subtitle: 'Perjalanan saya di bidang analitik, riset kepatuhan, dan mentoring akademik.',
      stamp: 'Dashboard operasional dan riset regulasi',
      more: 'Tampilkan {n} lagi',
      less: 'Tampilkan lebih sedikit'
    },
    education: {
      heading: 'Pendidikan',
      subtitle: 'Sistem Informasi di Universitas Brawijaya dan machine learning di Bangkit Academy.'
    },
    projects: {
      heading: 'Proyek',
      subtitle: 'Studi kasus analitik produk, machine learning, dan pengembangan web.',
      openCaseStudy: 'Buka studi kasus',
      close: 'Tutup dialog',
      problem: 'Masalah',
      approach: 'Pendekatan',
      outcome: 'Hasil',
      viewGithub: 'Lihat di GitHub',
      visitWebsite: 'Kunjungi situs',
      readPaper: 'Baca artikel'
    },
    skills: {
      heading: 'Keahlian',
      subtitle: 'Dashboard, analisis data, dan riset regulasi.'
    },
    contact: {
      copy: 'Salin',
      copied: 'Tersalin',
      whatsappHint: 'Chat langsung',
      cvHint: 'Google Drive',
      heading: 'Mari berdiskusi',
      subtitle:
        'Saya terbuka untuk peran di bidang analitik data, sains data, dan machine learning.'
    },
    footer: { rights: 'Hak cipta dilindungi.' }
  }
}
