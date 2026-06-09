'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'
import { FiMail, FiPhone, FiMapPin, FiSend, FiCheck } from 'react-icons/fi'

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  }

  const contactInfo = [
    {
      icon: FiPhone,
      title: 'Telepon',
      value: '(021) 1234-5678',
      subtext: 'Senin - Jumat, 07:00 - 16:00 WIB',
    },
    {
      icon: FiMail,
      title: 'Email',
      value: 'info@sma1.sch.id',
      subtext: 'Balas dalam 24 jam kerja',
    },
    {
      icon: FiMapPin,
      title: 'Lokasi',
      value: 'Jakarta, Indonesia',
      subtext: 'Jl. Pendidikan No. 123, Jakarta',
    },
  ]

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simulasi pengiriman
    setTimeout(() => {
      setSubmitted(true)
      setFormData({ name: '', email: '', subject: '', message: '' })
      
      // Reset form setelah 3 detik
      setTimeout(() => {
        setSubmitted(false)
      }, 3000)
      
      setIsSubmitting(false)
    }, 1500)
  }

  return (
    <main className="pt-20">
      {/* Hero */}
      <section className="bg-gradient-to-r from-primary to-primary-dark text-white py-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="container-custom text-center"
        >
          <h1 className="text-5xl font-bold mb-4">Hubungi Kami</h1>
          <p className="text-xl text-gray-200">
            Kami siap membantu Anda. Hubungi kami melalui berbagai saluran komunikasi.
          </p>
        </motion.div>
      </section>

      {/* Contact Info Cards */}
      <section className="section-padding container-custom">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16"
        >
          {contactInfo.map((info, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ scale: 1.05, translateY: -10 }}
              className="card bg-white p-8 text-center"
            >
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <info.icon className="text-primary text-3xl" />
              </div>
              <h3 className="text-xl font-bold mb-2 text-text-dark">{info.title}</h3>
              <p className="font-semibold text-primary mb-1">{info.value}</p>
              <p className="text-sm text-gray-600">{info.subtext}</p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Main Content - Form & Map */}
      <section className="section-padding bg-bg-light">
        <div className="container-custom grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="bg-white rounded-xl shadow-lg p-8"
          >
            <h2 className="text-3xl font-bold mb-8 text-text-dark">Kirim Pesan</h2>

            {submitted && (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="mb-6 p-4 bg-green-50 border-l-4 border-green-500 rounded"
              >
                <div className="flex items-center gap-3">
                  <FiCheck className="text-green-600 text-2xl" />
                  <div>
                    <p className="font-bold text-green-700">Pesan Terkirim!</p>
                    <p className="text-sm text-green-600">Terima kasih, kami akan segera merespons.</p>
                  </div>
                </div>
              </motion.div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name Field */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
              >
                <label className="block text-sm font-semibold text-text-dark mb-2">
                  Nama Lengkap *
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-primary transition-colors bg-white"
                  placeholder="Nama Anda"
                  disabled={isSubmitting}
                />
              </motion.div>

              {/* Email Field */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
              >
                <label className="block text-sm font-semibold text-text-dark mb-2">
                  Email *
                </label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-primary transition-colors bg-white"
                  placeholder="email@example.com"
                  disabled={isSubmitting}
                />
              </motion.div>

              {/* Subject Field */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                <label className="block text-sm font-semibold text-text-dark mb-2">
                  Subjek *
                </label>
                <input
                  type="text"
                  required
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-primary transition-colors bg-white"
                  placeholder="Subjek pesan Anda"
                  disabled={isSubmitting}
                />
              </motion.div>

              {/* Message Field */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                <label className="block text-sm font-semibold text-text-dark mb-2">
                  Pesan *
                </label>
                <textarea
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  rows={5}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-primary transition-colors resize-none bg-white"
                  placeholder="Tulis pesan Anda di sini..."
                  disabled={isSubmitting}
                />
              </motion.div>

              {/* Submit Button */}
              <motion.button
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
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
                    <FiSend />
                    Kirim Pesan
                  </>
                )}
              </motion.button>
            </form>
          </motion.div>

          {/* Map & Info */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="space-y-8"
          >
            {/* Map Placeholder */}
            <div className="rounded-xl overflow-hidden shadow-lg h-96 bg-gray-200 relative">
              <iframe
                width="100%"
                height="100%"
                style={{ border: 0 }}
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3965.8371651814544!2d106.8272!3d-6.2088!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f3e6e6e6e6e7%3A0x1234567890abcdef!2sSMA%20Negeri%201!5e0!3m2!1sid!2sid!4v1234567890"
              ></iframe>
            </div>

            {/* Jam Operasional */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="bg-white rounded-xl p-8 shadow-lg"
            >
              <h3 className="text-2xl font-bold mb-6 text-text-dark">Jam Operasional</h3>
              <ul className="space-y-3 text-gray-700">
                {[
                  { day: 'Senin - Jumat', hours: '07:00 - 16:00 WIB' },
                  { day: 'Sabtu', hours: '07:00 - 13:00 WIB' },
                  { day: 'Minggu & Libur', hours: 'Tutup' },
                ].map((schedule, index) => (
                  <div key={index} className="flex justify-between border-b border-gray-200 pb-3">
                    <span className="font-medium">{schedule.day}</span>
                    <span className="text-primary font-semibold">{schedule.hours}</span>
                  </div>
                ))}
              </ul>
            </motion.div>

            {/* Social Links */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="bg-white rounded-xl p-8 shadow-lg"
            >
              <h3 className="text-2xl font-bold mb-6 text-text-dark">Ikuti Kami</h3>
              <div className="flex gap-4">
                {['Facebook', 'Instagram', 'YouTube', 'Twitter'].map((social) => (
                  <motion.a
                    key={social}
                    href="#"
                    whileHover={{ scale: 1.1 }}
                    className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center hover:bg-primary hover:text-white transition-colors"
                  >
                    {social.substring(0, 2)}
                  </motion.a>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="section-padding container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl font-bold text-text-dark">Pertanyaan Umum</h2>
          <p className="text-gray-600 mt-4">Temukan jawaban atas pertanyaan yang sering ditanyakan</p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          className="max-w-3xl mx-auto space-y-4"
        >
          {[
            { q: 'Bagaimana cara mendaftar?', a: 'Anda dapat mendaftar melalui halaman PPDB atau kunjungi sekolah langsung.' },
            { q: 'Apa biaya SPP per bulan?', a: 'Informasi SPP dapat ditanyakan langsung ke bagian administrasi sekolah.' },
            { q: 'Apakah ada beasiswa?', a: 'Ya, kami menyediakan beasiswa untuk siswa berprestasi dan kurang mampu.' },
          ].map((faq, index) => (
            <motion.details
              key={index}
              variants={itemVariants}
              className="group border-2 border-gray-200 rounded-lg p-6 cursor-pointer hover:border-primary transition-colors"
            >
              <summary className="font-bold text-text-dark flex justify-between items-center">
                {faq.q}
                <motion.span
                  animate={{ rotate: [0, 180] }}
                  transition={{ duration: 0.3 }}
                  className="text-primary group-open:rotate-180"
                >
                  ↓
                </motion.span>
              </summary>
              <p className="text-gray-600 mt-4">{faq.a}</p>
            </motion.details>
          ))}
        </motion.div>
      </section>
    </main>
  )
}
