'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { FiArrowRight, FiBook, FiUsers, FiAward, FiCalendar } from 'react-icons/fi'

export default function Home() {
  const [activeSlide, setActiveSlide] = useState(0)

  const slides = [
    {
      title: 'Selamat Datang di SMA Negeri 1',
      subtitle: 'Sekolah Berkualitas yang Menghasilkan Generasi Berkarakter',
      image: 'https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?w=1200&h=600&fit=crop',
      cta: 'Pelajari Lebih Lanjut',
    },
    {
      title: 'Pendidikan Berkualitas',
      subtitle: 'Kurikulum Modern dengan Fasilitas Lengkap',
      image: 'https://images.unsplash.com/photo-1523580494863-6f3031224c94?w=1200&h=600&fit=crop',
      cta: 'Jelajahi Program',
    },
    {
      title: 'Bergabunglah dengan Kami',
      subtitle: 'Daftarkan diri Anda sekarang melalui PPDB',
      image: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=1200&h=600&fit=crop',
      cta: 'Daftar PPDB',
    },
  ]

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % slides.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [])

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  }

  const quickLinks = [
    { icon: FiBook, title: 'Akademik', href: '/akademik', color: 'bg-blue-100' },
    { icon: FiUsers, title: 'Kesiswaan', href: '/kesiswaan', color: 'bg-green-100' },
    { icon: FiAward, title: 'Prestasi', href: '/profil', color: 'bg-yellow-100' },
    { icon: FiCalendar, title: 'Kalender', href: '/akademik', color: 'bg-purple-100' },
  ]

  const news = [
    {
      id: 1,
      title: 'Siswa SMA Negeri 1 Raih Juara Olimpiade Matematika',
      excerpt: 'Tiga siswa kami berhasil meraih medali emas dalam kompetisi Olimpiade Matematika regional.',
      image: 'https://images.unsplash.com/photo-1577720643272-265f434b6a1b?w=400&h=250&fit=crop',
      date: '2024-06-15',
      category: 'Prestasi',
    },
    {
      id: 2,
      title: 'Pembukaan Tahun Ajaran 2024/2025',
      excerpt: 'Selamat bergabung dengan ribuan siswa baru di SMA Negeri 1 tahun ini.',
      image: 'https://images.unsplash.com/photo-1523580494863-6f3031224c94?w=400&h=250&fit=crop',
      date: '2024-06-10',
      category: 'Akademik',
    },
    {
      id: 3,
      title: 'Program Kemitraan dengan Universitas Terkemuka',
      excerpt: 'SMA Negeri 1 membuka program akselerasi khusus untuk siswa berprestasi.',
      image: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=400&h=250&fit=crop',
      date: '2024-06-05',
      category: 'Kemitraan',
    },
  ]

  return (
    <main className="pt-20 overflow-hidden">
      {/* Hero Section with Carousel */}
      <section className="relative h-screen md:h-[600px] bg-primary overflow-hidden">
        <motion.div className="absolute inset-0">
          {slides.map((slide, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0 }}
              animate={{ opacity: activeSlide === index ? 1 : 0 }}
              transition={{ duration: 0.8 }}
              className="absolute inset-0"
            >
              <Image
                src={slide.image}
                alt={slide.title}
                fill
                className="object-cover"
                priority={index === 0}
              />
              <div className="absolute inset-0 bg-black/40" />
            </motion.div>
          ))}
        </motion.div>

        <div className="relative container-custom h-full flex items-center justify-center text-center z-10">
          <motion.div
            key={activeSlide}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl text-white"
          >
            <h1 className="text-4xl md:text-6xl font-bold mb-4">
              {slides[activeSlide].title}
            </h1>
            <p className="text-lg md:text-2xl mb-8 text-gray-200">
              {slides[activeSlide].subtitle}
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn btn-primary"
            >
              {slides[activeSlide].cta}
              <FiArrowRight className="inline ml-2" />
            </motion.button>
          </motion.div>
        </div>

        {/* Carousel Controls */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20 flex gap-2">
          {slides.map((_, index) => (
            <motion.button
              key={index}
              onClick={() => setActiveSlide(index)}
              className={`h-3 rounded-full transition-all ${
                activeSlide === index ? 'bg-white w-8' : 'bg-white/50 w-3'
              }`}
              whileHover={{ scale: 1.2 }}
            />
          ))}
        </div>
      </section>

      {/* Quick Links */}
      <section className="section-padding bg-white -mt-12 relative z-20">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6"
          >
            {quickLinks.map((link, index) => (
              <motion.a
                key={index}
                href={link.href}
                whileHover={{ scale: 1.05, translateY: -10 }}
                className={`${link.color} rounded-xl p-6 text-center transition-all shadow-md hover:shadow-lg`}
              >
                <link.icon className="w-8 h-8 mx-auto mb-3 text-primary" />
                <p className="font-semibold text-text-dark">{link.title}</p>
              </motion.a>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Principal Greeting */}
      <section className="section-padding bg-gradient-to-r from-primary to-primary-dark text-white">
        <div className="container-custom">
          <motion.div
            initial="hidden"
            whileInView="visible"
            variants={containerVariants}
            className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center"
          >
            <motion.div variants={itemVariants}>
              <Image
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=500&fit=crop"
                alt="Kepala Sekolah"
                width={400}
                height={500}
                className="rounded-xl shadow-lg"
              />
            </motion.div>

            <motion.div variants={itemVariants}>
              <h2 className="text-4xl font-bold mb-4">Sambutan Kepala Sekolah</h2>
              <p className="text-lg text-gray-200 mb-6 leading-relaxed">
                Assalamualaikum wr.wb., Selamat datang di website resmi SMA Negeri 1. 
                Kami memahami bahwa pendidikan berkualitas adalah hak setiap siswa, dan misi kami 
                adalah menciptakan lingkungan belajar yang kondusif, inovatif, dan inklusif.
              </p>
              <p className="text-lg text-gray-200 mb-8 leading-relaxed">
                Dengan fasilitas modern, guru-guru berpengalaman, dan program akademik yang komprehensif, 
                kami berkomitmen untuk menghasilkan lulusan yang bukan hanya cerdas secara akademik, 
                tetapi juga memiliki karakter kuat dan keterampilan abad 21.
              </p>
              <p className="font-semibold">
                Drs. Budi Santoso, M.Pd.<br/>
                <span className="text-sm text-gray-300">Kepala Sekolah SMA Negeri 1</span>
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* News Section */}
      <section className="section-padding bg-bg-light">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold mb-4 text-text-dark">Berita Terbaru</h2>
            <p className="text-gray-600">Informasi dan update terkini dari SMA Negeri 1</p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {news.map((article) => (
              <motion.div
                key={article.id}
                variants={itemVariants}
                whileHover={{ translateY: -10 }}
                className="card bg-white overflow-hidden"
              >
                <div className="relative h-48 overflow-hidden">
                  <Image
                    src={article.image}
                    alt={article.title}
                    fill
                    className="object-cover hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute top-4 right-4 bg-secondary text-white px-3 py-1 rounded-full text-sm font-semibold">
                    {article.category}
                  </div>
                </div>

                <div className="p-6">
                  <p className="text-sm text-gray-500 mb-3">{article.date}</p>
                  <h3 className="text-xl font-bold mb-3 text-text-dark line-clamp-2">
                    {article.title}
                  </h3>
                  <p className="text-gray-600 mb-4 line-clamp-2">{article.excerpt}</p>
                  <Link
                    href="#"
                    className="inline-flex items-center text-primary font-semibold hover:text-primary-dark transition-colors"
                  >
                    Baca Selengkapnya <FiArrowRight className="ml-2" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-center mt-12"
          >
            <Link href="/berita" className="btn btn-outline">
              Lihat Semua Berita
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Statistics */}
      <section className="section-padding bg-primary text-white">
        <div className="container-custom">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            className="grid grid-cols-2 md:grid-cols-4 gap-8"
          >
            {[
              { label: 'Siswa Aktif', value: '2,500+' },
              { label: 'Guru Profesional', value: '150+' },
              { label: 'Tahun Berdiri', value: '1995' },
              { label: 'Prestasi Nasional', value: '45+' },
            ].map((stat, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="text-center"
              >
                <motion.p
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  className="text-4xl md:text-5xl font-bold mb-2"
                >
                  {stat.value}
                </motion.p>
                <p className="text-gray-300">{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-gradient-to-r from-secondary to-yellow-500 text-white">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          className="container-custom text-center"
        >
          <h2 className="text-4xl font-bold mb-4">Siap Bergabung dengan Kami?</h2>
          <p className="text-lg mb-8 max-w-2xl mx-auto">
            Daftarkan diri Anda sekarang melalui sistem PPDB online kami yang mudah dan aman.
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="btn bg-white text-secondary hover:bg-gray-100"
          >
            Daftar PPDB Sekarang
            <FiArrowRight className="inline ml-2" />
          </motion.button>
        </motion.div>
      </section>
    </main>
  )
}
