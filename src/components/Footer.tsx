'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { FiMail, FiPhone, FiMapPin, FiFacebook, FiInstagram, FiTwitter, FiYoutube } from 'react-icons/fi'

export default function Footer() {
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

  const socialLinks = [
    { icon: FiFacebook, href: '#', label: 'Facebook' },
    { icon: FiInstagram, href: '#', label: 'Instagram' },
    { icon: FiTwitter, href: '#', label: 'Twitter' },
    { icon: FiYoutube, href: '#', label: 'YouTube' },
  ]

  return (
    <footer className="bg-primary-dark text-white">
      <div className="container-custom section-padding">
        <motion.div
          initial="hidden"
          whileInView="visible"
          variants={containerVariants}
          className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12"
        >
          {/* About */}
          <motion.div variants={itemVariants}>
            <h3 className="text-xl font-bold mb-4">SMA Negeri 1</h3>
            <p className="text-gray-300 text-sm leading-relaxed">
              Sekolah berkualitas yang berkomitmen menghasilkan lulusan berkarakter dan kompetitif.
            </p>
          </motion.div>

          {/* Quick Links */}
          <motion.div variants={itemVariants}>
            <h4 className="text-lg font-bold mb-4">Menu</h4>
            <ul className="space-y-2 text-gray-300">
              {['Beranda', 'Profil', 'Akademik', 'PPDB'].map((item) => (
                <li key={item}>
                  <Link href="#" className="hover:text-secondary transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact */}
          <motion.div variants={itemVariants}>
            <h4 className="text-lg font-bold mb-4">Kontak</h4>
            <ul className="space-y-3 text-gray-300 text-sm">
              <li className="flex items-center gap-2">
                <FiPhone size={16} />
                <span>(021) 1234-5678</span>
              </li>
              <li className="flex items-center gap-2">
                <FiMail size={16} />
                <span>info@sma1.sch.id</span>
              </li>
              <li className="flex items-start gap-2">
                <FiMapPin size={16} className="mt-1" />
                <span>Jakarta, Indonesia</span>
              </li>
            </ul>
          </motion.div>

          {/* Social Media */}
          <motion.div variants={itemVariants}>
            <h4 className="text-lg font-bold mb-4">Media Sosial</h4>
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  whileHover={{ scale: 1.2, rotate: 10 }}
                  whileTap={{ scale: 0.9 }}
                  className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-secondary transition-colors"
                  aria-label={social.label}
                >
                  <social.icon size={18} />
                </motion.a>
              ))}
            </div>
          </motion.div>
        </motion.div>

        {/* Divider */}
        <div className="border-t border-white/20 pt-8">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-400"
          >
            <p>&copy; 2024 SMA Negeri 1. All rights reserved.</p>
            <div className="flex gap-6">
              <Link href="#" className="hover:text-white transition-colors">
                Privacy Policy
              </Link>
              <Link href="#" className="hover:text-white transition-colors">
                Terms of Service
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </footer>
  )
}
