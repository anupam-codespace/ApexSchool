# Apex Public Central School Website

Premium, production-ready school website built with Next.js, TypeScript, Tailwind CSS, and shadcn/ui.

## 🚀 Features

- **Professional Design**: Premium educational branding with sophisticated visual identity
- **Responsive**: Mobile-first design that works perfectly across all devices
- **Dynamic Hero Carousel**: Engaging 5-slide carousel with smooth transitions
- **Admission Form**: Validated form with Google Sheets integration
- **SEO Optimized**: Complete metadata, sitemap, robots.txt, and Open Graph tags
- **Accessibility**: WCAG compliant with keyboard navigation and screen reader support
- **Performance**: Optimized images, fonts, and code splitting
- **TypeScript**: Full type safety throughout the codebase

## 📋 Prerequisites

- Node.js 18.x or higher
- npm or yarn
- Google account (for form submissions)

## 🛠️ Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd ApexSchool
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   ```bash
   cp .env.local.example .env.local
   ```

4. **Run development server**
   ```bash
   npm run dev
   ```

5. Open [http://localhost:3000](http://localhost:3000)

## 📝 Google Sheets Integration Setup

### Step 1: Create Google Sheet

1. Create a new Google Sheet named: **"Apex Public Central School - Admission Enquiries"**
2. Set up columns (Row 1 headers):
   - Enquiry ID
   - Submission Date
   - Parent Name
   - Contact Number
   - Email
   - Child Name
   - Class Applied
   - Academic Session
   - Additional Message
   - Enquiry Status

### Step 2: Add Data Validation for Status Column

1. Select the entire "Enquiry Status" column (Column J)
2. Go to Data → Data validation
3. Criteria: List of items
4. Add: `Confirmed, On Hold, Rejected`
5. Check "Show dropdown list in cell"
6. Save

### Step 3: Add Conditional Formatting

1. Select "Enquiry Status" column
2. Format → Conditional formatting
3. Rule 1: **Text is exactly "Confirmed"** → Green background
4. Rule 2: **Text is exactly "On Hold"** → Yellow/Orange background
5. Rule 3: **Text is exactly "Rejected"** → Red background

### Step 4: Create Google Apps Script

1. In your Google Sheet, go to Extensions → Apps Script
2. Delete default code and paste:

```javascript
function doPost(e) {
  try {
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    const data = JSON.parse(e.postData.contents);
    
    sheet.appendRow([
      data.enquiryId,
      data.submissionDate,
      data.parentName,
      data.contactNumber,
      data.email,
      data.childName,
      data.classApplied,
      data.academicSession,
      data.additionalMessage,
      data.enquiryStatus
    ]);
    
    return ContentService.createTextOutput(JSON.stringify({ success: true }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (error) {
    return ContentService.createTextOutput(JSON.stringify({ error: error.message }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
```

3. Save the script (name it "Admission Form Handler")
4. Click **Deploy** → **New deployment**
5. Type: **Web app**
6. Execute as: **Me**
7. Who has access: **Anyone**
8. Click **Deploy**
9. Copy the web app URL

### Step 5: Configure Environment Variable

Add to `.env.local`:
```
GOOGLE_APPS_SCRIPT_URL=https://script.google.com/macros/s/YOUR_DEPLOYMENT_ID/exec
```

## 🎨 Customization

### Update School Information

Edit `config/school.ts` to update:
- Contact details
- Address
- Academic session
- Class capacity
- Office hours

### Add Hero Images

Place images in `public/images/`:
- `hero-1.jpg` to `hero-5.jpg`

Recommended dimensions: 1920×1080px
Format: JPG or WebP
Size: Under 300KB each (optimized)

### Modify Colors

Edit `tailwind.config.ts` to change the color scheme:
```typescript
colors: {
  primary: "...",  // Deep navy/blue
  accent: "...",   // Fresh green/teal
  // ...
}
```

### Content Updates

- **Notices**: Edit `components/home/NoticesSection.tsx`
- **Facilities**: Edit `components/home/FacilitiesSection.tsx`
- **Principal Message**: Edit `components/home/PrincipalMessage.tsx`

## 🚀 Deployment

### Deploy to Vercel

1. Push code to GitHub:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin <your-repo-url>
   git push -u origin main
   ```

2. Import project in [Vercel](https://vercel.com):
   - Connect your GitHub repository
   - Vercel auto-detects Next.js
   - Add environment variable: `GOOGLE_APPS_SCRIPT_URL`
   - Click **Deploy**

3. Configure custom domain (apexalg.in):
   - Go to Project Settings → Domains
   - Add `apexalg.in` and `www.apexalg.in`
   - Follow DNS configuration instructions

### DNS Configuration (Hostinger)

Add these records in Hostinger DNS:

| Type  | Name | Value                    | TTL  |
|-------|------|--------------------------|------|
| A     | @    | 76.76.21.21              | 3600 |
| CNAME | www  | cname.vercel-dns.com.    | 3600 |

Wait 24-48 hours for propagation.

## 📱 Testing Checklist

- [ ] All navigation links work
- [ ] Hero carousel auto-advances and manual controls work
- [ ] Mobile menu opens/closes properly
- [ ] Admission form validation works
- [ ] Form submission creates row in Google Sheets
- [ ] WhatsApp button opens with pre-filled message
- [ ] Back to top button appears on scroll
- [ ] All contact links (phone, email) are functional
- [ ] Responsive on mobile, tablet, and desktop
- [ ] No console errors
- [ ] No horizontal scrolling
- [ ] Images load properly
- [ ] Production build succeeds

## 🔒 Security

- Never commit `.env.local` to Git
- Google Apps Script URL is server-only (not exposed to client)
- Form validation on both client and server
- CORS protection through serverless functions

## 📊 Google Sheets Status Management

Default status for new enquiries: **On Hold** (Yellow/Orange)

School staff can manually update status:
- **Confirmed** (Green): Admission confirmed
- **On Hold** (Yellow): Under review
- **Rejected** (Red): Application declined

## 🛠️ Build Commands

```bash
# Development
npm run dev

# Production build
npm run build

# Start production server
npm start

# Type checking
npx tsc --noEmit

# Linting
npm run lint
```

## 📞 Support

For issues or questions:
- Email: apexpubliccentralschool@gmail.com
- Phone: +91 84040 68685 / +91 88765 05850

## 📄 License

© 2026 Apex Public Central School. All rights reserved.

Designed & Developed by **ergonomix**
