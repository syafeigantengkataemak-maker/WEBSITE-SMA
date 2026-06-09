'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { FiAward, FiUsers, FiBook, FiMapPin } from 'react-icons/fi'

export default function ProfilePage() {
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

  const facilities = [
    { icon: FiBook, title: 'Perpustakaan Modern', desc: 'Koleksi lengkap dengan sistem digital' },
    { icon: FiUsers, title: 'Lab Komputer', desc: 'Fasilitas teknologi terkini' },
    { icon: FiAward, title: 'Lapangan Olahraga', desc: 'Lengkap dengan berbagai sarana' },
    { icon: FiMapPin, title: 'Aula Auditorium', desc: 'Untuk acara dan seminar' },
  ]

  return (
    <main className="pt-20">
      {/* Hero */}
      <section className="h-96 bg-gradient-to-r from-primary to-primary-dark relative">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1523580494863-6f3031224c94?w=1200&h=400&fit=crop"
            alt="School"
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
            <h1 className="text-5xl font-bold mb-4">Profil Sekolah</h1>
            <p className="text-xl text-gray-200">Sejarah, Visi, Misi, dan Fasilitas SMA Negeri 1</p>
          </div>
        </motion.div>
      </section>

      {/* Sejarah */}
      <section className="section-padding">
        <div className="container-custom">
          <motion.div
            initial="hidden"
            whileInView="visible"
            variants={containerVariants}
            className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center"
          >
            <motion.div variants={itemVariants}>
              <h2 className="text-4xl font-bold mb-6 text-text-dark">Sejarah SMA Negeri 1</h2>
              <p className="text-gray-700 mb-4 leading-relaxed">
                SMA Negeri 1 didirikan pada tahun 1995 sebagai bagian dari upaya pemerintah 
                untuk menyediakan pendidikan berkualitas bagi generasi muda. Dengan komitmen 
                yang kuat terhadap keunggulan akademik dan pembentukan karakter, sekolah ini 
                terus berkembang dan berinovasi.
              </p>
              <p className="text-gray-700 leading-relaxed">
                Hingga saat ini, SMA Negeri 1 telah menghasilkan ribuan lulusan yang tersebar 
                di berbagai universitas ternama dan menjadi profesional sukses di bidangnya masing-masing.
              </p>
            </motion.div>

            <motion.div variants={itemVariants}>
              <Image
                src="https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?w=500&h=400&fit=crop"
                alt="School Building"
                width={500}
                height={400}
                className="rounded-xl shadow-lg"
              />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Visi & Misi */}
      <section className="section-padding bg-bg-light">
        <div className="container-custom">
          <motion.div
            initial="hidden"
            whileInView="visible"
            variants={containerVariants}
            className="grid grid-cols-1 md:grid-cols-2 gap-12"
          >
            <motion.div
              variants={itemVariants}
              className="bg-white rounded-xl p-8 shadow-md"
            >
              <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center mb-4">
                <FiAward className="text-white text-2xl" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-primary">Visi</h3>
              <p className="text-gray-700 leading-relaxed">
                Menjadi sekolah menengah atas berkualitas tinggi yang menghasilkan lulusan 
                berkarakter, kompetitif, dan siap menghadapi tantangan abad 21.
              </p>
            </motion.div>

            <motion.div
              variants={itemVariants}
              className="bg-white rounded-xl p-8 shadow-md"
            >
              <div className="w-12 h-12 bg-secondary rounded-lg flex items-center justify-center mb-4">
                <FiBook className="text-white text-2xl" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-secondary">Misi</h3>
              <ul className="text-gray-700 space-y-3">
                <li>✓ Menyelenggarakan pendidikan berkualitas dengan kurikulum relevan</li>
                <li>✓ Mengembangkan potensi siswa di bidang akademik dan karakter</li>
                <li>✓ Membangun kemitraan strategis dengan stakeholder</li>
                <li>✓ Menciptakan lingkungan belajar yang aman dan inovatif</li>
              </ul>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Fasilitas */}
      <section className="section-padding">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold mb-4 text-text-dark">Fasilitas Sekolah</h2>
            <p className="text-gray-600">Dilengkapi dengan fasilitas modern dan lengkap</p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {facilities.map((facility, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ scale: 1.05, translateY: -10 }}
                className="card bg-white p-6 text-center"
              >
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <facility.icon className="text-primary text-3xl" />
                </div>
                <h4 className="text-lg font-bold mb-2 text-text-dark">{facility.title}</h4>
                <p className="text-gray-600 text-sm">{facility.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </main>
  )
}
