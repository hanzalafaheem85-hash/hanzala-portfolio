# 🚀 Hanzala's Premium Portfolio

A stunning, fully-featured portfolio website built with cutting-edge technologies featuring beautiful animations, glassmorphism effects, and an interactive user experience.

## ✨ Features

### 🎨 Design & Animations
- **Aurora Gradients** - Stunning background aurora effects
- **Glassmorphism UI** - Modern frosted glass aesthetic
- **Floating Elements** - Animated background particles
- **Magnetic Buttons** - Interactive buttons that follow mouse
- **Loading Screen** - Beautiful animated loading sequence
- **Dark/Light Mode** - Theme toggle with localStorage persistence
- **Smooth Scrolling** - Fluid page navigation
- **GSAP Animations** - Advanced animation library
- **Framer Motion** - Smooth React animations

### 📱 Responsive Design
- Fully responsive across all devices
- Mobile-optimized navigation
- Tablet-friendly layouts
- Desktop-enhanced experiences

### 📑 Page Sections
1. **Hero** - Captivating introduction with CTA buttons
2. **About** - Personal background and introduction
3. **Skills** - Technical expertise with progress bars
   - Languages (JavaScript, TypeScript, Python, C++, SQL)
   - Frontend (React, Next.js, Tailwind CSS, Framer Motion, Three.js)
   - Backend (Node.js, Express, MongoDB, PostgreSQL, Firebase)
   - Tools (Git, Docker, VS Code, Figma, Postman)
4. **Education** - Academic journey and learning milestones
   - Current degree: BS Software Engineering
   - University: The Islamia University of Bahawalpur
   - Timeline view of learning journey
5. **Projects** - Featured and other notable projects
   - AI-Powered Chat Application
   - E-Commerce Platform
   - Portfolio Website
   - Task Management App
   - Data Visualization Dashboard
   - Mobile Weather App
6. **Services** - Services and expertise offered
   - Web Development
   - UI/UX Design
   - Performance Optimization
   - Full-Stack Development
   - Responsive Design
   - DevOps & Deployment
7. **Contact** - Contact form and social links
   - Email: hanzalafaheem85@gmail.com
   - Phone: +92 3069614050
   - Social media links
8. **Footer** - Navigation and copyright information

## 🛠️ Technology Stack

### Frontend Framework
- **Next.js** 16.2.9 - React framework with SSR
- **React** 19.2.4 - UI library
- **TypeScript** 5 - Type-safe JavaScript

### Styling & UI
- **Tailwind CSS** 4 - Utility-first CSS framework
- **PostCSS** 4 - CSS transformation

### Animations
- **Framer Motion** - React animation library
- **GSAP** - Advanced animation engine
- **Three.js** - 3D graphics library
- **React Three Fiber** - Three.js for React

### UI Components & Utils
- **shadcn/ui** - High-quality React components
- **Lucide React** - Beautiful icon library
- **clsx** - Utility for constructing className strings
- **tailwind-merge** - Merge Tailwind CSS classes

## 📁 Project Structure

```
hanzala-portfolio/
├── app/
│   ├── layout.tsx          # Root layout with theme provider
│   ├── page.tsx            # Main portfolio page
│   └── globals.css         # Global styles and animations
├── components/
│   ├── animations/         # Animation components
│   │   ├── Background.tsx  # Aurora gradient and floating elements
│   │   ├── LoadingScreen.tsx # Loading animation
│   │   └── MagneticButton.tsx # Magnetic cursor effect
│   ├── sections/           # Page sections
│   │   ├── Hero.tsx        # Hero section
│   │   ├── About.tsx       # About section
│   │   ├── Skills.tsx      # Skills section
│   │   ├── Education.tsx   # Education section
│   │   ├── Projects.tsx    # Projects section
│   │   ├── Services.tsx    # Services section
│   │   ├── Contact.tsx     # Contact section
│   │   └── Footer.tsx      # Footer
│   └── ui/                 # UI components
│       ├── Button.tsx      # Button component
│       ├── Card.tsx        # Card component
│       ├── Section.tsx     # Section wrapper
│       └── Navbar.tsx      # Navigation bar
├── hooks/
│   ├── useAnimation.ts     # Animation utilities
│   └── useTheme.tsx        # Theme management
├── lib/
│   └── cn.ts              # Class name utilities
├── data/
│   ├── skills.ts          # Skills data
│   ├── projects.ts        # Projects data
│   └── education.ts       # Education and learning journey data
├── public/
│   ├── profile.jpg        # Profile image
│   └── resume.pdf         # Resume file
└── package.json           # Dependencies

```

## 🚀 Getting Started

### Installation

```bash
npm install
```

### Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build

```bash
npm run build
npm start
```

## 📊 Key Components

### Navbar
- Fixed navigation with smooth animations
- Scroll detection for transparency effects
- Mobile-responsive hamburger menu
- Dark/Light mode toggle
- Quick contact CTA button

### Hero Section
- Large animated heading with gradient text
- Multiple CTA buttons with magnetic effects
- Animated profile preview
- Social media links
- Scroll indicator

### Skills Section
- 4 skill categories with subcategories
- Animated progress bars
- Icon indicators for each skill
- Responsive grid layout

### Education Section
- Tab-based interface (Education / Learning Journey)
- Achievement badges
- Timeline visualization
- Status indicators (In Progress / Completed)

### Projects Section
- Featured projects showcase
- Project cards with hover effects
- Technology tags
- Live demo and GitHub links
- Additional projects grid

### Contact Section
- Contact form with validation
- Multiple contact methods
- Social media integration
- Responsive layout

## 🎨 Styling Features

### Glassmorphism
- Frosted glass effect with backdrop blur
- Transparent backgrounds with borders
- Hover state animations

### Color Scheme
- Primary: Cyan (#06b6d4) to Blue (#2563eb)
- Background: Dark slate with gradient
- Accent: Purple (#a855f7)

### Responsive Breakpoints
- Mobile: < 640px
- Tablet: 640px - 1024px
- Desktop: > 1024px

## 🔄 Dark Mode

Automatic dark mode detection with manual toggle:
- Persists to localStorage
- Respects system preferences
- Smooth transitions
- Full component support

## 📝 Customization

### Update Personal Info
Edit the data files and contact information:
- `data/skills.ts` - Modify skills and expertise
- `data/projects.ts` - Add your projects
- `data/education.ts` - Update education details
- `components/sections/Hero.tsx` - Update intro text
- `components/sections/About.tsx` - Update bio

### Modify Colors
Edit Tailwind classes in components or `app/globals.css`

### Change Social Links
Update links in:
- `components/ui/Navbar.tsx`
- `components/sections/Hero.tsx`
- `components/sections/Contact.tsx`
- `components/sections/Footer.tsx`

## 🚢 Deployment

### Vercel (Recommended)

```bash
npm install -g vercel
vercel
```

### Other Platforms
Works with any Node.js hosting:
- Netlify
- GitHub Pages
- AWS
- Docker containers

## 📞 Contact

- **Email**: hanzalafaheem85@gmail.com
- **Phone**: +92 3069614050
- **Location**: Bahawalpur, Pakistan

## 📄 Resume

Download your resume from: `/public/resume.pdf`

## 🎯 Performance

- Optimized images with Next.js Image component
- Code splitting and lazy loading
- Smooth animations with GPU acceleration
- Fast page load times
- SEO optimized metadata

## 🔐 Best Practices

- TypeScript for type safety
- Responsive design patterns
- Accessible components
- Clean code structure
- Modular architecture
- Reusable components

## 🤝 Contributing

This is a personal portfolio. Feel free to fork and customize!

## 📜 License

Personal use. All rights reserved.

---

Built with ❤️ using Next.js, React, and Tailwind CSS
