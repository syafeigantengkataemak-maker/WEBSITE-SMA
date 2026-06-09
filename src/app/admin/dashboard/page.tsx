'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import {
  FiBarChart3,
  FiUsers,
  FiFileText,
  FiCalendar,
  FiSettings,
  FiLogOut,
  FiMenu,
  FiX,
  FiPlus,
  FiEdit,
  FiTrash2,
  FiEye,
} from 'react-icons/fi'
import { useState } from 'react'

export default function AdminDashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(true)

  const stats = [
    { label: 'Total Posts', value: '156', icon: FiFileText, color: 'bg-blue-100', textColor: 'text-blue-600' },
    { label: 'Total Users', value: '2,500', icon: FiUsers, color: 'bg-green-100', textColor: 'text-green-600' },
    { label: 'Events', value: '24', icon: FiCalendar, color: 'bg-yellow-100', textColor: 'text-yellow-600' },
    { label: 'Page Views', value: '45.2K', icon: FiEye, color: 'bg-purple-100', textColor: 'text-purple-600' },
  ]

  const recentPosts = [
    {
      id: 1,
      title: 'Siswa Raih Juara Olimpiade',
      category: 'Prestasi',
      date: '2024-06-15',
      views: 234,
      status: 'Published',
    },
    {
      id: 2,
      title: 'Pembukaan Tahun Ajaran Baru',
      category: 'Akademik',
      date: '2024-06-10',
      views: 512,
      status: 'Published',
    },
    {
      id: 3,
      title: 'Program Kemitraan Universitas',
      category: 'Kemitraan',
      date: '2024-06-05',
      views: 189,
      status: 'Draft',
    },
  ]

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

  return (
    <div className="min-h-screen bg-bg-light">
      {/* Sidebar */}
      <motion.aside
        animate={{ x: sidebarOpen ? 0 : -300 }}
        className="fixed left-0 top-0 w-64 h-screen bg-primary text-white p-6 z-40 overflow-y-auto"
      >
        <div className="mb-8">
          <Link href="/admin/dashboard" className="flex items-center gap-3 font-bold text-2xl">
            <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
              <FiBarChart3 />
            </div>
            Admin Panel
          </Link>
        </div>

        <nav className="space-y-2">
          {[
            { icon: FiBarChart3, label: 'Dashboard', href: '/admin/dashboard' },
            { icon: FiFileText, label: 'Berita & Pengumuman', href: '/admin/posts' },
            { icon: FiUsers, label: 'Manajemen User', href: '/admin/users' },
            { icon: FiCalendar, label: 'Event & Agenda', href: '/admin/events' },
            { icon: FiSettings, label: 'Pengaturan', href: '/admin/settings' },
          ].map((item, index) => (
            <motion.a
              key={index}
              href={item.href}
              whileHover={{ x: 10 }}
              className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-white/10 transition-colors"
            >
              <item.icon size={20} />
              {item.label}
            </motion.a>
          ))}
        </nav>

        <div className="mt-auto pt-6 border-t border-white/20">
          <button className="w-full flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-white/10 transition-colors text-left">
            <FiLogOut size={20} />
            Logout
          </button>
        </div>
      </motion.aside>

      {/* Main Content */}
      <div className={`transition-all duration-300 ${sidebarOpen ? 'ml-64' : 'ml-0'}`}>
        {/* Top Header */}
        <header className="bg-white shadow-sm p-6 flex items-center justify-between sticky top-0 z-30">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            {sidebarOpen ? <FiX size={24} /> : <FiMenu size={24} />}
          </button>
          <h1 className="text-2xl font-bold text-text-dark">Dashboard</h1>
          <div className="w-10 h-10 bg-primary rounded-full" />
        </header>

        {/* Dashboard Content */}
        <div className="p-6">
          {/* Stats Grid */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8"
          >
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ scale: 1.05, translateY: -5 }}
                className={`${stat.color} rounded-xl p-6 shadow-md`}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-700 text-sm font-medium">{stat.label}</p>
                    <p className={`text-4xl font-bold mt-2 ${stat.textColor}`}>{stat.value}</p>
                  </div>
                  <stat.icon className={`text-5xl opacity-20 ${stat.textColor}`} />
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Recent Posts Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-white rounded-xl shadow-md overflow-hidden"
          >
            <div className="p-6 border-b border-gray-200 flex items-center justify-between">
              <h2 className="text-2xl font-bold text-text-dark">Berita Terbaru</h2>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn btn-primary text-sm flex items-center gap-2"
              >
                <FiPlus />
                Tambah Berita
              </motion.button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-bg-light">
                  <tr>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-text-dark">Judul</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-text-dark">Kategori</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-text-dark">Tanggal</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-text-dark">Views</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-text-dark">Status</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-text-dark">Aksi</th>
                  </tr>
                </thead>
                <tbody>
                  {recentPosts.map((post, index) => (
                    <motion.tr
                      key={index}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: index * 0.1 }}
                      className="border-b hover:bg-bg-light transition-colors"
                    >
                      <td className="px-6 py-4 font-medium text-text-dark">{post.title}</td>
                      <td className="px-6 py-4 text-gray-700">{post.category}</td>
                      <td className="px-6 py-4 text-gray-700 text-sm">{post.date}</td>
                      <td className="px-6 py-4 text-gray-700">{post.views}</td>
                      <td className="px-6 py-4">
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-semibold ${
                            post.status === 'Published'
                              ? 'bg-green-100 text-green-700'
                              : 'bg-yellow-100 text-yellow-700'
                          }`}
                        >
                          {post.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 flex items-center gap-2">
                        <motion.button
                          whileHover={{ scale: 1.1 }}
                          className="p-2 hover:bg-blue-100 rounded-lg transition-colors text-blue-600"
                        >
                          <FiEdit size={18} />
                        </motion.button>
                        <motion.button
                          whileHover={{ scale: 1.1 }}
                          className="p-2 hover:bg-red-100 rounded-lg transition-colors text-red-600"
                        >
                          <FiTrash2 size={18} />
                        </motion.button>
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>

          {/* Chart Placeholder */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="mt-8 bg-white rounded-xl shadow-md p-6"
          >
            <h3 className="text-xl font-bold text-text-dark mb-6">Statistik Pengunjung</h3>
            <div className="h-64 bg-gradient-to-br from-primary/10 to-secondary/10 rounded-lg flex items-center justify-center">
              <p className="text-gray-500">
                Grafik statistik pengunjung website (integrasi Chart.js atau ApexCharts)
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
