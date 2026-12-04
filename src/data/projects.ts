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
      description: 'Formulated the business problem, processed 20,000+ Ajaib Kripto app reviews, and paired IndoBERT sentiment analysis with Root Cause Analysis to surface core product issues across 5 categories — then presented insights and visualizations to stakeholders.',
      tech: ['IndoBERT', 'Python NLP', 'RCA'],
      highlights: [
        { value: '20,000+', label: 'App reviews analysed' },
        { value: '5', label: 'Issue categories' }
      ],
      caseStudy: {
        problem: 'High-volume user feedback across Ajaib Kripto app reviews made it difficult to isolate which specific product pain points drove negative sentiment and required priority attention.',
        approach: 'Formulated the business problem, processed 20,000+ Ajaib Kripto app reviews, and paired IndoBERT sentiment classification with Root Cause Analysis (RCA) across 5 issue categories.',
        outcome: 'Surfaced core product issues across the 5 categories and presented actionable insights and visualizations to stakeholders to support product improvement.'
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
      description: 'Co-led a multidisciplinary team building a TensorFlow image classifier for cultural heritage preservation — defined scope, gathered user requirements, documented the end-to-end product life cycle, and delivered a model with 91% accuracy.',
      tech: ['CNN Model', 'TensorFlow'],
      highlights: [{ value: '91%', label: 'Model accuracy' }],
      caseStudy: {
        problem: 'Cultural heritage preservation for traditional wayang figures needed an accessible digital recognition workflow so users could identify wayang visually.',
        approach: 'Co-led a multidisciplinary team to define scope, gather user requirements, document the end-to-end product life cycle, and build a TensorFlow CNN image classifier.',
        outcome: 'Delivered complete end-to-end product life cycle documentation and a trained TensorFlow image recognition model achieving 91% accuracy.'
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
      description: 'Designed and built a bilingual brand and catalog website for Afa Cokelat, a Jember-based artisan chocolate maker — showcasing 6 product lines, Halal and PIRT credentials, direct WhatsApp inquiries for B2B private-label (maklon) partnerships, and fast loading on Cloudflare.',
      tech: ['Astro', 'Tailwind CSS', 'Cloudflare'],
      highlights: [
        { value: '6', label: 'Product lines' },
        { value: '2', label: 'Languages (ID & EN)' }
      ],
      caseStudy: {
        problem: 'Afa Cokelat needed a credible online storefront to showcase its Jember artisan chocolate catalog, Halal and PIRT certifications, and B2B private-label (maklon) services to both local and international buyers.',
        approach: 'Built a fast bilingual website (Indonesian and English) with Astro and Tailwind CSS — organizing 6 product lines, brand storytelling, search-friendly product details, lightweight imagery, and direct WhatsApp inquiry flows.',
        outcome: 'Launched afacokelat.com on Cloudflare as a fast, search-ready brand platform in Indonesian and English with clear inquiry paths for retail buyers and private-label partners.'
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
      description: 'Built a market forecasting project for the Jakarta Composite Index (IHSG / ^JKSE) that compares three modeling approaches — LSTM, Prophet, and XGBoost — using historical market indicators to predict price direction, daily returns, and volatility.',
      tech: ['LSTM', 'Prophet', 'XGBoost', 'Flask', 'Docker'],
      highlights: [
        { value: '3', label: 'Forecasting models' },
        { value: '^JKSE', label: 'Jakarta Composite Index' }
      ],
      caseStudy: {
        problem: 'Forecasting the Jakarta Composite Index (IHSG / ^JKSE) is difficult because market swings and sudden trend shifts mean no single forecasting method performs best in every condition.',
        approach: 'Combined historical Yahoo Finance market data with standard trading indicators, then tested and compared three forecasting approaches — LSTM, Prophet, and XGBoost — packaged into a reusable prediction service.',
        outcome: 'Delivered a repeatable workflow that evaluates model accuracy side by side and serves ready-to-use forecasts for market direction, daily returns, and volatility.'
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
      description: 'Built a personal Spotify analytics app that combines live listening stats with a 10-year archive of 128,466 streams — turning raw playback history into 9 interactive charts and 5 behavioral models that uncover listening habits, taste shifts, and artist connections.',
      tech: ['SvelteKit', 'Rust', 'Cloudflare', 'Spotify API'],
      highlights: [
        { value: '128,466', label: 'Streams analysed (10+ yrs)' },
        { value: '5', label: 'Behavioral ML models' }
      ],
      caseStudy: {
        problem: 'Spotify’s yearly recap only gives a brief annual snapshot, making it hard to see how music taste evolves over a decade or explore long-term listening patterns in depth.',
        approach: 'Created a private web dashboard with a SvelteKit frontend and a fast Rust backend on Cloudflare, pairing live Spotify activity with a searchable 10-year archive, 9 visual charts, and 5 behavioral models covering artist similarity, taste shifts, next-track patterns, skip habits, and song burnout.',
        outcome: 'Turned 128,466 real streams (5,933 hours from 2016 to 2026) into a fast, interactive personal analytics studio where users can explore their listening story anytime.'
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
      description: 'Merumuskan masalah bisnis, memproses 20.000+ ulasan aplikasi Ajaib Kripto, dan memadukan analisis sentimen IndoBERT dengan Root Cause Analysis untuk mengungkap masalah inti produk di 5 kategori — lalu mempresentasikan temuan dan visualisasi kepada pemangku kepentingan.',
      tech: ['IndoBERT', 'Python NLP', 'RCA'],
      highlights: [
        { value: '20.000+', label: 'Ulasan aplikasi dianalisis' },
        { value: '5', label: 'Kategori masalah' }
      ],
      caseStudy: {
        problem: 'Volume ulasan pengguna aplikasi Ajaib Kripto yang besar menyulitkan tim untuk mengisolasi titik masalah produk mana yang memicu sentimen negatif dan perlu diprioritaskan.',
        approach: 'Merumuskan masalah bisnis, memproses 20.000+ ulasan aplikasi Ajaib Kripto, dan memadukan klasifikasi sentimen IndoBERT dengan Root Cause Analysis (RCA) pada 5 kategori masalah.',
        outcome: 'Mengungkap masalah inti produk di 5 kategori serta mempresentasikan temuan dan visualisasi yang dapat ditindaklanjuti kepada pemangku kepentingan untuk perbaikan produk.'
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
      description: 'Memimpin bersama tim multidisiplin membangun pengklasifikasi gambar TensorFlow untuk pelestarian warisan budaya — menentukan ruang lingkup, mengumpulkan kebutuhan pengguna, mendokumentasikan siklus hidup produk end-to-end, dan menghasilkan model dengan akurasi 91%.',
      tech: ['CNN Model', 'TensorFlow'],
      highlights: [{ value: '91%', label: 'Akurasi model' }],
      caseStudy: {
        problem: 'Pelestarian warisan budaya tokoh wayang membutuhkan alur pengenalan visual digital yang mudah digunakan agar pengguna dapat mengidentifikasi wayang secara akurat.',
        approach: 'Memimpin bersama tim multidisiplin untuk menentukan ruang lingkup, mengumpulkan kebutuhan pengguna, mendokumentasikan siklus hidup produk end-to-end, dan membangun model CNN TensorFlow.',
        outcome: 'Menghasilkan dokumentasi siklus hidup produk end-to-end yang lengkap serta model pengenalan gambar TensorFlow dengan akurasi 91%.'
      },
      glyph: 'i-material-symbols:image-search',
      artClass: 'art-eva-orange',
      link: 'https://github.com/bhazheng/Semar_Machine_Learning',
      linkKind: 'github'
    },
    {
      id: 'afacokelat',
      category: 'Web Klien // Brand & Katalog',
      title: 'Afa Cokelat — Artisan Chocolate Brand Website',
      description: 'Merancang dan membangun situs web brand serta katalog dwibahasa untuk Afa Cokelat, produsen cokelat artisan asal Jember — menampilkan 6 lini produk, sertifikasi Halal dan PIRT, jalur konsultasi maklon B2B langsung via WhatsApp, dan akses cepat di Cloudflare.',
      tech: ['Astro', 'Tailwind CSS', 'Cloudflare'],
      highlights: [
        { value: '6', label: 'Lini produk' },
        { value: '2', label: 'Bahasa (ID & EN)' }
      ],
      caseStudy: {
        problem: 'Afa Cokelat membutuhkan etalase digital yang kredibel untuk menampilkan katalog cokelat artisan khas Jember, sertifikasi Halal dan PIRT, serta layanan maklon (private label) B2B bagi pembeli lokal maupun internasional.',
        approach: 'Membangun situs dwibahasa (Indonesia dan Inggris) yang cepat dengan Astro dan Tailwind CSS — menata 6 lini produk, cerita merek, informasi produk yang ramah pencarian, visual ringan, serta alur konsultasi langsung via WhatsApp.',
        outcome: 'Meluncurkan afacokelat.com di Cloudflare sebagai platform merek yang cepat dan mudah ditemukan di mesin pencari dalam bahasa Indonesia dan Inggris, dengan jalur konversi yang jelas untuk pemesanan ritel maupun kerja sama maklon.'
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
      description: 'Membangun proyek peramalan pasar untuk Indeks Harga Saham Gabungan (IHSG / ^JKSE) yang membandingkan tiga pendekatan pemodelan — LSTM, Prophet, dan XGBoost — dengan indikator pasar historis untuk memprediksi arah pergerakan, imbal hasil harian, dan volatilitas.',
      tech: ['LSTM', 'Prophet', 'XGBoost', 'Flask', 'Docker'],
      highlights: [
        { value: '3', label: 'Model peramalan' },
        { value: '^JKSE', label: 'Indeks Harga Saham Gabungan' }
      ],
      caseStudy: {
        problem: 'Memprediksi Indeks Harga Saham Gabungan (IHSG / ^JKSE) menantang karena gejolak pasar dan perubahan tren yang cepat membuat satu metode peramalan saja jarang unggul di setiap kondisi.',
        approach: 'Menggabungkan data historis pasar dari Yahoo Finance dengan indikator perdagangan umum, lalu menguji dan membandingkan tiga pendekatan peramalan — LSTM, Prophet, dan XGBoost — dalam layanan prediksi yang mudah dijalankan ulang.',
        outcome: 'Menghasilkan alur kerja yang konsisten untuk membandingkan kinerja model secara berdampingan sekaligus menyajikan prediksi arah pasar, imbal hasil harian, dan volatilitas yang siap digunakan.'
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
      description: 'Membangun aplikasi analitik Spotify personal yang memadukan statistik dengar langsung dengan arsip 10 tahun berisi 128.466 stream — mengubah riwayat pemutaran mentah menjadi 9 grafik interaktif dan 5 model perilaku untuk membaca kebiasaan dengar, perubahan selera, dan keterkaitan artis.',
      tech: ['SvelteKit', 'Rust', 'Cloudflare', 'Spotify API'],
      highlights: [
        { value: '128.466', label: 'Stream dianalisis (10+ thn)' },
        { value: '5', label: 'Model ML perilaku' }
      ],
      caseStudy: {
        problem: 'Rekap tahunan Spotify hanya memberi gambaran singkat setahun sekali, sehingga sulit melihat bagaimana selera musik berkembang selama satu dekade atau menelusuri pola dengar jangka panjang secara mendalam.',
        approach: 'Membangun dashboard web privat dengan frontend SvelteKit dan backend Rust yang cepat di Cloudflare, memadukan aktivitas Spotify langsung dengan arsip 10 tahun yang mudah ditelusuri, 9 grafik visual, serta 5 model perilaku yang mencakup kemiripan artis, perubahan selera, pola lagu berikutnya, kebiasaan skip, dan kejenuhan lagu.',
        outcome: 'Mengubah 128.466 stream nyata (5.933 jam sejak 2016 hingga 2026) menjadi studio analitik personal yang cepat dan interaktif agar pengguna dapat menelusuri cerita musiknya kapan saja.'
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
