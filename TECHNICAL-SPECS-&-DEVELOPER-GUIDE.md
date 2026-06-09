# 🔧 TECHNICAL SPECIFICATIONS & DEVELOPER GUIDE

## I. TECHNICAL REQUIREMENTS

### System Requirements

#### **Minimum Server Spec (WordPress)**
```
CPU: 2 cores (minimum 2.4 GHz)
RAM: 2 GB (minimum)
Storage: 50 GB (untuk media & backup)
Bandwidth: Unlimited
OS: Linux (Ubuntu 20.04 LTS atau lebih baru)
Web Server: Nginx atau Apache
PHP: 8.1+ (minimum 8.0)
Database: MySQL 8.0 atau PostgreSQL 12+
```

#### **Recommended Server Spec (Production)**
```
CPU: 4 cores
RAM: 4-8 GB
Storage: 100-200 GB SSD
Bandwidth: Unmetered
OS: Ubuntu 22.04 LTS
Web Server: Nginx (reverse proxy) + Apache
PHP: 8.2 LTS
Database: MySQL 8.0.36 atau PostgreSQL 15
Cache: Redis 6.2+
```

#### **Development Environment**
```
OS: Windows 10/11, macOS, atau Linux
PHP: 8.1+
Composer: 2.0+
Node.js: 18 LTS atau 20+
npm: 9+
Git: 2.40+
Docker: 20.10+ (optional)
VS Code: Latest + PHP extensions

Browser (Testing):
- Chrome 120+
- Firefox 120+
- Safari 17+
- Edge 120+
```

---

## II. API SPECIFICATION

### 🔌 REST API Endpoints (untuk Laravel/Next.js)

#### **Authentication Endpoints**

```
POST /api/v1/auth/register
Request:
{
  "name": "string",
  "email": "string (unique)",
  "password": "string (min 8 chars)",
  "role": "siswa|guru|wali_murid"
}

Response (201 Created):
{
  "success": true,
  "message": "Registration successful",
  "data": {
    "id": 1,
    "name": "John Doe",
    "email": "john@example.com",
    "role": "siswa",
    "token": "eyJhbGciOiJIUzI1NiIs..."
  }
}

---

POST /api/v1/auth/login
Request:
{
  "email": "string",
  "password": "string"
}

Response (200 OK):
{
  "success": true,
  "data": {
    "user": { id, name, email, role },
    "token": "eyJhbGciOiJIUzI1NiIs..."
  }
}

---

POST /api/v1/auth/logout
Headers:
  Authorization: Bearer {token}

Response (200 OK):
{
  "success": true,
  "message": "Logout successful"
}

---

POST /api/v1/auth/refresh-token
Headers:
  Authorization: Bearer {token}

Response (200 OK):
{
  "success": true,
  "data": {
    "token": "new_jwt_token"
  }
}

---

GET /api/v1/auth/me
Headers:
  Authorization: Bearer {token}

Response (200 OK):
{
  "success": true,
  "data": {
    "id": 1,
    "name": "John Doe",
    "email": "john@example.com",
    "role": "siswa",
    "profile_picture": "url",
    "created_at": "2024-06-24T10:00:00Z"
  }
}
```

---

#### **Posts/News Endpoints**

```
GET /api/v1/posts
Query Parameters:
  ?page=1&limit=10&category=akademik&sort=-published_at

Response (200 OK):
{
  "success": true,
  "data": [
    {
      "id": 1,
      "title": "string",
      "slug": "string",
      "excerpt": "string",
      "featured_image": "url",
      "category": "akademik",
      "tags": ["tag1", "tag2"],
      "author": { id, name },
      "published_at": "2024-06-24T10:00:00Z",
      "view_count": 150,
      "created_at": "2024-06-24T10:00:00Z"
    }
  ],
  "pagination": {
    "current_page": 1,
    "total": 45,
    "per_page": 10,
    "last_page": 5
  }
}

---

GET /api/v1/posts/:id
Response (200 OK):
{
  "success": true,
  "data": {
    "id": 1,
    "title": "string",
    "content": "full content html",
    "featured_image": "url",
    "category": "akademik",
    "tags": ["tag1", "tag2"],
    "author": { id, name, email },
    "related_posts": [ ... ],
    "view_count": 150,
    "created_at": "2024-06-24T10:00:00Z",
    "updated_at": "2024-06-24T10:00:00Z"
  }
}

---

POST /api/v1/posts (Admin Only)
Headers:
  Authorization: Bearer {admin_token}
  Content-Type: application/json

Request:
{
  "title": "string (required)",
  "content": "string (required, HTML allowed)",
  "category_id": "integer",
  "tags": ["tag1", "tag2"],
  "featured_image": "url or base64",
  "status": "draft|published|scheduled",
  "published_at": "2024-06-24T10:00:00Z"
}

Response (201 Created):
{
  "success": true,
  "message": "Post created successfully",
  "data": { id, title, slug, ... }
}

---

PUT /api/v1/posts/:id (Admin Only)
Request: [same as POST]
Response (200 OK): { success, message, data }

---

DELETE /api/v1/posts/:id (Admin Only)
Response (200 OK):
{
  "success": true,
  "message": "Post deleted successfully"
}
```

---

#### **Events/Calendar Endpoints**

```
GET /api/v1/events
Query Parameters:
  ?from=2024-06-01&to=2024-12-31&category=akademik

Response (200 OK):
{
  "success": true,
  "data": [
    {
      "id": 1,
      "title": "Upacara Bendera",
      "description": "string",
      "start_date": "2024-06-24",
      "end_date": "2024-06-24",
      "start_time": "07:00",
      "end_time": "08:00",
      "location": "Lapangan Upacara",
      "category": "akademik",
      "image_url": "url",
      "created_at": "2024-06-24T10:00:00Z"
    }
  ]
}

---

GET /api/v1/events/:id
Response (200 OK): { success, data: {...} }

---

POST /api/v1/events (Admin Only)
Request:
{
  "title": "string (required)",
  "description": "string",
  "start_date": "2024-06-24",
  "end_date": "2024-06-25",
  "start_time": "07:00",
  "location": "string",
  "category": "akademik|kesiswaan|umum",
  "image": "file or url"
}

Response (201 Created): { success, message, data }
```

---

#### **Teachers Endpoints**

```
GET /api/v1/teachers
Query Parameters:
  ?subject=Matematika&page=1&limit=10

Response (200 OK):
{
  "success": true,
  "data": [
    {
      "id": 1,
      "name": "Budi Santoso",
      "nip": "19700101 1991031001",
      "email": "budi@sma1.sch.id",
      "subject": "Matematika",
      "phone": "08123456789",
      "qualification": "S2 Pendidikan Matematika",
      "bio": "string",
      "profile_picture": "url",
      "office_hours": [ 
        { day: "Monday", start: "14:00", end: "16:00" }
      ]
    }
  ]
}

---

GET /api/v1/teachers/:id
Response (200 OK): { success, data: {...} }
```

---

#### **Extracurricular Endpoints**

```
GET /api/v1/extracurriculars
Query Parameters:
  ?category=olahraga&page=1&limit=10

Response (200 OK):
{
  "success": true,
  "data": [
    {
      "id": 1,
      "name": "Basket",
      "category": "olahraga",
      "description": "string",
      "coach": { id, name },
      "schedule": "Senin & Kamis, 15:30-17:00",
      "location": "Lapangan Basket",
      "max_members": 20,
      "current_members": 18,
      "image": "url"
    }
  ]
}

---

GET /api/v1/extracurriculars/:id
Response (200 OK): { success, data: {...} }

---

POST /api/v1/extracurriculars/:id/join (Authenticated)
Headers:
  Authorization: Bearer {token}

Response (200 OK):
{
  "success": true,
  "message": "Successfully joined extracurricular"
}
```

---

#### **Documents/Downloads Endpoints**

```
GET /api/v1/documents
Query Parameters:
  ?category=kurikulum&page=1&limit=20

Response (200 OK):
{
  "success": true,
  "data": [
    {
      "id": 1,
      "title": "Silabus Matematika 2024",
      "file_url": "url/download/1",
      "file_type": "pdf",
      "category": "kurikulum",
      "size": "2.5 MB",
      "download_count": 156,
      "uploaded_at": "2024-06-24T10:00:00Z"
    }
  ]
}

---

GET /api/v1/documents/:id/download
Response: File download (status 200 + file stream)
Note: Increment download_count in database
```

---

#### **Contact Form Endpoints**

```
POST /api/v1/contact
Request:
{
  "name": "string",
  "email": "string",
  "phone": "string",
  "subject": "string",
  "message": "string (min 10 chars)"
}

Response (201 Created):
{
  "success": true,
  "message": "Thank you for contacting us. We will reply soon.",
  "data": {
    "ticket_id": "CSR-2024-0001"
  }
}
```

---

### Error Response Format

```
All Error Responses follow this format:

Status: 4xx atau 5xx

{
  "success": false,
  "error": {
    "code": "ERROR_CODE",
    "message": "Human readable message",
    "details": {} (optional)
  }
}

Common Error Codes:
- INVALID_REQUEST: Validation failed
- UNAUTHORIZED: Missing/invalid token
- FORBIDDEN: User don't have permission
- NOT_FOUND: Resource not found
- INTERNAL_ERROR: Server error
- RATE_LIMIT: Too many requests

Example:
{
  "success": false,
  "error": {
    "code": "INVALID_REQUEST",
    "message": "Email is required",
    "details": {
      "field": "email",
      "rule": "required"
    }
  }
}
```

---

## III. DATABASE SCHEMA

### WordPress Database (MySQL)

```
Default WordPress tables + Custom tables:

wp_posts              - Berita, Pages
wp_postmeta           - Custom fields untuk posts
wp_users              - User management
wp_usermeta           - User metadata (role, profile data)
wp_comments           - Comments & replies
wp_links              - Links
wp_options            - Settings website
wp_terms              - Categories, Tags
wp_term_taxonomy      - Term classification
wp_term_relationships - Post-to-term mapping

Custom Tables:
─────────────────

wp_teachers:
├── ID (int, PK)
├── post_id (int, FK to wp_posts)
├── nip (varchar)
├── subject (varchar)
├── phone (varchar)
├── office_hours (text, JSON)
└── FOREIGN KEY (post_id) REFERENCES wp_posts(ID)

wp_extracurriculars:
├── ID (int, PK)
├── post_id (int, FK to wp_posts)
├── category (varchar)
├── coach_id (int, FK to wp_users)
├── schedule (text)
├── location (varchar)
├── max_members (int)
└── FOREIGN KEY (coach_id) REFERENCES wp_users(ID)

wp_extracurricular_members:
├── ID (int, PK)
├── extracurricular_id (int, FK)
├── user_id (int, FK)
├── joined_date (datetime)
├── status (enum: active, inactive)
└── UNIQUE KEY (extracurricular_id, user_id)
```

### Laravel/Next.js Database (PostgreSQL)

```
Schema: sma_negeri_1

Tables:

1. users
   ├── id (uuid, PK)
   ├── name (varchar)
   ├── email (varchar, unique)
   ├── email_verified_at (datetime)
   ├── password (varchar, hashed)
   ├── role (enum: admin, editor, guru, siswa, wali_murid)
   ├── phone (varchar)
   ├── profile_picture (varchar)
   ├── is_active (boolean)
   ├── last_login_at (datetime)
   ├── created_at (timestamp)
   ├── updated_at (timestamp)
   ├── deleted_at (timestamp, soft delete)
   └── INDEX (email, role, is_active)

2. posts
   ├── id (uuid, PK)
   ├── title (varchar)
   ├── slug (varchar, unique)
   ├── content (text)
   ├── excerpt (varchar)
   ├── featured_image (varchar)
   ├── category_id (uuid, FK)
   ├── author_id (uuid, FK)
   ├── status (enum: draft, published, scheduled)
   ├── published_at (datetime)
   ├── view_count (int, default 0)
   ├── seo_title (varchar)
   ├── seo_description (varchar)
   ├── seo_keywords (varchar)
   ├── created_at (timestamp)
   ├── updated_at (timestamp)
   ├── deleted_at (timestamp)
   ├── INDEX (slug, status, published_at, category_id)
   └── FOREIGN KEY (author_id) REFERENCES users(id)

3. categories
   ├── id (uuid, PK)
   ├── name (varchar, unique)
   ├── slug (varchar, unique)
   ├── description (text)
   ├── color (varchar)
   ├── icon (varchar)
   ├── created_at (timestamp)
   └── updated_at (timestamp)

4. tags
   ├── id (uuid, PK)
   ├── name (varchar)
   ├── slug (varchar)
   └── created_at (timestamp)

5. post_tags (pivot table)
   ├── post_id (uuid, FK)
   ├── tag_id (uuid, FK)
   ├── PRIMARY KEY (post_id, tag_id)
   └── INDEX (tag_id)

6. events
   ├── id (uuid, PK)
   ├── title (varchar)
   ├── description (text)
   ├── start_date (date)
   ├── end_date (date)
   ├── start_time (time)
   ├── end_time (time)
   ├── location (varchar)
   ├── category (varchar)
   ├── image_url (varchar)
   ├── created_by (uuid, FK to users)
   ├── created_at (timestamp)
   ├── updated_at (timestamp)
   └── INDEX (start_date, category)

7. teachers
   ├── id (uuid, PK)
   ├── user_id (uuid, FK, unique)
   ├── nip (varchar, unique)
   ├── subject (varchar)
   ├── qualification (varchar)
   ├── bio (text)
   ├── office_hours (jsonb)
   ├── created_at (timestamp)
   └── FOREIGN KEY (user_id) REFERENCES users(id)

8. extracurriculars
   ├── id (uuid, PK)
   ├── name (varchar)
   ├── category (varchar)
   ├── description (text)
   ├── coach_id (uuid, FK)
   ├── schedule (varchar)
   ├── location (varchar)
   ├── max_members (int)
   ├── image_url (varchar)
   ├── created_at (timestamp)
   ├── updated_at (timestamp)
   └── FOREIGN KEY (coach_id) REFERENCES users(id)

9. extracurricular_members
   ├── id (uuid, PK)
   ├── extracurricular_id (uuid, FK)
   ├── user_id (uuid, FK)
   ├── joined_date (datetime)
   ├── status (enum: active, inactive)
   ├── created_at (timestamp)
   ├── UNIQUE (extracurricular_id, user_id)
   └── INDEXES (extracurricular_id, user_id)

10. documents
    ├── id (uuid, PK)
    ├── title (varchar)
    ├── file_path (varchar)
    ├── file_type (varchar)
    ├── category (varchar)
    ├── description (text)
    ├── uploaded_by (uuid, FK)
    ├── download_count (int, default 0)
    ├── visibility (enum: public, authenticated, guru_only)
    ├── created_at (timestamp)
    ├── updated_at (timestamp)
    └── INDEX (category, visibility)

11. contacts
    ├── id (uuid, PK)
    ├── name (varchar)
    ├── email (varchar)
    ├── phone (varchar)
    ├── subject (varchar)
    ├── message (text)
    ├── status (enum: new, replied, closed)
    ├── reply_message (text)
    ├── replied_by (uuid, FK)
    ├── replied_at (datetime)
    ├── created_at (timestamp)
    └── INDEX (status, created_at)

12. audit_logs
    ├── id (uuid, PK)
    ├── user_id (uuid, FK)
    ├── action (varchar)
    ├── description (text)
    ├── ip_address (varchar)
    ├── user_agent (varchar)
    ├── created_at (timestamp)
    └── INDEX (user_id, action, created_at)
```

---

## IV. FRONTEND FOLDER STRUCTURE (Next.js)

```
project-root/
├── app/
│   ├── layout.js                 # Root layout
│   ├── page.js                   # Homepage
│   ├── not-found.js              # 404 page
│   ├── error.js                  # Error boundary
│   │
│   ├── (auth)/
│   │   ├── login/page.js
│   │   ├── register/page.js
│   │   └── forgot-password/page.js
│   │
│   ├── (public)/
│   │   ├── about/page.js
│   │   ├── academics/page.js
│   │   ├── extracurriculars/page.js
│   │   ├── ppdb/page.js
│   │   ├── contact/page.js
│   │   ├── news/
│   │   │   ├── page.js           # News listing
│   │   │   └── [slug]/page.js    # News detail (dynamic)
│   │   └── events/
│   │       ├── page.js
│   │       └── [id]/page.js
│   │
│   ├── dashboard/
│   │   ├── layout.js             # Dashboard layout (protected)
│   │   ├── page.js               # Dashboard home
│   │   ├── profile/page.js
│   │   ├── documents/page.js
│   │   └── extracurriculars/page.js
│   │
│   ├── admin/
│   │   ├── layout.js             # Admin layout (protected)
│   │   ├── page.js               # Admin dashboard
│   │   ├── posts/
│   │   │   ├── page.js           # Posts listing
│   │   │   ├── create/page.js    # Create post
│   │   │   └── [id]/edit/page.js # Edit post
│   │   ├── events/
│   │   │   ├── page.js
│   │   │   ├── create/page.js
│   │   │   └── [id]/edit/page.js
│   │   ├── users/page.js
│   │   ├── settings/page.js
│   │   └── analytics/page.js
│   │
│   └── api/
│       ├── auth/[...nextauth]/route.js
│       ├── posts/route.js
│       ├── posts/[id]/route.js
│       ├── events/route.js
│       ├── teachers/route.js
│       ├── documents/route.js
│       ├── contact/route.js
│       └── uploads/route.js
│
├── components/
│   ├── Header.jsx
│   ├── Navbar.jsx
│   ├── Footer.jsx
│   ├── Sidebar.jsx
│   ├── ThemeToggle.jsx
│   │
│   ├── forms/
│   │   ├── LoginForm.jsx
│   │   ├── RegisterForm.jsx
│   │   ├── ContactForm.jsx
│   │   ├── CreatePostForm.jsx
│   │   └── UploadDocumentForm.jsx
│   │
│   ├── cards/
│   │   ├── PostCard.jsx
│   │   ├── EventCard.jsx
│   │   ├── TeacherCard.jsx
│   │   ├── ExtracurricularCard.jsx
│   │   └── DocumentCard.jsx
│   │
│   ├── sections/
│   │   ├── HeroSection.jsx
│   │   ├── QuickLinksGrid.jsx
│   │   ├── PrincipalGreeting.jsx
│   │   ├── NewsSlider.jsx
│   │   ├── AnnouncementTicker.jsx
│   │   ├── EventCalendar.jsx
│   │   ├── TestimonialCarousel.jsx
│   │   └── PortalLinks.jsx
│   │
│   ├── admin/
│   │   ├── AdminNavbar.jsx
│   │   ├── AdminSidebar.jsx
│   │   ├── DashboardMetrics.jsx
│   │   ├── ChartComponent.jsx
│   │   └── DataTable.jsx
│   │
│   └── common/
│       ├── LoadingSpinner.jsx
│       ├── Toast.jsx
│       ├── Modal.jsx
│       ├── Pagination.jsx
│       ├── SearchBar.jsx
│       └── Breadcrumb.jsx
│
├── lib/
│   ├── api.js                    # API client (axios/fetch)
│   ├── auth.js                   # NextAuth config
│   ├── db.js                     # Database connection (Prisma)
│   ├── utils.js                  # Helper functions
│   ├── constants.js              # Constants
│   └── validators.js             # Input validation
│
├── public/
│   ├── logo.png
│   ├── favicon.ico
│   ├── images/
│   │   ├── hero/
│   │   ├── teachers/
│   │   ├── facilities/
│   │   ├── activities/
│   │   └── icons/
│   ├── fonts/
│   └── videos/
│
├── styles/
│   ├── globals.css
│   ├── variables.css              # CSS variables
│   ├── layout.module.css
│   ├── components/
│   │   ├── buttons.css
│   │   ├── cards.css
│   │   └── forms.css
│   └── themes/
│       ├── light.css
│       └── dark.css
│
├── prisma/
│   ├── schema.prisma
│   └── migrations/
│
├── .env.local                     # Environment variables
├── .env.example
├── .gitignore
├── next.config.js
├── tailwind.config.js
├── postcss.config.js
├── jsconfig.json
├── package.json
└── README.md
```

---

## V. WORDPRESS FOLDER STRUCTURE

```
/var/www/html/wordpress/        # atau sesuai instalasi
│
├── wp-admin/                    # Admin panel (jangan edit)
├── wp-content/
│   ├── plugins/
│   │   ├── elementor/
│   │   ├── ultimate-member/
│   │   ├── rank-math/
│   │   ├── learndash/
│   │   ├── caldera-forms/
│   │   ├── updraftplus/
│   │   ├── wordfence/
│   │   └── sma-custom-plugin/   # Custom plugin untuk SMA
│   │
│   ├── themes/
│   │   ├── astra/               # Theme utama
│   │   ├── astra-child/         # Child theme (customization)
│   │   └── ...
│   │
│   ├── uploads/
│   │   ├── 2024/
│   │   │   ├── 06/
│   │   │   ├── 05/
│   │   │   └── ...
│   │   ├── backups/
│   │   └── documents/           # Folder dokumen
│
├── wp-includes/                 # WordPress core (jangan edit)
├── wp-config.php                # Configuration (JANGAN commit ke Git)
├── .htaccess                    # Apache rewrite rules (auto-generated)
├── index.php                    # Entry point
├── wp-load.php
├── wp-blog-header.php
├── wp-settings.php
└── ... (file WordPress lainnya)
```

---

## VI. GIT REPOSITORY STRUCTURE

```
git init sma-negeri-1
cd sma-negeri-1

Branches:
- main              # Production-ready
- develop           # Development
- feature/*         # Feature branches
- hotfix/*          # Bug fixes

.gitignore:
─────────
# Dependencies
node_modules/
vendor/
composer.lock

# Environment
.env
.env.local
.env.*.local

# Build
dist/
build/
.next/

# Cache
.cache/
tmp/
*.log

# IDE
.vscode/
.idea/
*.swp
*.swo

# OS
.DS_Store
Thumbs.db

# Sensitive
wp-config.php
database.yml

# Uploads (jika large)
wp-content/uploads/
public/uploads/

Commit Convention:
─────────────────
feat: Add new post creation feature
fix: Correct responsive design issue
docs: Update API documentation
style: Format code with Prettier
refactor: Reorganize component structure
test: Add unit tests for auth
chore: Update dependencies
ci: Setup GitHub Actions

Example:
git commit -m "feat: Add dark mode toggle in header"
git commit -m "fix: Resolve database connection timeout"
```

---

## VII. PERFORMANCE OPTIMIZATION

### Caching Strategy

```
Level 1: Browser Cache (Static Assets)
├── Cache images: 30 days
├── Cache CSS/JS: 30 days
├── Cache fonts: 1 year
└── Versioning: Use hash-based filenames

Level 2: CDN Cache (Cloudflare)
├── Purge cache: 12 hours
├── Cache rules for:
│   ├── /wp-content/* → 1 month
│   ├── /api/* → 5 minutes
│   ├── / → Never cache (dynamic)
│   └── /images/* → 1 month

Level 3: Server Cache (Redis/Memcached)
├── Post queries: 1 hour
├── Category listings: 12 hours
├── User sessions: 30 days
├── API responses: 5 minutes
└── Homepage: 30 minutes

Level 4: Database Cache
├── Query results cache
├── Prepared statements
└── Index optimization
```

### Image Optimization

```
Tools:
├── ImageMagick / GraphicsMagick
├── TinyPNG / ImageOptim
├── Next.js Image component
└── Sharp (Node.js)

Format:
├── Hero images: WebP + JPEG fallback
├── Thumbnails: WebP + JPEG, 200-300px
├── Gallery: WebP, 800-1200px
├── Mobile: 600-800px max width
└── Responsive sizes:
    ├── Mobile: 320px, 640px
    ├── Tablet: 768px, 1024px
    └── Desktop: 1200px, 1600px

Max file sizes:
├── Hero: < 200KB (compressed)
├── Thumbnail: < 50KB
├── Full size: < 500KB
└── Total homepage: < 3MB (semua assets)
```

### Lighthouse Score Targets

```
├── Performance: > 90
├── Accessibility: > 95
├── Best Practices: > 90
├── SEO: > 95
└── PWA: > 90

Test: https://pagespeed.web.dev
```

---

## VIII. MONITORING & LOGGING

### Application Monitoring

```
Tools:
├── Uptime Robot (uptime monitoring)
├── New Relic / Datadog (APM)
├── Sentry (error tracking)
├── LogRocket (user session tracking)
└── Google Analytics 4 (user analytics)

Metrics to Monitor:
├── Uptime: Target 99.5%+
├── Response time: < 200ms
├── Error rate: < 0.1%
├── CPU usage: < 70%
├── Memory usage: < 80%
├── Disk space: > 20% free
└── Database connections: < 80% max
```

### Logging

```
Log Levels:
├── ERROR: Critical issues
├── WARN: Potential problems
├── INFO: Important events
└── DEBUG: Development info

Log Files Location:
├── Application: /var/log/app/
├── PHP: /var/log/php/
├── Nginx: /var/log/nginx/
├── MySQL: /var/log/mysql/
└── System: /var/log/syslog

Retention:
├── Error logs: 30 days
├── Access logs: 7 days
├── Archived logs: 90 days
└── Database backups: 60 days
```

---

## IX. DEPLOYMENT CHECKLIST

### Pre-Deployment
- [ ] All tests passing
- [ ] Code review completed
- [ ] Security audit done
- [ ] Performance optimization verified
- [ ] Database migrations ready
- [ ] Environment variables configured
- [ ] SSL certificate valid
- [ ] Backup created
- [ ] Staging deployment success

### Deployment Steps (Production)
```bash
# 1. SSH to production server
ssh deploy@production.server.com

# 2. Pull latest code
cd /var/www/sma-negeri-1
git fetch origin
git checkout main
git pull origin main

# 3. Install dependencies
composer install --no-dev (Laravel)
npm install && npm run build (Next.js)

# 4. Run database migrations
php artisan migrate --force (Laravel)
npx prisma migrate deploy (Next.js)

# 5. Clear caches
php artisan cache:clear
php artisan config:cache
php artisan view:cache

# 6. Restart services
sudo systemctl restart php8.2-fpm
sudo systemctl restart nginx

# 7. Verify deployment
curl -I https://smaneegeri1.sch.id
```

### Post-Deployment
- [ ] Test all critical pages
- [ ] Verify API endpoints
- [ ] Check database integrity
- [ ] Monitor error logs
- [ ] Verify SSL certificate
- [ ] Test email notifications
- [ ] Check CDN cache
- [ ] Monitor uptime

---

**Development Guidelines Complete** ✅

Untuk bantuan teknis lebih lanjut, lihat dokumentasi framework pilihan:
- WordPress: https://developer.wordpress.org
- Laravel: https://laravel.com/docs
- Next.js: https://nextjs.org/docs
