# 🚀 VERCEL DEPLOYMENT GUIDE - VL DRIVE

## ⚠️ CRITICAL: Environment Variables Required

You **MUST** add these EXACT environment variables in Vercel:

### 📋 Copy & Paste These Into Vercel:

Go to: **Vercel Dashboard → Your Project → Settings → Environment Variables**

```
MONGO_URI
JWT_SECRET
ADMIN_ID
ADMIN_PW
API_KEY
GOOGLE_CLIENT_ID
GOOGLE_CLIENT_SECRET
NEXT_PUBLIC_BASE_URL
```

---

## 🔑 STEP-BY-STEP SETUP:

### 1️⃣ MONGO_URI
**What:** MongoDB connection string

**Get it:**
1. Go to [MongoDB Atlas](https://cloud.mongodb.com)
2. Create a free cluster
3. Click "Connect" → "Connect your application"
4. Copy the connection string

**Example:**
```
mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/vldrive?retryWrites=true&w=majority
```

**Add in Vercel:**
- Name: `MONGO_URI`
- Value: (paste your MongoDB connection string)
- Environment: Production, Preview, Development

---

### 2️⃣ JWT_SECRET
**What:** Secret key for JWT tokens

**Generate:**
Run this in PowerShell:
```powershell
[Convert]::ToBase64String((1..32 | ForEach-Object { Get-Random -Minimum 0 -Maximum 256 }))
```

Or use any random 32+ character string

**Example:**
```
dGhpc2lzYXZlcnlzZWNyZXRrZXl0aGF0aXNsb25n
```

**Add in Vercel:**
- Name: `JWT_SECRET`
- Value: (paste your generated secret)
- Environment: Production, Preview, Development

---

### 3️⃣ ADMIN_ID
**What:** Your admin username

**Example:**
```
admin
```

**Add in Vercel:**
- Name: `ADMIN_ID`
- Value: `admin` (or whatever you want)
- Environment: Production, Preview, Development

---

### 4️⃣ ADMIN_PW
**What:** Your admin password

**Example:**
```
MySecurePassword123!
```

**⚠️ Make it strong!**

**Add in Vercel:**
- Name: `ADMIN_PW`
- Value: (your secure password)
- Environment: Production, Preview, Development

---

### 5️⃣ API_KEY
**What:** Google Drive API Key

**Get it:**
1. Go to [Google Cloud Console](https://console.cloud.google.com)
2. Create a new project (or select existing)
3. Enable "Google Drive API"
4. Go to: APIs & Services → Credentials
5. Click: "Create Credentials" → "API Key"
6. Copy the API key

**Example:**
```
AIzaSyDxxxxxxxxxxxxxxxxxxxxxxxxxxx
```

**Add in Vercel:**
- Name: `API_KEY`
- Value: (paste your Google API key)
- Environment: Production, Preview, Development

---

### 6️⃣ GOOGLE_CLIENT_ID
**What:** OAuth 2.0 Client ID

**Get it:**
1. In Google Cloud Console
2. APIs & Services → Credentials
3. Click: "Create Credentials" → "OAuth client ID"
4. Application type: "Web application"
5. Add Authorized redirect URI: `https://your-app.vercel.app/api/oauth/callback`
6. Copy the Client ID

**Example:**
```
123456789-abcdefghijklmnop.apps.googleusercontent.com
```

**⚠️ IMPORTANT:** The correct variable name is `GOOGLE_CLIENT_ID` (NOT `CLIENT_ID`)

**Add in Vercel:**
- Name: `GOOGLE_CLIENT_ID`
- Value: (paste your Client ID)
- Environment: Production, Preview, Development

---

### 7️⃣ GOOGLE_CLIENT_SECRET
**What:** OAuth 2.0 Client Secret

**Get it:**
- Same place as Client ID above
- Copy the Client Secret shown

**Example:**
```
GOCSPX-xxxxxxxxxxxxxxxxxxxxxx
```

**⚠️ IMPORTANT:** The correct variable name is `GOOGLE_CLIENT_SECRET` (NOT `ClIENT_SECRET`)

**Add in Vercel:**
- Name: `GOOGLE_CLIENT_SECRET`
- Value: (paste your Client Secret)
- Environment: Production, Preview, Development

---

### 8️⃣ NEXT_PUBLIC_BASE_URL
**What:** Your Vercel app URL

**For first deployment, use placeholder:**
```
https://vldrive.vercel.app
```

**After deployment:**
1. Get your actual Vercel URL (e.g., `https://vl-drive-abc123.vercel.app`)
2. Update this variable with the real URL
3. Redeploy

**Add in Vercel:**
- Name: `NEXT_PUBLIC_BASE_URL`
- Value: `https://your-actual-url.vercel.app`
- Environment: Production, Preview, Development

---

## ✅ VERIFICATION CHECKLIST:

After adding ALL variables:

- [ ] MONGO_URI - MongoDB connection string
- [ ] JWT_SECRET - Random 32+ character secret
- [ ] ADMIN_ID - Your admin username
- [ ] ADMIN_PW - Your admin password
- [ ] API_KEY - Google Drive API key
- [ ] GOOGLE_CLIENT_ID - OAuth Client ID (with "GOOGLE_" prefix!)
- [ ] GOOGLE_CLIENT_SECRET - OAuth Client Secret (with "GOOGLE_" prefix!)
- [ ] NEXT_PUBLIC_BASE_URL - Your Vercel URL

---

## 🚀 DEPLOY:

1. Push to GitHub ✅ (Already done!)
2. Add ALL 8 environment variables in Vercel
3. Click "Deploy" or trigger redeploy
4. Wait 2-3 minutes
5. Test your deployment!

---

## 🧪 TEST YOUR DEPLOYMENT:

1. **Homepage:** Visit `https://your-app.vercel.app`
   - Should show epic animated landing page

2. **Admin Login:** Go to `/admin/login`
   - Login with your ADMIN_ID and ADMIN_PW
   - Should redirect to dashboard

3. **Create Link:** In dashboard
   - Click "Create New"
   - Add a Google Drive file link
   - Generate share URL

4. **Test Download:** Visit share URL
   - Should show file info
   - Click download
   - File should download directly

---

## ❌ COMMON MISTAKES:

1. ❌ Using `CLIENT_ID` instead of `GOOGLE_CLIENT_ID`
2. ❌ Using `ClIENT_SECRET` instead of `GOOGLE_CLIENT_SECRET`
3. ❌ Forgetting to add all 8 variables
4. ❌ Not redeploying after adding variables
5. ❌ Using wrong MongoDB connection string format
6. ❌ Weak admin password

---

## 🆘 TROUBLESHOOTING:

### "Invalid credentials" on login:
- Check ADMIN_ID and ADMIN_PW are set correctly
- Redeploy after adding env vars

### Downloads give 404:
- Check API_KEY is valid
- Ensure Google Drive API is enabled
- Verify file is publicly accessible

### OAuth errors:
- Check GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET
- Verify redirect URI in Google Console matches your Vercel URL
- Must be: `https://your-url.vercel.app/api/oauth/callback`

### MongoDB connection fails:
- Check MONGO_URI format
- Whitelist all IPs (0.0.0.0/0) in MongoDB Atlas
- Verify database user credentials

---

## 📝 FINAL NOTES:

- All variable names are **CASE SENSITIVE**
- Don't commit `.env.local` to Git (it's in `.gitignore`)
- JWT_SECRET should be different in production
- Use strong ADMIN_PW
- Keep GOOGLE_CLIENT_SECRET secret!

---

**Made by Perpelix for Veel Scenepacks**
🌐 https://veelscp.com

---

## 🎉 DONE!

Your VL Drive is ready to deploy with the most epic UI ever created! 🚀
