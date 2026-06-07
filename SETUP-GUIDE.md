# Quick Setup Guide for Supriyo Ghosh Portfolio

## 🚀 Essential Setup Steps

### 1. Update Contact Information (Required!)

Open `/src/lib/supriyo-data.ts` and update:

```typescript
export const personalInfo = {
  name: "Supriyo Ghosh",
  title: "Rubber Technologist",
  institution: "IIT Kharagpur",
  tagline: "DPR & Factory Setup Consultant | Non-Tyre Rubber Manufacturing Expert | Helping Investors Build Successful Rubber Units",
  headline: "Transforming Rubber Manufacturing Dreams into Profitable Realities",
  
  // ⚠️ UPDATE THESE:
  email: "contact@supriyoghosh.com",        // Your real email
  phone: "+91-XXXXXXXXXX",                   // Your phone with format
  whatsapp: "+91XXXXXXXXXX",                 // WhatsApp (no spaces, dashes, or parentheses)
  location: "Kolkata, India",                // Your city
  resumeUrl: "/resume.pdf",                  // Path to your resume PDF
};
```

**Important for WhatsApp:**
- Format: `+91XXXXXXXXXX` (country code + number, no spaces)
- Example: `+919876543210` (NOT `+91 98765 43210`)
- This number is used for the floating WhatsApp button

### 2. Add Your Resume PDF

1. Create a folder: `/public` in your project root
2. Place your resume PDF file there
3. Rename it to `resume.pdf` OR update the path in `personalInfo.resumeUrl`

### 3. Customize Services (Optional)

In `/src/lib/supriyo-data.ts`, edit the `services` array:

```typescript
export const services = [
  {
    id: 1,
    title: "Your Service Name",
    description: "Service description...",
    icon: "FileText", // Choose from: FileText, Factory, Settings, Layout, Award, TrendingDown
    features: [
      "Feature 1",
      "Feature 2",
      "Feature 3",
      "Feature 4",
    ],
  },
  // Add more services...
];
```

### 4. Update Projects/Case Studies

Edit the `projects` array in `/src/lib/supriyo-data.ts`:

```typescript
export const projects = [
  {
    id: 1,
    title: "Project Name",
    client: "Client Name (or 'Confidential')",
    year: "2024",
    category: "Factory Setup", // Must match one: Factory Setup, Process Optimization, DPR & Feasibility, Quality, Sustainable Manufacturing, Specialized Manufacturing
    description: "Brief project description",
    results: [
      "Achievement 1",
      "Achievement 2",
      "Achievement 3",
      "Achievement 4",
    ],
    image: "search term for image", // Not used currently - images from Unsplash
  },
];
```

### 5. Add Client Testimonials

Edit the `testimonials` array:

```typescript
export const testimonials = [
  {
    id: 1,
    name: "Client Full Name",
    designation: "Job Title",
    company: "Company Name",
    image: "description for image", // Not used currently
    text: "The testimonial text - what the client said about you",
    rating: 5, // Out of 5
  },
];
```

### 6. Update About Section

Edit the `about` object:

```typescript
export const about = {
  intro: "Your introduction paragraph...",
  education: [
    {
      degree: "Degree Name",
      institution: "Institution Name",
      year: "Year Range",
    },
  ],
  experience: "Your experience summary...",
};
```

### 7. Customize Expertise/Skills

Edit the `expertise` array:

```typescript
export const expertise = [
  {
    title: "Skill Name",
    level: 95, // Percentage 0-100
    description: "Brief description of this skill",
  },
];
```

### 8. Add Blog Posts (Optional)

Edit the `blogPosts` array:

```typescript
export const blogPosts = [
  {
    id: 1,
    title: "Blog Post Title",
    slug: "url-friendly-slug",
    excerpt: "Brief excerpt or summary...",
    category: "Category Name", // e.g., "DPR Guides", "Factory Setup Tips"
    date: "2026-05-15", // Format: YYYY-MM-DD
    readTime: "10 min read",
    image: "search term", // Not used currently
  },
];
```

## 🎨 Customize Theme Colors (Optional)

If you want different brand colors, edit `/src/styles/theme.css`:

### Light Mode Colors:
```css
:root {
  --primary: #1a237e;      /* Navy Blue - change this */
  --accent: #ff8f00;       /* Amber - change this */
  --foreground: #2c2c2c;   /* Dark Gray - change this */
}
```

### Dark Mode Colors:
```css
.dark {
  --primary: #ff8f00;      /* Amber in dark mode */
  --accent: #ff8f00;       /* Accent color */
  --foreground: #e6e6e6;   /* Light Gray */
}
```

## 📱 Test Your Setup

### 1. Check Contact Information
- Click on email links → Opens your email client?
- Click WhatsApp button → Opens WhatsApp with correct number?
- Download resume → PDF downloads?

### 2. Check Content
- All your information displays correctly?
- No placeholder text remaining?
- Images load properly?

### 3. Test Forms
- Submit contact form → Toast notification appears?
- Forms clear after submission?

## 🚀 Deploy to Vercel

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click "Import Project"
4. Select your GitHub repository
5. Click "Deploy"

Done! Your site will be live at `your-project.vercel.app`

## 📊 Analytics (Optional)

To add Google Analytics:

1. Get your GA tracking ID
2. Add to your HTML head or use a React analytics package
3. Track page views and conversions

## ✅ Launch Checklist

Before going live:

- [ ] Updated all contact information (email, phone, WhatsApp)
- [ ] Added your resume PDF
- [ ] Customized services and projects
- [ ] Added real testimonials
- [ ] Updated about section with your info
- [ ] Tested all links and forms
- [ ] Verified WhatsApp button works
- [ ] Checked mobile responsiveness
- [ ] Tested in both light and dark modes
- [ ] All placeholder content replaced
- [ ] LinkedIn and social links updated

## 🆘 Common Issues

**WhatsApp button not working?**
- Check `whatsapp` number format: `+91XXXXXXXXXX` (no spaces)
- Must include country code
- No special characters except `+`

**Resume not downloading?**
- Place PDF in `/public` folder
- Update `resumeUrl` in personalInfo
- File name should match exactly

**Contact form not showing toast?**
- This is a demo implementation
- For production, integrate with a backend service like:
  - Formspree
  - EmailJS
  - Your own API

## 📧 Need Help?

All content is in ONE file: `/src/lib/supriyo-data.ts`

Start there for any content changes!

---

**Ready to showcase your rubber manufacturing expertise to the world! 🚀**
