import type { Locale } from '../i18n'

export interface ProjectCaseStudy {
  problem: string
  approach: string
  outcome: string
}

export type ProjectLinkKind = 'github' | 'website' | 'paper'

export interface ProjectSecondaryLink {
  href: string
  kind: ProjectLinkKind
}

export interface ProjectEntry {
  id: string
  category: string
  title: string
  description: string
  tech: string[]
  highlights: { value: string; label: string }[]
  caseStudy: ProjectCaseStudy
  glyph: string
  artClass: string
  link: string
  linkKind: ProjectLinkKind
  secondaryLink?: ProjectSecondaryLink
}

export const PROJECTS: Record<Locale, ProjectEntry[]> = {
  en: [
    {
      id: 'indobert',
      category: 'Thesis // NLP & Analytics',
      title: 'Sentiment Analysis for Product Improvement (IndoBERT)',
      description: 'I analyzed Ajaib Kripto app reviews to identify recurring complaints and recommend product improvements.',
      tech: ['IndoBERT', 'Python NLP', 'RCA'],
      highlights: [
        { value: '4', label: 'Complaint areas in the paper' }
      ],
      caseStudy: {
        problem: 'Which problems in Ajaib Kripto’s app reviews should the product team investigate?',
        approach: 'I used IndoBERT to identify negative reviews, grouped them with K-means, and used root cause analysis to examine recurring complaints.',
        outcome: 'The study recommended improving app performance and transaction features and simplifying verification.'
      },
      glyph: 'i-material-symbols:neurology',
      artClass: 'art-primary',
      link: 'https://github.com/bhazheng/thesis-project',
      linkKind: 'github',
      secondaryLink: {
        href: 'https://j-ptiik.ub.ac.id/index.php/j-ptiik/article/view/14709',
        kind: 'paper'
      }
    },
    {
      id: 'semar',
      category: 'Capstone // Computer Vision',
      title: 'Semar — Wayang Image Recognition',
      description: 'I co-led the team behind Semar, an app that identifies wayang characters from images, lets users look them up in an encyclopedia, and lists upcoming wayang events.',
      tech: ['CNN Model', 'TensorFlow'],
      highlights: [{ value: '91%', label: 'Model accuracy' }],
      caseStudy: {
        problem: 'How could someone identify a wayang character from an image, learn about that character, and find upcoming wayang events?',
        approach: 'I helped define the scope, gather user requirements, and document the project. The team used TensorFlow for image recognition and added a searchable encyclopedia and event listings.',
        outcome: 'Users can look up an identified character in the encyclopedia and browse upcoming wayang events in the same app.'
      },
      glyph: 'i-material-symbols:image-search',
      artClass: 'art-eva-orange',
      link: 'https://github.com/bhazheng/Semar_Machine_Learning',
      linkKind: 'github'
    },
    {
      id: 'afacokelat',
      category: 'Client Web // Brand & Catalog',
      title: 'Afa Cokelat — Artisan Chocolate Brand Website',
      description: 'I designed and built a bilingual catalog for a Jember chocolate maker, with WhatsApp inquiries for private-label orders.',
      tech: ['Astro', 'Tailwind CSS', 'Cloudflare'],
      highlights: [
        { value: '6', label: 'Product lines' },
        { value: '2', label: 'Languages (ID & EN)' }
      ],
      caseStudy: {
        problem: 'Afa Cokelat needed one site where retail buyers could browse its catalog and businesses could ask about private-label production.',
        approach: 'I organized six product lines, added certification information, and built Indonesian and English pages in Astro.',
        outcome: 'The site gives retail and private-label buyers direct ways to make inquiries.'
      },
      glyph: 'i-material-symbols:storefront',
      artClass: 'art-secondary',
      link: 'https://afacokelat.com/',
      linkKind: 'website'
    },
    {
      id: 'ihsg-prediction',
      category: 'Personal // Time Series ML',
      title: 'IHSG Stock Prediction — Time Series Forecasting',
      description: 'I compared three ways to forecast the Jakarta Composite Index using historical market data.',
      tech: ['LSTM', 'Prophet', 'XGBoost', 'Flask', 'Docker'],
      highlights: [
        { value: '3', label: 'Forecasting models' }
      ],
      caseStudy: {
        problem: 'How do different models compare when forecasting the same index?',
        approach: 'I combined historical Yahoo Finance data with trading indicators and tested LSTM, Prophet, and XGBoost.',
        outcome: 'The project compares model accuracy and serves forecasts for market direction, daily returns, and volatility.'
      },
      glyph: 'i-material-symbols:candlestick-chart',
      artClass: 'art-tertiary',
      link: 'https://github.com/bhazheng/IHSG-stock-prediction',
      linkKind: 'github'
    },
    {
      id: 'soundwave',
      category: 'Personal // Music Analytics',
      title: 'Soundwave — Spotify Studio & Lifetime Audio Vault',
      description: 'I built a Spotify dashboard that pairs current listening activity with a searchable archive of my listening history.',
      tech: ['SvelteKit', 'Rust', 'Cloudflare', 'Spotify API'],
      highlights: [
        { value: '128,466', label: 'Streams analyzed' },
        { value: '5', label: 'Behavioral ML models' }
      ],
      caseStudy: {
        problem: 'I wanted to see how my listening habits changed over time between Spotify’s annual recaps.',
        approach: 'I built the dashboard with SvelteKit and Rust, combining current Spotify activity with a searchable playback archive.',
        outcome: 'Nine interactive charts let me explore how my listening habits changed, and five models help surface patterns such as artist similarity and skips.'
      },
      glyph: 'i-material-symbols:graphic-eq',
      artClass: 'art-primary',
      link: 'https://spotify-dashboard-svelte.bhazheng.workers.dev/',
      linkKind: 'website',
      secondaryLink: {
        href: 'https://github.com/bhazheng/spotify-dashboard',
        kind: 'github'
      }
    }
  ],
  id: [
    {
      id: 'indobert',
      category: 'Skripsi // NLP & Analitik',
      title: 'Sentiment Analysis for Product Improvement (IndoBERT)',
      description: 'Saya menganalisis ulasan aplikasi Ajaib Kripto untuk menemukan keluhan yang sering muncul dan menyusun rekomendasi perbaikan.',
      tech: ['IndoBERT', 'Python NLP', 'RCA'],
      highlights: [
        { value: '4', label: 'Kelompok keluhan dalam artikel' }
      ],
      caseStudy: {
        problem: 'Masalah apa dalam ulasan aplikasi Ajaib Kripto yang perlu ditelusuri oleh tim produk?',
        approach: 'Saya memakai IndoBERT untuk mengenali ulasan negatif, mengelompokkannya dengan K-means, lalu menelusuri akar masalah keluhan yang berulang.',
        outcome: 'Studi ini merekomendasikan perbaikan kinerja aplikasi dan fitur transaksi serta penyederhanaan proses verifikasi.'
      },
      glyph: 'i-material-symbols:neurology',
      artClass: 'art-primary',
      link: 'https://github.com/bhazheng/thesis-project',
      linkKind: 'github',
      secondaryLink: {
        href: 'https://j-ptiik.ub.ac.id/index.php/j-ptiik/article/view/14709',
        kind: 'paper'
      }
    },
    {
      id: 'semar',
      category: 'Capstone // Computer Vision',
      title: 'Semar — Wayang Image Recognition',
      description: 'Saya turut memimpin tim pengembang Semar, aplikasi yang mengenali tokoh wayang dari gambar, menyediakan ensiklopedia tokoh, dan menampilkan agenda pertunjukan wayang.',
      tech: ['CNN Model', 'TensorFlow'],
      highlights: [{ value: '91%', label: 'Akurasi model' }],
      caseStudy: {
        problem: 'Bagaimana pengguna dapat mengenali tokoh wayang dari gambar, mempelajari tokoh tersebut, dan mencari agenda pertunjukan wayang?',
        approach: 'Saya ikut menentukan ruang lingkup, menggali kebutuhan pengguna, dan menyusun dokumentasi. Tim menggunakan TensorFlow untuk mengenali tokoh dari gambar serta menambahkan fitur pencarian ensiklopedia dan daftar acara.',
        outcome: 'Pengguna dapat mencari tokoh yang terdeteksi di ensiklopedia dan melihat agenda pertunjukan wayang dalam aplikasi yang sama.'
      },
      glyph: 'i-material-symbols:image-search',
      artClass: 'art-eva-orange',
      link: 'https://github.com/bhazheng/Semar_Machine_Learning',
      linkKind: 'github'
    },
    {
      id: 'afacokelat',
      category: 'Situs Klien // Merek & Katalog',
      title: 'Afa Cokelat — Artisan Chocolate Brand Website',
      description: 'Saya membuat katalog dwibahasa untuk produsen cokelat asal Jember, dengan akses WhatsApp untuk konsultasi maklon.',
      tech: ['Astro', 'Tailwind CSS', 'Cloudflare'],
      highlights: [
        { value: '6', label: 'Lini produk' },
        { value: '2', label: 'Bahasa (ID & EN)' }
      ],
      caseStudy: {
        problem: 'Afa Cokelat memerlukan situs untuk menampilkan katalog bagi pembeli ritel dan menerima pertanyaan tentang layanan maklon.',
        approach: 'Saya menata enam lini produk, menambahkan informasi sertifikasi, dan membuat halaman berbahasa Indonesia dan Inggris dengan Astro.',
        outcome: 'Pembeli ritel dan calon mitra maklon bisa langsung menghubungi Afa Cokelat dari situs.'
      },
      glyph: 'i-material-symbols:storefront',
      artClass: 'art-secondary',
      link: 'https://afacokelat.com/',
      linkKind: 'website'
    },
    {
      id: 'ihsg-prediction',
      category: 'Personal // Time Series ML',
      title: 'IHSG Stock Prediction — Time Series Forecasting',
      description: 'Saya membandingkan tiga model untuk memperkirakan pergerakan IHSG dari data historis pasar.',
      tech: ['LSTM', 'Prophet', 'XGBoost', 'Flask', 'Docker'],
      highlights: [
        { value: '3', label: 'Model peramalan' }
      ],
      caseStudy: {
        problem: 'Bagaimana kinerja berbagai model saat digunakan untuk memperkirakan pergerakan indeks yang sama?',
        approach: 'Saya menggabungkan data historis Yahoo Finance dengan indikator perdagangan, lalu menguji LSTM, Prophet, dan XGBoost.',
        outcome: 'Proyek ini membandingkan akurasi model dan menyajikan perkiraan arah pasar, imbal hasil harian, dan volatilitas.'
      },
      glyph: 'i-material-symbols:candlestick-chart',
      artClass: 'art-tertiary',
      link: 'https://github.com/bhazheng/IHSG-stock-prediction',
      linkKind: 'github'
    },
    {
      id: 'soundwave',
      category: 'Personal // Analitik Musik',
      title: 'Soundwave — Spotify Studio & Lifetime Audio Vault',
      description: 'Saya membuat dashboard Spotify yang menggabungkan aktivitas mendengarkan terbaru dengan arsip riwayat pemutaran yang bisa ditelusuri.',
      tech: ['SvelteKit', 'Rust', 'Cloudflare', 'Spotify API'],
      highlights: [
        { value: '128.466', label: 'Pemutaran dianalisis' },
        { value: '5', label: 'Model ML perilaku' }
      ],
      caseStudy: {
        problem: 'Saya ingin melihat perubahan kebiasaan mendengarkan musik di antara rekap tahunan Spotify.',
        approach: 'Saya membangun dashboard dengan SvelteKit dan Rust, lalu menggabungkan aktivitas Spotify terbaru dengan arsip riwayat pemutaran.',
        outcome: 'Sembilan grafik interaktif membantu saya menelusuri perubahan kebiasaan mendengarkan, sementara lima model menunjukkan pola seperti kemiripan artis dan kebiasaan melewati lagu.'
      },
      glyph: 'i-material-symbols:graphic-eq',
      artClass: 'art-primary',
      link: 'https://spotify-dashboard-svelte.bhazheng.workers.dev/',
      linkKind: 'website',
      secondaryLink: {
        href: 'https://github.com/bhazheng/spotify-dashboard',
        kind: 'github'
      }
    }
  ]
}
