# VL Drive - Deployment Guide

## Pre-Deployment Checklist

- [ ] MongoDB database ready (MongoDB Atlas or self-hosted)
- [ ] Google Cloud Project with Drive API enabled
- [ ] API Key and OAuth credentials created
- [ ] Environment variables ready
- [ ] Code tested locally

## Deploy to Vercel (Recommended)

### Step 1: Prepare Repository

```bash
# Initialize git if not already done
git init
git add .
git commit -m "Initial commit"

# Push to GitHub
git remote add origin https://github.com/yourusername/vldrive.git
git push -u origin main
```

### Step 2: Import to Vercel

1. Go to [Vercel Dashboard](https://vercel.com/new)
2. Click "Import Project"
3. Import your GitHub repository
4. Select the repository

### Step 3: Configure Environment Variables

Add these in Vercel project settings:

```env
MONGO_URI=your_mongodb_uri
JWT_SECRET=your_jwt_secret
ADMIN_ID=admin
ADMIN_PW=your_admin_password
API_KEY=your_google_api_key
GOOGLE_CLIENT_ID=your_client_id.apps.googleusercontent.com
GOOGLE_CLIENT_SECRET=your_client_secret
NEXT_PUBLIC_BASE_URL=https://your-project.vercel.app
```

### Step 4: Update Google OAuth Settings

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Navigate to APIs & Services → Credentials
3. Edit your OAuth 2.0 Client ID
4. Add authorized redirect URI:
   ```
   https://your-project.vercel.app/api/oauth/callback
   ```

### Step 5: Deploy

1. Click "Deploy" in Vercel
2. Wait for build to complete
3. Visit your deployment URL
4. Test admin login at `/admin/login`

## Deploy to Other Platforms

### Railway

1. Install Railway CLI: `npm i -g @railway/cli`
2. Login: `railway login`
3. Create project: `railway init`
4. Add environment variables: `railway variables set KEY=value`
5. Deploy: `railway up`

### Render

1. Create new Web Service
2. Connect repository
3. Build Command: `npm install && npm run build`
4. Start Command: `npm start`
5. Add environment variables in dashboard
6. Deploy

### DigitalOcean App Platform

1. Create new app
2. Connect GitHub repository
3. Set build command: `npm run build`
4. Set run command: `npm start`
5. Add environment variables
6. Deploy

## Environment-Specific Configuration

### Production

```env
NODE_ENV=production
NEXT_PUBLIC_BASE_URL=https://yourdomain.com
```

### Staging

```env
NODE_ENV=staging
NEXT_PUBLIC_BASE_URL=https://staging.yourdomain.com
```

## Post-Deployment

### 1. Verify Deployment

- [ ] Visit homepage
- [ ] Login to admin panel
- [ ] Create a test file link
- [ ] Test download functionality
- [ ] Test OAuth flow

### 2. Configure Custom Domain (Optional)

**Vercel:**
1. Go to Project Settings → Domains
2. Add your custom domain
3. Update DNS records as instructed
4. Update `NEXT_PUBLIC_BASE_URL`
5. Update Google OAuth redirect URI

### 3. Enable Analytics

**Vercel Analytics:**
```bash
npm install @vercel/analytics
```

Add to `app/layout.tsx`:
```tsx
import { Analytics } from '@vercel/analytics/react'

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
```

### 4. Set Up Monitoring

- Enable Vercel monitoring
- Set up error tracking (Sentry)
- Configure uptime monitoring

## Troubleshooting

### Build Fails

**Issue:** TypeScript errors
```bash
# Run locally first
npm run build

# Fix type errors
npm run lint
```

**Issue:** Missing environment variables
- Verify all required env vars are set
- Check for typos in variable names

### Runtime Errors

**Issue:** MongoDB connection fails
- Verify MONGO_URI is correct
- Check IP whitelist in MongoDB Atlas
- Ensure network access is configured

**Issue:** Google Drive API errors
- Verify API key is valid
- Check if Drive API is enabled
- Verify OAuth credentials

### OAuth Not Working

**Issue:** Redirect URI mismatch
- Update redirect URI in Google Cloud Console
- Ensure it matches exactly: `https://yourdomain.com/api/oauth/callback`
- No trailing slashes

**Issue:** CORS errors
- Verify NEXT_PUBLIC_BASE_URL is set correctly
- Check Google Cloud Console authorized domains

## Performance Optimization

### 1. Enable Edge Caching

Already configured in `app/api/files/metadata/route.ts`:
```typescript
headers: {
  'Cache-Control': 'public, max-age=300',
}
```

### 2. Database Indexing

Indexes are already set in models:
- `FileLink.uniqueId` (unique index)
- `RateLimit.identifier + endpoint` (compound index)

### 3. Rate Limiting

Adjust rate limits in API routes:
```typescript
const rateLimit = await checkRateLimit(request, '/api/download', {
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 50, // Adjust this
})
```

### 4. Serverless Function Timeout

Configured in `vercel.json`:
```json
{
  "functions": {
    "app/api/**/*.ts": {
      "maxDuration": 60
    }
  }
}
```

## Scaling Considerations

### Database
- Use MongoDB Atlas M10+ for production
- Enable auto-scaling
- Set up read replicas

### API Quotas
- Monitor Google Drive API usage
- Request quota increases if needed
- Implement retry logic with exponential backoff

### CDN
- Vercel automatically uses edge network
- Consider Cloudflare for additional caching

## Security Best Practices

- [ ] Use strong admin password
- [ ] Rotate JWT secret regularly
- [ ] Enable 2FA on Google Cloud
- [ ] Monitor API usage
- [ ] Set up rate limiting
- [ ] Use HTTPS only
- [ ] Regular security audits

## Backup & Recovery

### Database Backup

**MongoDB Atlas:**
1. Enable continuous backups
2. Configure backup schedule
3. Test restore process

**Manual Backup:**
```bash
mongodump --uri="your_mongo_uri" --out=./backup
```

### Code Backup
- Keep code in version control
- Tag releases: `git tag v1.0.0`
- Maintain changelog

## Maintenance

### Updates

```bash
# Update dependencies
npm update

# Check for vulnerabilities
npm audit

# Fix vulnerabilities
npm audit fix
```

### Monitoring

- Check Vercel analytics weekly
- Review error logs
- Monitor API quotas
- Track user growth

## Support

For issues:
1. Check logs in Vercel dashboard
2. Review MongoDB Atlas logs
3. Check Google Cloud Console logs
4. Verify environment variables
5. Test locally with same configuration

## Rollback

If deployment fails:

**Vercel:**
1. Go to Deployments tab
2. Find previous working deployment
3. Click "Promote to Production"

**Manual:**
```bash
git revert HEAD
git push
```

---

**Congratulations!** Your VL Drive instance is now deployed! 🎉
