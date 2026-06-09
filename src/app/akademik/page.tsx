'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { FiCalendar, FiUsers, FiBook, FiFileText } from 'react-icons/fi'

export default function AcademicPage() {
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

  const curriculum = [
    {
      name: 'Jurusan IPA',
      subjects: ['Matematika', 'Fisika', 'Kimia', 'Biologi', 'Informatika'],
      icon: '🔬',
    },
    {
      name: 'Jurusan IPS',
      subjects: ['Matematika', 'Sejarah', 'Geografi', 'Ekonomi', 'Sosiologi'],
      icon: '📚',
    },
    {
      name: 'Jurusan Bahasa',
      subjects: ['Bahasa Indonesia', 'Bahasa Inggris', 'Bahasa Asing', 'Sastra', 'Budaya'],
      icon: '🗣️',
    },
  ]

  const teachers = [
    { name: 'Budi Santoso, S.Pd., M.Pd.', subject: 'Matematika', phone: '08123456789' },
    { name: 'Siti Nurhaliza, S.Si.', subject: 'Fisika', phone: '08234567890' },
    { name: 'Ahmad Wijaya, S.Pd.', subject: 'Bahasa Inggris', phone: '08345678901' },
    { name: 'Eka Putri, S.Hum.', subject: 'Bahasa Indonesia', phone: '08456789012' },
  ]

  return (
    <main className="pt-20">
      {/* Hero */}
      <section className="h-96 bg-gradient-to-r from-primary to-primary-dark relative">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1577720643272-265f434b6a1b?w=1200&h=400&fit=crop"
            alt="Academic"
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
            <h1 className="text-5xl font-bold mb-4">Akademik</h1>
            <p className="text-xl text-gray-200">Kurikulum, Kalender Akademik, dan Data Guru</p>
          </div>
        </motion.div>
      </section>

      {/* Kurikulum */}
      <section className="section-padding">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold mb-4 text-text-dark">Kurikulum</h2>
            <p className="text-gray-600">Program akademik yang disesuaikan dengan potensi siswa</p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {curriculum.map((curr, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ scale: 1.05 }}
                className="card bg-white p-8"
              >
                <div className="text-5xl mb-4">{curr.icon}</div>
                <h3 className="text-2xl font-bold mb-4 text-primary">{curr.name}</h3>
                <ul className="space-y-2">
                  {curr.subjects.map((subject) => (
                    <li key={subject} className="flex items-center gap-2 text-gray-700">
                      <span className="w-2 h-2 bg-secondary rounded-full" />
                      {subject}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Kalender Akademik */}
      <section className="section-padding bg-bg-light">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold mb-4 text-text-dark">Kalender Akademik 2024/2025</h2>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            className="grid grid-cols-1 md:grid-cols-2 gap-8"
          >
            {[
              { title: 'Semester 1 (2024/2025)', events: ['15 Jul: Awal Tahun', '17-22 Ags: Mid-term', '23 Des - 7 Jan: Libur', '17 Jan: UAS'] },
              { title: 'Semester 2 (2024/2025)', events: ['10 Jan: Awal Semester 2', '1 Mar: Hari Libur', '21-26 Apr: Mid-term', '15 Jun: Wisuda'] },
            ].map((sem, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="bg-white rounded-xl p-8 shadow-md"
              >
                <div className="flex items-center gap-3 mb-6">
                  <FiCalendar className="text-2xl text-primary" />
                  <h3 className="text-xl font-bold text-text-dark">{sem.title}</h3>
                </div>
                <ul className="space-y-3">
                  {sem.events.map((event, i) => (
                    <li key={i} className="flex items-center gap-3 text-gray-700">
                      <span className="w-2 h-2 bg-secondary rounded-full flex-shrink-0" />
                      {event}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Daftar Guru */}
      <section className="section-padding">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold mb-4 text-text-dark">Daftar Guru & Staf</h2>
            <p className="text-gray-600">Tim profesional berdedikasi untuk pendidikan Anda</p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            className="overflow-x-auto"
          >
            <table className="w-full bg-white rounded-xl shadow-md overflow-hidden">
              <thead className="bg-primary text-white">
                <tr>
                  <th className="px-6 py-4 text-left">Nama</th>
                  <th className="px-6 py-4 text-left">Mata Pelajaran</th>
                  <th className="px-6 py-4 text-left">Kontak</th>
                </tr>
              </thead>
              <tbody>
                {teachers.map((teacher, index) => (
                  <motion.tr
                    key={index}
                    variants={itemVariants}
                    className="border-b hover:bg-bg-light transition-colors"
                  >
                    <td className="px-6 py-4 font-semibold text-text-dark">{teacher.name}</td>
                    <td className="px-6 py-4 text-gray-700">{teacher.subject}</td>
                    <td className="px-6 py-4 text-gray-700">{teacher.phone}</td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </motion.div>
        </div>
      </section>

      {/* Download Dokumen */}
      <section className="section-padding bg-bg-light">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold mb-4 text-text-dark">Dokumen Penting</h2>
            <p className="text-gray-600">Unduh silabus, modul, dan dokumen akademik</p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            {[
              { title: 'Silabus 2024', icon: '📄' },
              { title: 'Modul Pembelajaran', icon: '📚' },
              { title: 'Panduan Kelulusan', icon: '🎓' },
              { title: 'Jadwal Pelajaran', icon: '⏰' },
            ].map((doc, index) => (
              <motion.button
                key={index}
                variants={itemVariants}
                whileHover={{ scale: 1.05 }}
                className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-all text-left flex items-center gap-4"
              >
                <span className="text-4xl">{doc.icon}</span>
                <div>
                  <p className="font-bold text-text-dark">{doc.title}</p>
                  <p className="text-sm text-gray-600">Klik untuk download</p>
                </div>
              </motion.button>
            ))}
          </motion.div>
        </div>
      </section>
    </main>
  )
}
