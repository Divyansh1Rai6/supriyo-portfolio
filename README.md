# Supriyo Ghosh - Rubber Technologist Portfolio

A professional portfolio website for Supriyo Ghosh, showcasing expertise in rubber manufacturing consulting, DPR preparation, and factory setup services.

## 🎯 Features

### Pages
- **Home**: Hero section, About, Services Grid, Expertise, Testimonials, Contact Form
- **Services**: Detailed service descriptions with 4-step process workflow
- **Projects**: Factory setup case studies with filtering by category
- **Blog**: Industry insights with search and category filtering
- **Contact**: Comprehensive contact form with FAQ section

### Key Components
- ✅ Responsive navigation with dark mode toggle
- ✅ WhatsApp floating action button for quick consultation
- ✅ Animated sections using Motion (Framer Motion)
- ✅ Professional industrial theme (Navy Blue #1a237e + Amber #ff8f00)
- ✅ Hexagonal grid background patterns
- ✅ Testimonials carousel with auto-advance
- ✅ Contact forms with toast notifications
- ✅ SEO-optimized structure

## 🎨 Design System

### Colors
- **Primary**: Navy Blue (#1a237e)
- **Accent**: Amber (#ff8f00)
- **Neutral**: Charcoal (#2c2c2c)
- **Dark Mode**: Automatic with toggle

### Typography
- **Font Family**: Inter (Google Fonts)
- **Professional, technical feel suitable for industrial consulting

## 📁 Project Structure

```
/src
├── /app
│   ├── /components
│   │   ├── Layout.tsx          # Main layout wrapper
│   │   ├── Header.tsx          # Navigation with dark mode
│   │   ├── Footer.tsx          # Footer with links
│   │   ├── WhatsAppButton.tsx  # Floating WhatsApp button
│   │   └── /home               # Home page sections
│   │       ├── Hero.tsx
│   │       ├── About.tsx
│   │       ├── ServicesGrid.tsx
│   │       ├── Expertise.tsx
│   │       ├── Testimonials.tsx
│   │       └── ContactSection.tsx
│   ├── /pages
│   │   ├── Home.tsx
│   │   ├── Services.tsx
│   │   ├── Projects.tsx
│   │   ├── Blog.tsx
│   │   ├── Contact.tsx
│   │   └── NotFound.tsx
│   ├── routes.tsx              # React Router configuration
│   └── App.tsx                 # Main app entry
├── /lib
│   └── supriyo-data.ts         # 📊 CENTRALIZED DATA FILE
└── /styles
    ├── fonts.css
    ├── theme.css               # Custom color theme
    └── tailwind.css
```

## 📊 Content Management

All website content is centralized in `/src/lib/supriyo-data.ts`. To update content, simply edit this file:

### Personal Information
- Name, title, tagline, contact details
- Resume URL, WhatsApp number

### Services
- 6 consulting services with features
- Easy to add/remove services

### Expertise
- Core competencies with skill levels
- Visual progress bars

### Projects
- Factory setup case studies
- Results and client information

### Testimonials
- Client reviews with ratings
- Automatically rotates in carousel

### Blog Posts
- Article metadata (title, excerpt, category, date)
- Search and filter functionality

## 🚀 Quick Start

### Update Content
1. Open `/src/lib/supriyo-data.ts`
2. Update relevant sections
3. Save - changes reflect automatically

### Update Contact Information
```typescript
export const personalInfo = {
  name: "Supriyo Ghosh",
  email: "your.email@example.com",  // Update here
  phone: "+91-XXXXXXXXXX",           // Update here
  whatsapp: "+91XXXXXXXXXX",         // Update here (no spaces/dashes)
  // ... rest
};
```

### Update WhatsApp Message
```typescript
export const whatsappConfig = {
  phoneNumber: personalInfo.whatsapp,
  message: "Your custom message here", // Update pre-filled message
};
```

## 🎯 Lead Generation Features

1. **Contact Forms**: Capture name, email, phone, project details
2. **WhatsApp Integration**: Floating button + quick contact options
3. **Resume Download**: Direct PDF download button
4. **Multiple CTAs**: Throughout the site for conversions
5. **Toast Notifications**: User feedback on form submissions

## 📱 Responsive Design

- Mobile-first approach
- Breakpoints: sm (640px), md (768px), lg (1024px), xl (1280px)
- Hamburger menu on mobile
- Optimized images and lazy loading

## 🔧 Technologies

- **React** with TypeScript
- **React Router** for navigation
- **Tailwind CSS v4** for styling
- **Motion** (Framer Motion) for animations
- **next-themes** for dark mode
- **sonner** for toast notifications
- **Radix UI** components
- **Lucide React** for icons

## 📝 SEO Optimization

- Semantic HTML structure
- Descriptive page titles
- Meta descriptions ready to add
- Proper heading hierarchy
- Alt text for images
- Fast loading with optimized assets

## 🌐 Deployment

Ready to deploy on:
- Vercel (Recommended)
- Netlify
- GitHub Pages
- Any static hosting service

### Build Command
```bash
npm run build
```

## 📈 Future Enhancements

Potential additions:
- Blog post detail pages with MDX support
- Case study detail pages
- Client testimonial submission form
- Newsletter integration
- Analytics integration
- Live chat widget
- Multilingual support

## 📞 Support

For any questions about customization, refer to the centralized data file at `/src/lib/supriyo-data.ts` - it's your one-stop shop for all content updates!

---

**Built with ❤️ for Supriyo Ghosh | Rubber Manufacturing Consulting**
