# 🔑 ENVIRONMENT VARIABLES - QUICK REFERENCE

## ⚡ COPY-PASTE INTO VERCEL:

```
Variable Name              | Required | Where to Get It
---------------------------|----------|------------------
MONGO_URI                  | ✅ YES   | MongoDB Atlas
JWT_SECRET                 | ✅ YES   | Generate random 32+ chars
ADMIN_ID                   | ✅ YES   | Choose your username
ADMIN_PW                   | ✅ YES   | Choose strong password
API_KEY                    | ✅ YES   | Google Cloud Console
GOOGLE_CLIENT_ID           | ✅ YES   | Google Cloud Console (OAuth)
GOOGLE_CLIENT_SECRET       | ✅ YES   | Google Cloud Console (OAuth)
NEXT_PUBLIC_BASE_URL       | ✅ YES   | Your Vercel URL
```

---

## ⚠️ CRITICAL FIXES:

### ❌ WRONG:
```
CLIENT_ID=xxx              ← Missing "GOOGLE_" prefix!
ClIENT_SECRET=xxx          ← Wrong spelling!
```

### ✅ CORRECT:
```
GOOGLE_CLIENT_ID=xxx       ← Correct!
GOOGLE_CLIENT_SECRET=xxx   ← Correct!
```

---

## 🚀 QUICK SETUP:

1. **Go to Vercel:**
   - Dashboard → Your Project → Settings → Environment Variables

2. **Add these 8 variables:**
   ```
   MONGO_URI
   JWT_SECRET
   ADMIN_ID
   ADMIN_PW
   API_KEY
   GOOGLE_CLIENT_ID         ← Must have "GOOGLE_" prefix!
   GOOGLE_CLIENT_SECRET     ← Must have "GOOGLE_" prefix!
   NEXT_PUBLIC_BASE_URL
   ```

3. **Click "Save"**

4. **Redeploy:**
   - Deployments → Click "..." → Redeploy

---

## 📋 VALUES CHECKLIST:

- [ ] `MONGO_URI` - Starts with `mongodb+srv://` or `mongodb://`
- [ ] `JWT_SECRET` - At least 32 random characters
- [ ] `ADMIN_ID` - Simple username (e.g., "admin")
- [ ] `ADMIN_PW` - Strong password with symbols
- [ ] `API_KEY` - Starts with `AIza` (Google API key)
- [ ] `GOOGLE_CLIENT_ID` - Ends with `.apps.googleusercontent.com`
- [ ] `GOOGLE_CLIENT_SECRET` - Starts with `GOCSPX-`
- [ ] `NEXT_PUBLIC_BASE_URL` - Your full Vercel URL with `https://`

---

## 🎯 EXACT NAMES (Case-Sensitive):

```
✅ MONGO_URI                 (not mongo_uri or MongoURI)
✅ JWT_SECRET                (not jwt_secret or JwtSecret)
✅ ADMIN_ID                  (not admin_id or AdminId)
✅ ADMIN_PW                  (not admin_pw or AdminPw)
✅ API_KEY                   (not api_key or ApiKey)
✅ GOOGLE_CLIENT_ID          (not CLIENT_ID or client_id)
✅ GOOGLE_CLIENT_SECRET      (not CLIENT_SECRET or client_secret)
✅ NEXT_PUBLIC_BASE_URL      (not BASE_URL or base_url)
```

---

**All set! Deploy and enjoy your epic VL Drive! 🚀**

*Made by Perpelix for Veel Scenepacks - https://veelscp.com*
