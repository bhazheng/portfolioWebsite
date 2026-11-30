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
      description: 'Designed and built a bilingual brand and product showcase website for Afa Cokelat, a Jember-based artisan chocolate maker — featuring 6 product lines, B2B private-label (maklon) inquiries via WhatsApp, structured SEO, and fast static delivery on Cloudflare.',
      tech: ['Astro', 'Tailwind CSS', 'Cloudflare'],
      highlights: [
        { value: '6', label: 'Product lines' },
        { value: '2', label: 'Languages (ID & EN)' }
      ],
      caseStudy: {
        problem: 'Afa Cokelat needed a credible digital storefront to showcase its Jember artisan chocolate catalog, Halal and PIRT certifications, and B2B private-label (maklon) services to local and international buyers.',
        approach: 'Built a static bilingual (Indonesian and English) site with Astro and Tailwind CSS, structuring 6 product lines, brand storytelling, FoodEstablishment JSON-LD metadata, optimized WebP assets, and direct WhatsApp consultation flows.',
        outcome: 'Launched afacokelat.com on Cloudflare as a fast, SEO-ready brand platform across 4 bilingual routes with clear conversion paths for retail orders and private-label partnerships.'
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
      description: 'Built an end-to-end financial forecasting pipeline for the Jakarta Composite Index (IHSG / ^JKSE) comparing LSTM, Prophet, and XGBoost with engineered technical indicators (RSI, MACD, Bollinger Bands), TimeSeriesSplit tuning, and a containerized Flask prediction API.',
      tech: ['LSTM', 'Prophet', 'XGBoost', 'Flask', 'Docker'],
      highlights: [
        { value: '3', label: 'Forecasting models' },
        { value: '^JKSE', label: 'Jakarta Composite Index' }
      ],
      caseStudy: {
        problem: 'Forecasting the Jakarta Composite Index (IHSG / ^JKSE) is challenging due to high market volatility, regime shifts, and non-linear dynamics where no single model family dominates across horizons.',
        approach: 'Engineered technical indicators (RSI, MACD, Bollinger Bands) from Yahoo Finance historical data and benchmarked three paradigms — 2-layer LSTM (60-day lookback), Facebook Prophet, and TimeSeriesSplit-tuned XGBoost — behind a containerized Flask API.',
        outcome: 'Delivered a reproducible training, evaluation, and Dockerized prediction pipeline serving direction, daily return, and volatility forecasts via a unified /predict endpoint.'
      },
      glyph: 'i-material-symbols:candlestick-chart',
      artClass: 'art-tertiary',
      link: 'https://github.com/bhazheng/IHSG-stock-prediction',
      linkKind: 'github'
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
      description: 'Merancang dan membangun situs web brand serta katalog produk dwibahasa untuk Afa Cokelat, produsen cokelat artisan asal Jember — menampilkan 6 lini produk, jalur konsultasi maklon B2B via WhatsApp, SEO terstruktur, dan pengiriman statis cepat di Cloudflare.',
      tech: ['Astro', 'Tailwind CSS', 'Cloudflare'],
      highlights: [
        { value: '6', label: 'Lini produk' },
        { value: '2', label: 'Bahasa (ID & EN)' }
      ],
      caseStudy: {
        problem: 'Afa Cokelat membutuhkan etalase digital yang kredibel untuk menampilkan katalog cokelat artisan khas Jember, sertifikasi Halal dan PIRT, serta layanan maklon (private label) B2B bagi pembeli lokal maupun internasional.',
        approach: 'Membangun situs statis dwibahasa (Indonesia dan Inggris) dengan Astro dan Tailwind CSS yang menata 6 lini produk, cerita merek, metadata JSON-LD FoodEstablishment, aset WebP teroptimasi, serta alur konsultasi langsung via WhatsApp.',
        outcome: 'Meluncurkan afacokelat.com di Cloudflare sebagai platform merek yang cepat dan ramah SEO dengan 4 rute dwibahasa serta jalur konversi yang jelas untuk pemesanan ritel maupun kerja sama maklon.'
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
      description: 'Membangun pipeline peramalan finansial end-to-end untuk Indeks Harga Saham Gabungan (IHSG / ^JKSE) yang membandingkan LSTM, Prophet, dan XGBoost dengan indikator teknikal (RSI, MACD, Bollinger Bands), tuning TimeSeriesSplit, dan Flask API dalam kontainer Docker.',
      tech: ['LSTM', 'Prophet', 'XGBoost', 'Flask', 'Docker'],
      highlights: [
        { value: '3', label: 'Model peramalan' },
        { value: '^JKSE', label: 'Indeks Harga Saham Gabungan' }
      ],
      caseStudy: {
        problem: 'Memprediksi Indeks Harga Saham Gabungan (IHSG / ^JKSE) penuh tantangan akibat volatilitas pasar yang tinggi, perubahan rezim, dan dinamika non-linear sehingga satu keluarga model saja tidak selalu unggul.',
        approach: 'Merekayasa indikator teknikal (RSI, MACD, Bollinger Bands) dari data historis Yahoo Finance lalu membandingkan tiga paradigma — LSTM 2 lapis (lookback 60 hari), Facebook Prophet, dan XGBoost bertuning TimeSeriesSplit — di balik Flask API berbasis Docker.',
        outcome: 'Menghasilkan pipeline pelatihan, evaluasi, dan layanan prediksi terkontainerisasi yang siap dijalankan ulang untuk menyajikan prediksi arah, imbal hasil harian, dan volatilitas melalui endpoint /predict terpadu.'
      },
      glyph: 'i-material-symbols:candlestick-chart',
      artClass: 'art-tertiary',
      link: 'https://github.com/bhazheng/IHSG-stock-prediction',
      linkKind: 'github'
    }
  ]
}
