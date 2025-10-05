# VL Drive - Quick Start Guide

## 🚀 Quick Setup (5 minutes)

### 1. Install Dependencies

```bash
npm install
```

### 2. Set Up MongoDB

**Option A: MongoDB Atlas (Recommended)**
1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free cluster
3. Click "Connect" → "Connect your application"
4. Copy the connection string

**Option B: Local MongoDB**
```bash
mongodb://localhost:27017/vldrive
```

### 3. Set Up Google Cloud Project

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project
3. Enable **Google Drive API**
4. Create credentials:

**API Key:**
- APIs & Services → Credentials → Create Credentials → API Key
- Copy the API key

**OAuth 2.0 Client ID:**
- Create Credentials → OAuth client ID → Web application
- Authorized redirect URIs: `http://localhost:3000/api/oauth/callback`
- Copy Client ID and Client Secret

### 4. Configure Environment Variables

Copy `.env.example` to `.env.local`:

```bash
cp .env.example .env.local
```

Edit `.env.local`:

```env
MONGO_URI=your_mongodb_connection_string_here
JWT_SECRET=any_random_string_32_chars_long
ADMIN_ID=admin
ADMIN_PW=your_secure_password
API_KEY=your_google_api_key
GOOGLE_CLIENT_ID=your_client_id.apps.googleusercontent.com
GOOGLE_CLIENT_SECRET=your_client_secret
NEXT_PUBLIC_BASE_URL=http://localhost:3000
```

**Generate JWT Secret:**
```bash
# On Mac/Linux
openssl rand -base64 32

# On Windows (PowerShell)
[Convert]::ToBase64String((1..32 | ForEach-Object { Get-Random -Minimum 0 -Maximum 256 }))
```

### 5. Run Development Server

```bash
npm run dev
```

Visit: http://localhost:3000

### 6. Login to Admin

1. Go to: http://localhost:3000/admin/login
2. Login with your ADMIN_ID and ADMIN_PW
3. Create your first file link!

## 📝 Usage

### Creating a File Link

1. Login to admin dashboard
2. Click "Create New"
3. Add title and description
4. Add file links (Google Drive URLs or any direct links)
5. Click "Create"
6. Copy the generated share URL
7. Share it with anyone!

### Example Drive URLs

All these formats work:
- `https://drive.google.com/file/d/FILE_ID/view`
- `https://drive.google.com/open?id=FILE_ID`
- `https://docs.google.com/document/d/FILE_ID/edit`

### Testing Downloads

1. Create a test file link with a public Google Drive file
2. Visit the share page
3. Click "Download" - should start direct download
4. Click "Copy to My Drive" - opens OAuth flow

## 🔧 Troubleshooting

### "Invalid credentials" on login
- Check ADMIN_ID and ADMIN_PW in `.env.local`
- Restart dev server after changing env vars

### "File not found" errors
- Ensure the Google Drive file is publicly accessible
- Check API_KEY is correct
- Verify Drive API is enabled in Google Cloud

### MongoDB connection errors
- Check MONGO_URI format
- Ensure IP is whitelisted in MongoDB Atlas
- Test connection string in MongoDB Compass

### OAuth not working
- Verify redirect URI matches exactly in Google Cloud Console
- Check GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET
- Ensure NEXT_PUBLIC_BASE_URL is correct

## 🚀 Deploying to Vercel

### Quick Deploy

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

### Manual Steps

1. Push code to GitHub
2. Import repository in Vercel
3. Add environment variables (same as `.env.local`)
4. Update these values:
   - `NEXT_PUBLIC_BASE_URL` → your Vercel URL
   - Update OAuth redirect URI in Google Cloud Console
5. Deploy!

### Post-Deploy

1. Go to your-domain.vercel.app/admin/login
2. Login and start creating links
3. Share with the world! 🎉

## 📚 Next Steps

- Customize the theme in `tailwind.config.ts`
- Add more file metadata fields
- Implement analytics dashboard
- Add user management
- Set up custom domain

## 🆘 Need Help?

- Check the main [README.md](./README.md) for detailed docs
- Review API endpoints documentation
- Check Google Drive API quotas and limits

## 🎯 Pro Tips

1. **File Permissions**: Only publicly accessible Drive files work with API key
2. **Rate Limits**: Default is 50 downloads per 15 min per IP
3. **Caching**: Metadata cached for 5 minutes
4. **Tokens**: Download tokens expire in 15 minutes
5. **Security**: Never commit `.env.local` to git

Happy sharing! 🚀
