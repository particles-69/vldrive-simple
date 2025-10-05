# Vercel Environment Variables Setup

## ✅ Environment Variables to Add in Vercel

When deploying to Vercel, add these environment variables in your project settings:

### Database & Authentication

```
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_random_jwt_secret_32_chars_minimum
ADMIN_ID=admin
ADMIN_PW=your_secure_admin_password
```

### Google Drive API

```
API_KEY=your_google_drive_api_key
GOOGLE_CLIENT_ID=your_client_id.apps.googleusercontent.com
GOOGLE_CLIENT_SECRET=your_google_client_secret
```

### Application URL

```
NEXT_PUBLIC_BASE_URL=https://your-project.vercel.app
```

**Important:** After first deployment, update `NEXT_PUBLIC_BASE_URL` with your actual Vercel URL.

## ⚠️ Important Notes

1. **Typo Check**: You mentioned "ClIENT_SECRET" - make sure it's `GOOGLE_CLIENT_SECRET` (all caps)
2. **CLIENT_ID**: Should be `GOOGLE_CLIENT_ID` (not just CLIENT_ID)

## Post-Deployment Steps

After deploying to Vercel:

1. **Get your Vercel URL**
   - Example: `https://vl-drive.vercel.app`

2. **Update Environment Variable**
   - In Vercel dashboard → Settings → Environment Variables
   - Update `NEXT_PUBLIC_BASE_URL` to your Vercel URL
   - Redeploy

3. **Update Google OAuth Settings**
   - Go to [Google Cloud Console](https://console.cloud.google.com/)
   - APIs & Services → Credentials
   - Edit OAuth 2.0 Client ID
   - Add to Authorized redirect URIs:
     ```
     https://your-project.vercel.app/api/oauth/callback
     ```
   - Save changes

4. **Test Your Deployment**
   - Visit your Vercel URL
   - Go to `/admin/login`
   - Login with ADMIN_ID and ADMIN_PW
   - Create a test file link
   - Verify downloads work

## 🔍 Troubleshooting

### If login doesn't work:
- Verify ADMIN_ID and ADMIN_PW are correct
- Check that JWT_SECRET is set (minimum 32 characters)

### If file downloads fail:
- Verify API_KEY is correct
- Check that Google Drive API is enabled
- Ensure files are publicly accessible

### If OAuth doesn't work:
- Verify redirect URI matches exactly
- Check GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET
- Ensure NEXT_PUBLIC_BASE_URL is correct

## ✨ Quick Checklist

- [ ] All environment variables added to Vercel
- [ ] Deployed successfully
- [ ] Updated NEXT_PUBLIC_BASE_URL with actual Vercel URL
- [ ] Redeployed after URL update
- [ ] Updated Google OAuth redirect URI
- [ ] Tested admin login
- [ ] Tested file link creation
- [ ] Tested file downloads

## 🎉 You're Ready!

Once all steps are complete, your VL Drive instance will be live and ready to share!
