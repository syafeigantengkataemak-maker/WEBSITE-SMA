'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { useState } from 'react'
import { FiCheck, FiArrowRight, FiAlertCircle } from 'react-icons/fi'

export default function PPDBPage() {
  const [activeTab, setActiveTab] = useState('info')
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    school: '',
    jalur: '',
  })
  const [isSubmitting, setIsSubmitting] = useState(false)

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  }

  const jalurPendaftaran = [
    {
      title: 'Jalur Prestasi',
      desc: 'Untuk siswa dengan prestasi akademik atau non-akademik',
      icon: '🏆',
    },
    {
      title: 'Jalur Reguler',
      desc: 'Tes tulis dan wawancara untuk semua calon siswa',
      icon: '📝',
    },
    {
      title: 'Jalur Afirmasi',
      desc: 'Khusus untuk siswa kurang mampu dan wilayah terpencil',
      icon: '🤝',
    },
    {
      title: 'Jalur Khusus',
      desc: 'Untuk siswa atlet, seni, atau program akselerasi',
      icon: '⭐',
    },
  ]

  const timeline = [
    { date: 'Mei 2024', event: 'Pendaftaran Dibuka' },
    { date: 'Juni 2024', event: 'Pelaksanaan Tes' },
    { date: 'Juni 2024', event: 'Pengumuman Hasil' },
    { date: 'Juli 2024', event: 'Daftar Ulang' },
  ]

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setTimeout(() => {
      alert('Data pendaftaran Anda telah dikirim. Kami akan menghubungi Anda segera.')
      setFormData({ name: '', email: '', phone: '', school: '', jalur: '' })
      setIsSubmitting(false)
    }, 1500)
  }

  return (
    <main className="pt-20">
      {/* Hero */}
      <section className="h-96 bg-gradient-to-r from-primary to-primary-dark relative">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=1200&h=400&fit=crop"
            alt="PPDB"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-black/50" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative container-custom h-full flex items-center"
        >
          <div className="text-white">
            <h1 className="text-5xl font-bold mb-4">PPDB 2024/2025</h1>
            <p className="text-xl text-gray-200">Penerimaan Peserta Didik Baru</p>
          </div>
        </motion.div>
      </section>

      {/* Tabs Navigation */}
      <section className="sticky top-20 z-30 bg-white shadow-md">
        <div className="container-custom flex gap-8 border-b">
          {['info', 'jalur', 'timeline', 'form'].map((tab) => (
            <motion.button
              key={tab}
              onClick={() => setActiveTab(tab)}
              whileHover={{ scale: 1.05 }}
              className={`px-6 py-4 font-semibold capitalize transition-colors ${
                activeTab === tab
                  ? 'text-primary border-b-2 border-primary'
                  : 'text-gray-600 hover:text-primary'
              }`}
            >
              {tab === 'info' && 'Informasi'}
              {tab === 'jalur' && 'Jalur Pendaftaran'}
              {tab === 'timeline' && 'Timeline'}
              {tab === 'form' && 'Formulir'}
            </motion.button>
          ))}
        </div>
      </section>

      {/* Content Sections */}
      <div className="min-h-screen">
        {/* Info Tab */}
        {activeTab === 'info' && (
          <motion.section
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="section-padding"
          >
            <div className="container-custom">
              <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="grid grid-cols-1 md:grid-cols-2 gap-12"
              >
                <motion.div variants={itemVariants}>
                  <h2 className="text-4xl font-bold mb-6 text-text-dark">Informasi Umum PPDB</h2>

                  <div className="space-y-4">
                    {[
                      { label: 'Kuota Penerimaan', value: '300 siswa' },
                      { label: 'Biaya Pendaftaran', value: 'Gratis' },
                      { label: 'Tanggal Dibuka', value: '1 Mei 2024' },
                      { label: 'Tanggal Ditutup', value: '30 Juni 2024' },
                      { label: 'Pengumuman Hasil', value: '15 Juli 2024' },
                      { label: 'Daftar Ulang', value: '20-25 Juli 2024' },
                    ].map((item, index) => (
                      <motion.div
                        key={index}
                        variants={itemVariants}
                        className="flex items-start gap-4 pb-4 border-b border-gray-200"
                      >
                        <div className="w-3 h-3 bg-secondary rounded-full mt-2 flex-shrink-0" />
                        <div>
                          <p className="font-semibold text-text-dark">{item.label}</p>
                          <p className="text-gray-600">{item.value}</p>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>

                <motion.div variants={itemVariants}>
                  <Image
                    src="https://images.unsplash.com/photo-1523580494863-6f3031224c94?w=500&h=400&fit=crop"
                    alt="PPDB"
                    width={500}
                    height={400}
                    className="rounded-xl shadow-lg w-full"
                  />
                </motion.div>
              </motion.div>

              {/* Syarat & Ketentuan */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="mt-16 bg-bg-light rounded-xl p-8"
              >
                <h3 className="text-2xl font-bold mb-6 text-text-dark flex items-center gap-3">
                  <FiAlertCircle className="text-secondary" />
                  Syarat & Ketentuan
                </h3>
                <ul className="space-y-3 text-gray-700">
                  <li className="flex items-start gap-3">
                    <FiCheck className="text-green-600 mt-1 flex-shrink-0" />
                    <span>Lulus dari SMP/sederajat atau sedang menyelesaikan tahun terakhir</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <FiCheck className="text-green-600 mt-1 flex-shrink-0" />
                    <span>Usia maksimal 21 tahun saat pendaftaran</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <FiCheck className="text-green-600 mt-1 flex-shrink-0" />
                    <span>Memiliki Kartu Keluarga dan KTP/akte kelahiran</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <FiCheck className="text-green-600 mt-1 flex-shrink-0" />
                    <span>Kesehatan fisik dan mental yang baik</span>
                  </li>
                </ul>
              </motion.div>
            </div>
          </motion.section>
        )}

        {/* Jalur Tab */}
        {activeTab === 'jalur' && (
          <motion.section
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="section-padding"
          >
            <div className="container-custom">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center mb-12"
              >
                <h2 className="text-4xl font-bold text-text-dark">Jalur Pendaftaran</h2>
              </motion.div>

              <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
              >
                {jalurPendaftaran.map((jalur, index) => (
                  <motion.div
                    key={index}
                    variants={itemVariants}
                    whileHover={{ scale: 1.05, translateY: -10 }}
                    className="card bg-white p-6 text-center cursor-pointer"
                  >
                    <div className="text-5xl mb-4">{jalur.icon}</div>
                    <h3 className="text-lg font-bold mb-3 text-text-dark">{jalur.title}</h3>
                    <p className="text-gray-600 text-sm">{jalur.desc}</p>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </motion.section>
        )}

        {/* Timeline Tab */}
        {activeTab === 'timeline' && (
          <motion.section
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="section-padding"
          >
            <div className="container-custom">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="max-w-2xl mx-auto"
              >
                <h2 className="text-4xl font-bold text-text-dark text-center mb-12">Timeline PPDB</h2>

                <div className="space-y-6">
                  {timeline.map((item, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -30 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="flex gap-6 items-start"
                    >
                      <div className="flex flex-col items-center">
                        <motion.div
                          whileHover={{ scale: 1.2 }}
                          className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-white font-bold text-lg"
                        >
                          {index + 1}
                        </motion.div>
                        {index < timeline.length - 1 && (
                          <div className="w-1 h-16 bg-gradient-to-b from-primary to-transparent mt-2" />
                        )}
                      </div>

                      <div className="pt-2 pb-4">
                        <p className="font-semibold text-primary text-lg">{item.date}</p>
                        <p className="text-gray-700">{item.event}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </div>
          </motion.section>
        )}

        {/* Form Tab */}
        {activeTab === 'form' && (
          <motion.section
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="section-padding"
          >
            <div className="container-custom max-w-2xl">
              <h2 className="text-4xl font-bold text-text-dark text-center mb-8">Formulir Pendaftaran</h2>

              <motion.form
                onSubmit={handleSubmit}
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="bg-white rounded-xl shadow-lg p-8 space-y-6"
              >
                {/* Name Field */}
                <motion.div variants={itemVariants}>
                  <label className="block text-sm font-semibold text-text-dark mb-2">
                    Nama Lengkap *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-primary transition-colors"
                    placeholder="Masukkan nama lengkap Anda"
                  />
                </motion.div>

                {/* Email Field */}
                <motion.div variants={itemVariants}>
                  <label className="block text-sm font-semibold text-text-dark mb-2">
                    Email *
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-primary transition-colors"
                    placeholder="email@example.com"
                  />
                </motion.div>

                {/* Phone Field */}
                <motion.div variants={itemVariants}>
                  <label className="block text-sm font-semibold text-text-dark mb-2">
                    Nomor Telepon *
                  </label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-primary transition-colors"
                    placeholder="08xxxxxxxxx"
                  />
                </motion.div>

                {/* School Field */}
                <motion.div variants={itemVariants}>
                  <label className="block text-sm font-semibold text-text-dark mb-2">
                    Asal Sekolah *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.school}
                    onChange={(e) => setFormData({ ...formData, school: e.target.value })}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-primary transition-colors"
                    placeholder="Nama sekolah asal Anda"
                  />
                </motion.div>

                {/* Jalur Selection */}
                <motion.div variants={itemVariants}>
                  <label className="block text-sm font-semibold text-text-dark mb-2">
                    Pilih Jalur Pendaftaran *
                  </label>
                  <select
                    required
                    value={formData.jalur}
                    onChange={(e) => setFormData({ ...formData, jalur: e.target.value })}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-primary transition-colors"
                  >
                    <option value="">-- Pilih Jalur --</option>
                    <option value="prestasi">Jalur Prestasi</option>
                    <option value="reguler">Jalur Reguler</option>
                    <option value="afirmasi">Jalur Afirmasi</option>
                    <option value="khusus">Jalur Khusus</option>
                  </select>
                </motion.div>

                {/* Submit Button */}
                <motion.button
                  variants={itemVariants}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full btn btn-primary flex items-center justify-center gap-2"
                >
                  {isSubmitting ? (
                    <>
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity }}
                        className="w-5 h-5 border-2 border-white border-t-transparent rounded-full"
                      />
                      Sedang mengirim...
                    </>
                  ) : (
                    <>
                      Kirim Pendaftaran
                      <FiArrowRight />
                    </>
                  )}
                </motion.button>

                <p className="text-xs text-gray-500 text-center">
                  Data Anda akan kami proses dan hubungi dalam 2x24 jam
                </p>
              </motion.form>
            </div>
          </motion.section>
        )}
      </div>
    </main>
  )
}
