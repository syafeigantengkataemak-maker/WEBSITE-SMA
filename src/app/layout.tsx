import type { Metadata } from 'next'
import './globals.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

export const metadata: Metadata = {
  title: 'SMA Negeri 1 | Website Resmi',
  description: 'Website resmi SMA Negeri 1 - Sekolah Berkualitas dan Berprestasi',
  keywords: 'SMA Negeri 1, sekolah, pendidikan, akademik, PPDB',
  authors: [{ name: 'SMA Negeri 1' }],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="id" suppressHydrationWarning>
      <body className="bg-white text-text-dark">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
