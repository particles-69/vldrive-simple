# VL Drive

A dark-themed, animated file sharing service built with Next.js that provides direct downloads from Google Drive and other services.

## Features

- 🚀 **Direct Downloads** - Bypass Google Drive preview pages with server-side download proxying
- 🔒 **Secure** - JWT-based authentication, token-based downloads, and rate limiting
- 📁 **Google Drive Integration** - Automatic file metadata resolution and direct download URLs
- 🔄 **Copy to Drive** - One-click copy files to your Google Drive via OAuth
- 🎨 **Dark UI** - Beautiful dark theme with smooth animations
- ⚡ **Fast** - Serverless architecture with edge caching support
- 📊 **Admin Dashboard** - Easy management of file links and analytics

## Architecture

### Core Components

1. **Admin System**
   - JWT-based authentication
   - Protected admin routes with middleware
   - Dashboard for creating and managing file links

2. **File Indexing**
   - Create indexed pages by pasting Drive/service links
   - Automatic Drive file ID extraction
   - MongoDB storage with unique URL generation

3. **Download Proxy**
   - Server-side file streaming
   - One-time ephemeral JWT tokens
   - Support for Range requests
   - Automatic Google Workspace file export

4. **Google Drive API**
   - Metadata resolution (name, size, MIME type)
   - Public access checking
   - Direct content endpoints
   - OAuth flow for copy-to-Drive

5. **Rate Limiting**
   - MongoDB-based rate limiting
   - Per-endpoint configurations
   - IP-based tracking

## Setup

### Prerequisites

- Node.js 18+
- MongoDB database
- Google Cloud Project with Drive API enabled

### Environment Variables

Create a `.env.local` file:

```env
# MongoDB
MONGO_URI=your_mongodb_connection_string

# JWT Secret
JWT_SECRET=your_random_secret_key

# Admin Credentials
ADMIN_ID=admin
ADMIN_PW=your_secure_password

# Google Drive API
API_KEY=your_google_api_key
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret

# App URL
NEXT_PUBLIC_BASE_URL=http://localhost:3000
```

### Google Cloud Setup

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select existing
3. Enable Google Drive API
4. Create credentials:
   - **API Key** for Drive API access
   - **OAuth 2.0 Client ID** for user authentication
5. Add authorized redirect URI: `http://localhost:3000/api/oauth/callback`

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

## Deployment to Vercel

1. Push code to GitHub
2. Import repository in Vercel
3. Add environment variables in Vercel project settings
4. Update `NEXT_PUBLIC_BASE_URL` to your Vercel domain
5. Update Google OAuth redirect URI to `https://yourdomain.vercel.app/api/oauth/callback`
6. Deploy

## Usage

### Admin Flow

1. Navigate to `/admin/login`
2. Login with ADMIN_ID and ADMIN_PW
3. Create new file link by clicking "Create New"
4. Add title, description, and file URLs (Drive links or direct URLs)
5. Copy generated share URL

### User Flow

1. Visit share URL (`/share/{uniqueId}`)
2. View file information and metadata
3. Click "Download" for direct download
4. Or click "Copy to My Drive" to save to personal Drive

### API Endpoints

- `POST /api/auth/login` - Admin login
- `POST /api/auth/logout` - Admin logout
- `GET /api/auth/verify` - Verify admin session
- `POST /api/files/create` - Create file link (admin only)
- `GET /api/files/list` - List all file links (admin only)
- `GET /api/files/{id}` - Get file link by ID
- `DELETE /api/files/{id}` - Delete file link (admin only)
- `POST /api/files/metadata` - Fetch Drive file metadata
- `GET /api/download` - Download file with token
- `GET /api/oauth/authorize` - Get OAuth URL
- `GET /api/oauth/callback` - OAuth callback handler
- `POST /api/oauth/copy` - Copy file to user's Drive

## Features Explained

### Direct Downloads

The system resolves Google Drive links to canonical file IDs, fetches metadata via the Drive API, and either:
- Returns Google's direct content endpoint for public files
- Proxies the file through our server with proper headers

### Token Security

Download URLs use ephemeral JWT tokens that:
- Expire after 15 minutes
- Are tied to specific file IDs
- Prevent direct API key exposure

### Rate Limiting

Configurable rate limits per endpoint:
- Download endpoint: 50 requests per 15 minutes
- Metadata endpoint: 100 requests per 15 minutes

### Caching

- Metadata cached for 5 minutes
- Download responses cached at CDN edge (1 hour)

## File Structure

```
VLDrive/
├── app/
│   ├── api/
│   │   ├── auth/         # Authentication endpoints
│   │   ├── files/        # File management endpoints
│   │   ├── download/     # Download proxy
│   │   └── oauth/        # Google OAuth
│   ├── admin/            # Admin pages
│   ├── share/[id]/       # Public share pages
│   ├── globals.css       # Global styles
│   ├── layout.tsx        # Root layout
│   └── page.tsx          # Landing page
├── lib/
│   ├── db/
│   │   ├── models/       # Mongoose models
│   │   └── mongodb.ts    # Database connection
│   ├── google/
│   │   ├── drive.ts      # Drive API utilities
│   │   └── oauth.ts      # OAuth utilities
│   └── utils/
│       ├── jwt.ts        # JWT utilities
│       ├── auth.ts       # Auth utilities
│       ├── helpers.ts    # Helper functions
│       └── rateLimit.ts  # Rate limiting
├── middleware.ts         # Next.js middleware
└── package.json
```

## Security Considerations

- Admin credentials stored in environment variables
- JWT tokens for session management
- HTTP-only cookies for token storage
- Rate limiting to prevent abuse
- File permission checks before downloads
- One-time download tokens
- CORS and CSRF protection

## License

ISC

## Credits

Made by Perpelix
