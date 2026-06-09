# 🚀 QUICK START GUIDE - SETUP WEBSITE SMA NEGERI 1

## 1️⃣ JIKA MEMILIH: WordPress (Recommended untuk Cepat)

### Step 1: Setup Domain & Hosting (30 menit)

**Registrasi Domain:**
```bash
# Pilih provider (Niagahoster, Rumahweb, Namecheap)
# Harga: Rp 150,000/tahun (.id) atau Rp 120,000/tahun (.com)
# Contoh: www.smaneegeri1.sch.id
```

**Pilih Hosting:**
- **Option A (Shared Hosting):** Niagahoster Premium (~Rp 100k/bulan)
- **Option B (VPS):** DigitalOcean Droplet 2GB (~Rp 150k/bulan)
- **Option C (Managed WP):** Kinsta WordPress Hosting

**Rekomendasi:** VPS DigitalOcean (lebih stabil)

---

### Step 2: Install WordPress (1 jam)

#### **Via cPanel (Shared Hosting - EASIEST)**

1. Login ke cPanel dashboard
2. Cari "Softaculous" atau "One-Click Install"
3. Pilih WordPress
4. Isi data:
   ```
   - Installation URL: www.smaneegeri1.sch.id
   - Admin Username: admin (ubah!)
   - Admin Password: [Gunakan password kuat]
   - Site Name: "SMA Negeri 1"
   - Site Description: "Selamat datang di website resmi SMA Negeri 1"
   ```
5. Click "Install"
6. Login ke WordPress: www.smaneegeri1.sch.id/wp-admin

---

#### **Via SSH (VPS - MANUAL)**

```bash
# 1. SSH ke VPS
ssh root@your-vps-ip

# 2. Update sistem
apt update && apt upgrade -y

# 3. Install LEMP Stack (Linux, Nginx, MySQL, PHP)
apt install -y nginx mysql-server php php-fpm php-mysql php-cli php-curl php-gd

# 4. Download WordPress
cd /var/www/html
wget https://wordpress.org/latest.tar.gz
tar -xzf latest.tar.gz

# 5. Setup database
mysql -u root -p
mysql> CREATE DATABASE smaneegeri1;
mysql> CREATE USER 'wordpress'@'localhost' IDENTIFIED BY 'random_password';
mysql> GRANT ALL PRIVILEGES ON smaneegeri1.* TO 'wordpress'@'localhost';
mysql> FLUSH PRIVILEGES;
mysql> EXIT;

# 6. Konfigurasi WordPress
cd wordpress
cp wp-config-sample.php wp-config.php
# Edit wp-config.php dengan database info

# 7. Set permissions
chown -R www-data:www-data /var/www/html/wordpress
chmod -R 755 /var/www/html/wordpress

# 8. Restart Nginx & PHP-FPM
systemctl restart nginx
systemctl restart php8.1-fpm

# Akses: www.smaneegeri1.sch.id
```

---

### Step 3: Pilih & Install Theme (30 menit)

**Opsi Theme Pendidikan:**

1. **Tema Gratis:**
   - Neve (responsive, SEO-friendly)
   - OceanWP (education-friendly)
   - Astra (fast, customizable)

2. **Tema Premium:**
   - Enfold (€57 one-time)
   - The 7 (Education template set)
   - Education Zone (spesifik untuk sekolah)

**Install Theme:**
```
1. WordPress Dashboard → Appearance → Themes
2. Click "Add New"
3. Search "Astra" atau tema pilihan
4. Click "Install" → "Activate"
```

**Custom Theme Color (Astra):**
```
1. Dashboard → Customize
2. Colors → Primary Color: #003D82 (Blue)
3. Colors → Accent Color: #D4A574 (Gold)
4. Save & Publish
```

---

### Step 4: Install Essential Plugins (45 menit)

**Via WordPress Dashboard → Plugins → Add New**

```
1. ✅ Ultimate Member
   - User registration, roles, profile
   - Setup: Buat roles (Guru, Siswa, Wali Murid)

2. ✅ Elementor Pro (Bayar)
   - Page builder drag-drop
   - Setup: Buat halaman homepage custom

3. ✅ Caldera Forms
   - Contact form, registration form

4. ✅ LearnDash
   - Integrasi Moodle/LMS
   - Setup: Hubungkan ke Moodle instance

5. ✅ Rank Math
   - SEO optimization
   - Setup: Connect Google Search Console

6. ✅ UpdraftPlus
   - Automated backup
   - Setup: Backup daily ke Google Drive

7. ✅ Wordfence
   - Security & firewall
   - Setup: Enable brute force protection

8. ✅ Contact Form 7
   - Contact forms
```

**Install via Terminal (Alternative):**
```bash
# SSH ke server
wp plugin install elementor ultimate-member caldera-forms \
  learndash rank-math updraftplus wordfence contact-form-7 \
  --activate
```

---

### Step 5: Setup SSL Certificate (GRATIS - 10 menit)

```bash
# VPS / Self-managed
apt install certbot python3-certbot-nginx -y
certbot certonly --nginx -d smaneegeri1.sch.id

# Shared Hosting: Auto via cPanel → AutoSSL

# Hasil: HTTPS enabled ✅
```

---

### Step 6: Buat Halaman Utama (1-2 jam dengan Elementor)

**Homepage Structure dengan Elementor:**

```
1. Header/Navigation
   - Logo SMA Negeri 1
   - Menu: Beranda | Profil | Akademik | Kesiswaan | PPDB | Kontak
   - Dark mode toggle button

2. Hero Section
   - Carousel banner (3-5 slides)
   - CTA button: "Daftar PPDB" | "Info Lebih"

3. Quick Links Grid
   - 6 cards: PPDB | Portal | Akademik | Prestasi | Kontak | Ekstrakurikuler

4. Sambutan Kepala Sekolah
   - Foto kepala sekolah + teks sambutan

5. Berita Terbaru (3 articles)
   - Meta data: tanggal, kategori, author

6. Agenda/Calendar Widget
   - Mini calendar

7. Testimonial Carousel
   - Quote dari siswa/alumni

8. Portal Links
   - Tombol: Moodle | Google Classroom | e-Rapor | SIAKAD

9. Footer
   - Kontak, social media, copyright
```

**Tutorial Membuat dengan Elementor:**
```
1. Dashboard → Pages → Add New
2. Click "Edit with Elementor"
3. Drag section dari sidebar kiri
4. Pilih layout (1 column, 2 column, 3 column, etc)
5. Add widgets (heading, paragraph, image, button, etc)
6. Customize: color, size, spacing
7. Preview → Publish
```

---

## 2️⃣ JIKA MEMILIH: Laravel (Full Custom)

### Project Setup (2-3 jam)

```bash
# 1. Install Laravel
composer create-project laravel/laravel sma-negeri-1
cd sma-negeri-1

# 2. Setup Environment
cp .env.example .env
php artisan key:generate

# 3. Configure Database (.env)
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=sma_negeri_1
DB_USERNAME=root
DB_PASSWORD=

# 4. Create Database
mysql -u root -p
mysql> CREATE DATABASE sma_negeri_1;
mysql> EXIT;

# 5. Run Migrations
php artisan migrate

# 6. Seed Database (optional)
php artisan db:seed

# 7. Start Development Server
php artisan serve
# Akses: http://localhost:8000
```

### Authentication Setup

```bash
# Install Laravel Breeze (Authentication)
composer require laravel/breeze --dev
php artisan breeze:install blade
npm install && npm run build

# Hasil: Login/Register page siap!
```

### Create Admin Panel

```bash
# Install Laravel Admin Panel Generator
composer require laraval/nova

# Alternative: Create manual admin routes
# app/Http/Controllers/Admin/DashboardController.php
```

### Frontend Setup

```bash
# Install Tailwind CSS
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p

# Install Vue 3 (optional)
npm install vue@next

# Build assets
npm run dev
```

---

## 3️⃣ JIKA MEMILIH: Next.js (Modern Stack)

### Project Setup (1-2 jam)

```bash
# 1. Create Next.js project
npx create-next-app@latest sma-negeri-1
# Pilih: Yes (TypeScript), Yes (Tailwind), Yes (App Router)

cd sma-negeri-1

# 2. Install dependencies
npm install

# 3. Setup environment
# .env.local
NEXT_PUBLIC_API_URL=http://localhost:3000/api
DATABASE_URL=mysql://user:password@localhost:3306/sma_negeri_1

# 4. Start development
npm run dev
# Akses: http://localhost:3000
```

### Database Setup (Prisma ORM)

```bash
# Install Prisma
npm install @prisma/client
npm install -D prisma

# Initialize Prisma
npx prisma init

# Create schema (prisma/schema.prisma)
# Configure DATABASE_URL in .env.local

# Run migrations
npx prisma migrate dev --name init

# Generate Prisma Client
npx prisma generate
```

### Project Structure

```
sma-negeri-1/
├── app/
│   ├── layout.js (Root layout)
│   ├── page.js (Homepage)
│   ├── about/page.js
│   ├── api/
│   │   ├── posts/route.js
│   │   ├── auth/route.js
│   │   └── ...
│   └── components/
│       ├── Header.js
│       ├── Footer.js
│       └── ...
├── lib/
│   ├── prisma.js (Database client)
│   └── auth.js
├── public/
│   ├── logo.png
│   └── ...
├── prisma/
│   └── schema.prisma
└── package.json
```

---

## 📋 SETUP CHECKLIST

### Pre-Implementation
- [ ] Approval dari Kepala Sekolah / Yayasan
- [ ] Budget approval: Rp 15-30 juta
- [ ] Tim: 1 Developer Senior, 1 Admin IT
- [ ] Aset siap: Logo, foto profil, daftar guru

### Fase Setup (2-3 minggu)
- [ ] Domain registered
- [ ] Hosting setup & active
- [ ] WordPress/Framework installed
- [ ] Theme activated & customized
- [ ] Essential plugins installed & configured
- [ ] SSL certificate active (HTTPS)
- [ ] Basic homepage created

### Fase Development (3-4 minggu)
- [ ] All pages created (Profil, Akademik, dll)
- [ ] CMS setup for news/announcements
- [ ] Admin panel functional
- [ ] LMS integration (Moodle/Google Classroom)
- [ ] Email notifications configured
- [ ] Analytics setup (Google Analytics)

### Fase Pre-Launch (1 minggu)
- [ ] Content filled 100%
- [ ] Security audit passed
- [ ] Performance optimization done
- [ ] Testing: Desktop + Mobile
- [ ] Admin staff training completed
- [ ] Backup strategy setup

### Launch
- [ ] DNS pointed to hosting
- [ ] Monitoring tools active
- [ ] Launch announcement sent
- [ ] Social media updates
- [ ] Support system ready

---

## 🔐 POST-LAUNCH MAINTENANCE

### Weekly Tasks
- [ ] Check website uptime
- [ ] Monitor error logs
- [ ] Publish new content (berita, agenda)
- [ ] Reply to contact form submissions

### Monthly Tasks
- [ ] Update WordPress plugins & themes
- [ ] Update system packages
- [ ] Security audit
- [ ] Backup verification
- [ ] Performance optimization

### Quarterly Tasks
- [ ] Full security scan
- [ ] Database optimization
- [ ] Disaster recovery test
- [ ] User feedback analysis
- [ ] Feature roadmap review

---

## 💡 TIPS & BEST PRACTICES

### SEO Optimization
```
1. Homepage Title: "SMA Negeri 1 | Sekolah Berkualitas di [Kota]"
2. Meta Description: "Website resmi SMA Negeri 1, informasi akademik..."
3. Keywords: SMA Negeri 1, pendidikan, [kota], PPDB
4. Sitemap: Submitted ke Google Search Console
5. Schema Markup: Organization, School entity
```

### Performance Optimization
```
- Image optimization (Compress images, lazy loading)
- Caching setup (Browser cache, server cache)
- CDN activation (Cloudflare free)
- Minification (CSS, JavaScript)
- Database indexing
- Target: Page load < 2 detik
```

### Security Best Practices
```
- Keep all software updated
- Use strong passwords
- Regular backups (daily)
- Monitor login attempts
- Enable 2FA for admin
- SSL/HTTPS always active
- Regular security audit
```

---

## 📞 TROUBLESHOOTING

### "website lambat/slow"
```
→ Check database queries (query optimization)
→ Enable caching (Redis/Memcached)
→ Optimize images (compress)
→ Use CDN (Cloudflare)
→ Upgrade hosting spec
```

### "Error 500 Internal Server Error"
```
→ Check error logs: /var/log/php.log
→ Check disk space: df -h
→ Check PHP memory limit: php.ini
→ Enable debug mode untuk melihat error details
```

### "Cannot connect to Moodle/LMS"
```
→ Verify SSO credentials
→ Check API endpoint URL
→ Verify firewall rules
→ Test connection dengan cURL:
   curl -X GET "https://moodle.example.com/api/v1/users"
```

### "Email not sending"
```
→ Check SMTP credentials (.env)
→ Verify SPF/DKIM records
→ Check mail server logs
→ Test dengan manual email dari Contact page
```

---

**Happy Coding! 🎉**

Untuk bantuan lebih lanjut, hubungi tim development atau IT administrator sekolah.
