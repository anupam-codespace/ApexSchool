# ⚡ QUICK DEPLOY TO VERCEL - 3 STEPS

Your Vercel Account: https://vercel.com/anupam-sahas-projects

## Option 1: Deploy via Vercel Dashboard (EASIEST - 2 Minutes)

### Step 1: Push to GitHub First
```bash
cd "/Users/anupamsaha/Desktop/Ergonomix Projects/ApexSchool"

# If you haven't created a GitHub repo yet, create one at github.com
# Then run:
git remote add origin https://github.com/YOUR_USERNAME/ApexSchool.git
git push -u origin main
```

### Step 2: Import to Vercel
1. Go to: https://vercel.com/anupam-sahas-projects
2. Click "Add New" → "Project"
3. Import your GitHub repository "ApexSchool"
4. Vercel auto-detects Next.js settings
5. Click "Deploy"
6. ✅ Done! Your site will be live in 2-3 minutes

---

## Option 2: Deploy via CLI (If Logged In)

```bash
cd "/Users/anupamsaha/Desktop/Ergonomix Projects/ApexSchool"

# Login if needed
vercel login

# Deploy to production
vercel --prod
```

---

## After Deployment

### 1. Add Custom Domain (apexalg.in)
- Go to your project in Vercel
- Settings → Domains
- Add `apexalg.in` and `www.apexalg.in`
- Configure DNS in Hostinger:
  - A record: @ → 76.76.21.21
  - CNAME: www → cname.vercel-dns.com

### 2. Add Environment Variable (For Form Submissions)
- Settings → Environment Variables
- Add: `GOOGLE_APPS_SCRIPT_URL` = (leave blank for now)
- After configuring Google Sheets, add the Apps Script URL

### 3. Test Your Live Website
- Visit your Vercel URL (shown after deployment)
- Check all pages load
- Test navigation
- Test mobile responsive
- Form will show "not configured" until Google Sheets is set up

---

## 🎯 Your Project is Ready

**Local Path**: `/Users/anupamsaha/Desktop/Ergonomix Projects/ApexSchool`

**What's Included**:
- ✅ Complete Next.js website (all code)
- ✅ All components working
- ✅ Responsive design
- ✅ Admission form with validation
- ✅ SEO setup
- ✅ Documentation

**You can see everything working once deployed to Vercel!**

The website will work perfectly without Google Sheets initially - the form will just show a message that the submission service needs configuration. You can configure that later following the DEPLOYMENT.md guide.
