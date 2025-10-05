# VL Drive - Project Summary

## 🎯 Project Overview

**VL Drive** is a modern, dark-themed file sharing service built with Next.js 15 that provides direct downloads from Google Drive and other services, bypassing preview pages and delivering a seamless user experience.

**Made By:** Perpelix

## ✨ Key Features Implemented

### 1. **Landing Page**
- Dark gradient background with animations
- Smooth fade-in and slide-up effects
- Feature showcase cards
- Floating particle animations
- Responsive design

### 2. **Admin System**
- Secure JWT-based authentication
- Protected routes with middleware
- Admin login page
- Full dashboard with analytics
- Create/manage file links
- View statistics (views, files, links)

### 3. **File Indexing System**
- Paste Google Drive or any URL
- Automatic Drive file ID extraction
- Generate unique shareable URLs
- MongoDB storage with metadata
- Support for multiple files per link

### 4. **Download Proxy**
- Server-side file streaming
- Ephemeral JWT tokens (15-minute expiry)
- Support for Google Workspace files (auto-export)
- Proper Content-Type and Content-Disposition headers
- Range request support for resumable downloads
- CDN-ready with cache headers

### 5. **Google Drive Integration**
- Metadata resolution (name, size, MIME type)
- File permission checking
- Direct content endpoints
- Export for Workspace files (Docs → PDF, Sheets → XLSX, etc.)
- Thumbnail support

### 6. **OAuth Flow**
- Google OAuth 2.0 integration
- Copy files to user's Drive
- Token management with refresh
- Secure cookie storage

### 7. **Rate Limiting**
- MongoDB-based rate limiting
- Per-endpoint configurations
- IP-based tracking
- 50 downloads per 15 minutes (configurable)
- 100 metadata requests per 15 minutes

### 8. **Security**
- JWT session management
- HTTP-only cookies
- CSRF protection
- Input validation
- Rate limiting
- Permission checks
- One-time download tokens

## 📁 Project Structure

```
VLDrive/
├── app/
│   ├── admin/
│   │   ├── login/page.tsx        # Admin login page
│   │   └── page.tsx               # Admin dashboard
│   ├── api/
│   │   ├── auth/
│   │   │   ├── login/route.ts     # Admin authentication
│   │   │   ├── logout/route.ts    # Logout handler
│   │   │   └── verify/route.ts    # Session verification
│   │   ├── files/
│   │   │   ├── [id]/route.ts      # Get/delete file link
│   │   │   ├── create/route.ts    # Create file link
│   │   │   ├── list/route.ts      # List all links (admin)
│   │   │   └── metadata/route.ts  # Fetch Drive metadata
│   │   ├── download/route.ts      # Download proxy endpoint
│   │   └── oauth/
│   │       ├── authorize/route.ts # OAuth URL generation
│   │       ├── callback/route.ts  # OAuth callback handler
│   │       └── copy/route.ts      # Copy to Drive
│   ├── share/[id]/page.tsx        # Public share page
│   ├── globals.css                # Global styles
│   ├── layout.tsx                 # Root layout
│   └── page.tsx                   # Landing page
├── lib/
│   ├── db/
│   │   ├── models/
│   │   │   ├── FileLink.ts        # File link schema
│   │   │   ├── DownloadToken.ts   # Download token schema
│   │   │   └── RateLimit.ts       # Rate limit schema
│   │   └── mongodb.ts             # Database connection
│   ├── google/
│   │   ├── drive.ts               # Drive API utilities
│   │   └── oauth.ts               # OAuth utilities
│   └── utils/
│       ├── jwt.ts                 # JWT token utilities
│       ├── auth.ts                # Authentication utilities
│       ├── helpers.ts             # Helper functions
│       └── rateLimit.ts           # Rate limiting logic
├── middleware.ts                  # Next.js middleware (route protection)
├── tailwind.config.ts             # Tailwind configuration
├── next.config.js                 # Next.js configuration
├── vercel.json                    # Vercel deployment config
├── .env.local                     # Environment variables (not in git)
├── .env.example                   # Example env file
├── README.md                      # Main documentation
├── QUICKSTART.md                  # Quick start guide
├── DEPLOYMENT.md                  # Deployment guide
└── package.json                   # Dependencies
```

## 🔧 Technology Stack

### Frontend
- **Next.js 15** - React framework with App Router
- **React 19** - UI library
- **TypeScript** - Type safety
- **Tailwind CSS 4** - Styling

### Backend
- **Next.js API Routes** - Serverless functions
- **MongoDB** - Database (via Mongoose)
- **Google Drive API** - File operations
- **Google OAuth 2.0** - User authentication

### Authentication & Security
- **Jose** - JWT handling
- **bcryptjs** - Password hashing
- **HTTP-only cookies** - Session storage

### APIs
- **googleapis** - Google Drive API client
- **@google-cloud/local-auth** - OAuth flow

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- MongoDB (Atlas or local)
- Google Cloud Project with Drive API

### Quick Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure environment:**
   ```bash
   cp .env.example .env.local
   # Edit .env.local with your credentials
   ```

3. **Run development server:**
   ```bash
   npm run dev
   ```

4. **Build for production:**
   ```bash
   npm run build
   npm start
   ```

See [QUICKSTART.md](./QUICKSTART.md) for detailed setup instructions.

## 📊 API Endpoints

### Authentication
- `POST /api/auth/login` - Admin login
- `POST /api/auth/logout` - Logout
- `GET /api/auth/verify` - Verify session

### File Management
- `POST /api/files/create` - Create file link (admin)
- `GET /api/files/list` - List all links (admin)
- `GET /api/files/[id]` - Get file link
- `DELETE /api/files/[id]` - Delete link (admin)
- `POST /api/files/metadata` - Fetch Drive metadata

### Downloads
- `GET /api/download?fileId={id}&t={token}` - Download file

### OAuth
- `GET /api/oauth/authorize` - Get OAuth URL
- `GET /api/oauth/callback` - OAuth callback
- `POST /api/oauth/copy` - Copy to Drive

## 🎨 Design Features

### Landing Page
- Gradient background (gray-900 → black)
- Animated header with fade-in
- Feature cards with hover effects
- Floating particle background
- Responsive grid layout

### Admin Dashboard
- Statistics overview
- File link management table
- Create modal with dynamic fields
- Copy link functionality
- Delete confirmation

### Share Page
- File cards with metadata
- Download buttons
- Copy to Drive integration
- View counter
- Thumbnail support

## 🔐 Security Implementation

1. **Authentication:**
   - JWT tokens with 7-day expiry
   - HTTP-only cookies
   - Middleware route protection

2. **Authorization:**
   - Admin-only endpoints
   - Token verification
   - Permission checks

3. **Rate Limiting:**
   - IP-based tracking
   - Configurable limits
   - MongoDB storage

4. **Download Security:**
   - One-time tokens
   - 15-minute expiry
   - File permission validation

## 📦 Database Models

### FileLink
- `uniqueId` - Unique identifier (8 chars)
- `title` - Link title
- `description` - Optional description
- `links` - Array of file objects
- `views` - View counter
- `createdAt/updatedAt` - Timestamps

### DownloadToken
- `token` - JWT token
- `fileId` - Associated file ID
- `expiresAt` - Expiration time
- `used` - Usage flag

### RateLimit
- `identifier` - IP address
- `endpoint` - API endpoint
- `count` - Request count
- `resetAt` - Reset timestamp

## 🌐 Deployment

### Vercel (Recommended)
1. Push to GitHub
2. Import in Vercel
3. Add environment variables
4. Deploy

See [DEPLOYMENT.md](./DEPLOYMENT.md) for complete guide.

## 📈 Performance Optimizations

- **Metadata Caching:** 5-minute CDN cache
- **Download Caching:** 1-hour edge cache
- **Database Indexing:** All lookup fields indexed
- **Serverless Functions:** Edge-optimized
- **Streaming Downloads:** No memory buffering

## 🔄 Workflow

### Admin Flow
1. Login → Dashboard
2. Create New Link
3. Add files (Drive URLs or direct links)
4. Generate unique URL
5. Share with users

### User Flow
1. Visit share URL
2. View file metadata
3. Download directly (or copy to Drive)
4. Seamless, no preview pages

## 📝 Environment Variables

```env
MONGO_URI=              # MongoDB connection string
JWT_SECRET=             # Random secret for JWT
ADMIN_ID=               # Admin username
ADMIN_PW=               # Admin password
API_KEY=                # Google Drive API key
GOOGLE_CLIENT_ID=       # OAuth client ID
GOOGLE_CLIENT_SECRET=   # OAuth client secret
NEXT_PUBLIC_BASE_URL=   # Application URL
```

## 🎯 Features Explained

### Direct Downloads
Instead of redirecting to Google's preview page, VL Drive:
1. Resolves file ID from Drive URL
2. Fetches metadata via Drive API
3. Generates one-time download token
4. Proxies file content through server
5. Delivers with proper headers

### Token Security
- Download URLs include ephemeral JWT tokens
- Tokens expire in 15 minutes
- Tied to specific file IDs
- Prevents direct API key exposure

### Copy to Drive
- OAuth flow for user authorization
- Server-side file copy
- No download/upload needed
- Direct Drive-to-Drive transfer

## ✅ Build Status

- ✅ TypeScript compilation successful
- ✅ Next.js build successful
- ✅ All routes generated
- ✅ No build errors
- ✅ Production ready

## 📄 Documentation

- [README.md](./README.md) - Main documentation
- [QUICKSTART.md](./QUICKSTART.md) - Quick start guide
- [DEPLOYMENT.md](./DEPLOYMENT.md) - Deployment guide
- [PROJECT_SUMMARY.md](./PROJECT_SUMMARY.md) - This file

## 🎉 What's Next?

Potential enhancements:
- User registration system
- File upload functionality
- Analytics dashboard
- Custom branding
- Folder support
- Bulk operations
- API rate limit dashboard
- Email notifications
- Custom domains per link

## 📞 Support

For issues or questions:
1. Check documentation
2. Review error logs
3. Verify environment variables
4. Test locally first

## 🏆 Credits

**VL Drive** - Made by Perpelix

Built with ❤️ using Next.js, TypeScript, and Tailwind CSS.

---

**Status:** ✅ Production Ready
**Version:** 1.0.0
**Last Updated:** October 2025
