# Component Architecture & Features

## 📐 Component Hierarchy

```
Root Layout (app/layout.tsx)
  ├── ThemeProvider
  └── Page (app/page.tsx)
      ├── LoadingScreen (animations/LoadingScreen.tsx)
      ├── AuroraGradient (animations/Background.tsx)
      ├── Navbar (ui/Navbar.tsx)
      └── Main
          ├── HeroSection (sections/Hero.tsx)
          │   ├── AuroraGradient
          │   ├── FloatingElements
          │   └── MagneticButton (animations/MagneticButton.tsx)
          ├── AboutSection (sections/About.tsx)
          │   └── Card (ui/Card.tsx)
          ├── SkillsSection (sections/Skills.tsx)
          │   └── Card[]
          ├── EducationSection (sections/Education.tsx)
          │   └── Card[]
          ├── ProjectsSection (sections/Projects.tsx)
          │   └── Card[]
          ├── ServicesSection (sections/Services.tsx)
          │   └── Card[]
          ├── ContactSection (sections/Contact.tsx)
          │   └── Card
          └── Footer (sections/Footer.tsx)
```

## 🎨 UI Components

### Button Component
**File**: `components/ui/Button.tsx`

```typescript
<Button 
  variant="primary" | "secondary" | "ghost"
  size="sm" | "md" | "lg"
  onClick={handler}
>
  Text
</Button>
```

**Features**:
- Magnetic hover effect with Framer Motion
- 3 variant styles
- 3 size options
- Gradient backgrounds
- Smooth animations

### IconButton Component
**File**: `components/ui/Button.tsx`

```typescript
<IconButton onClick={handler}>
  Icon
</IconButton>
```

**Features**:
- Circular button
- Scale animations
- Perfect for icons

### Card Component
**File**: `components/ui/Card.tsx`

```typescript
<Card delay={0.1} hoverable={true}>
  Content
</Card>
```

**Features**:
- Glassmorphism effect
- Hover animations
- Stagger animation delay
- Optional hover disabled

### Section Component
**File**: `components/ui/Section.tsx`

```typescript
<Section id="section-id" className="custom-class">
  Content
</Section>
```

**Features**:
- Full viewport height
- Responsive padding
- Consistent structure

### SectionHeader Component
**File**: `components/ui/Section.tsx`

```typescript
<SectionHeader 
  title="Title" 
  subtitle="Optional subtitle"
/>
```

**Features**:
- Gradient title
- Subtitle support
- Center alignment

### Navbar Component
**File**: `components/ui/Navbar.tsx`

**Features**:
- Fixed positioning
- Scroll detection
- Mobile hamburger menu
- Dark/light mode toggle
- Quick contact button
- Smooth animations

**Mobile Menu**:
- Hamburger icon animation
- Slide-out navigation
- Auto-close on link click

## 🎬 Animation Components

### LoadingScreen
**File**: `components/animations/LoadingScreen.tsx`

**Features**:
- Spinning rings animation
- 3-second duration
- Centered dot animation
- Fade in/out
- Auto-dismiss after 3 seconds

### Background Animations
**File**: `components/animations/Background.tsx`

**Components**:

1. **AuroraGradient**
   - 4 gradient layers
   - Positioned absolutely
   - Blur effects
   - Semi-transparent

2. **FloatingElements**
   - 6 floating particles
   - Random positions
   - Scale animations
   - Opacity changes

3. **GlassMorphicCard**
   - Backdrop blur
   - Semi-transparent background
   - Border styling
   - Hover effects

### MagneticButton
**File**: `components/animations/MagneticButton.tsx`

**Features**:
- Mouse position tracking
- Spring physics animation
- Smooth follow effect
- Works with any children

## 📄 Section Components

### Hero Section
**File**: `components/sections/Hero.tsx`

**Key Elements**:
- Left content area with animation
  - Animated badge
  - Main heading (gradient text)
  - Subtitle and description
  - CTA buttons with magnetic effect
  - Social links
- Right side
  - Animated profile preview
  - Floating badges (React.js, Next.js)
  - Rotating border
  - Glowing effect
- Scroll indicator at bottom

**Features**:
- Full viewport height
- Staggered animations
- Multiple interaction layers
- Responsive layout
- Mobile-friendly

### About Section
**File**: `components/sections/About.tsx`

**Layout**:
- Left: Profile image placeholder
- Right: Bio and information

**Content**:
- Personal name and title
- Bio paragraphs
- Statistics grid (Projects, Years, Dedication)
- Contact information (Email, Phone, Location)

**Features**:
- Card-based image
- Animated stats counters
- Responsive grid

### Skills Section
**File**: `components/sections/Skills.tsx`

**Layout**: 4-column grid (responsive)

**Skill Categories**:
1. **Languages**
   - JavaScript (90%)
   - TypeScript (85%)
   - Python (80%)
   - C++ (75%)
   - SQL (85%)

2. **Frontend**
   - React (90%)
   - Next.js (88%)
   - Tailwind CSS (92%)
   - Framer Motion (85%)
   - Three.js (75%)

3. **Backend**
   - Node.js (85%)
   - Express (82%)
   - MongoDB (80%)
   - PostgreSQL (80%)
   - Firebase (78%)

4. **Tools**
   - Git (90%)
   - Docker (75%)
   - VS Code (95%)
   - Figma (80%)
   - Postman (85%)

**Features**:
- Animated progress bars
- Icon indicators
- Percentage display
- Responsive cards

### Education Section
**File**: `components/sections/Education.tsx`

**Tab Interface**:
1. **Education Tab**
   - Current: BS Software Engineering (In Progress)
   - Certifications (Completed)
   - GPA and achievements

2. **Journey Tab**
   - Timeline visualization
   - 6 milestone entries
   - Years 2020-2025
   - Learning progression

**Features**:
- Tab switching
- Timeline with vertical line
- Status badges
- Achievement pills

### Projects Section
**File**: `components/sections/Projects.tsx`

**Layout**:
- Featured projects (3-column grid)
- Other projects (optional 3-column grid)

**Project Structure**:
- Image placeholder
- Title and description
- Technology tags
- Live link and GitHub button

**Featured Projects**:
1. AI-Powered Chat Application
2. E-Commerce Platform
3. Portfolio Website
4. Task Management App (non-featured)
5. Data Visualization Dashboard (non-featured)
6. Mobile Weather App (non-featured)

**Features**:
- Animated cards
- Shimmer effect on images
- Technology tags
- Links to live and GitHub

### Services Section
**File**: `components/sections/Services.tsx`

**Services** (6 total):
1. Web Development
2. UI/UX Design
3. Performance Optimization
4. Full-Stack Development
5. Responsive Design
6. DevOps & Deployment

**Features**:
- Icon-centric design
- Centered text
- Hover animations
- Icon scale effects

### Contact Section
**File**: `components/sections/Contact.tsx`

**Left Column**:
- Heading and intro
- Contact methods
  - Email with link
  - Phone with link
  - Location
- Social media links (3)

**Right Column**:
- Contact form with fields:
  - Name
  - Email
  - Subject
  - Message (textarea)
- Submit button
- Success message

**Features**:
- Form validation
- Success feedback
- Responsive layout
- Email links

### Footer
**File**: `components/sections/Footer.tsx`

**Sections**:
1. Brand info
2. Quick links
3. Resources
   - Resume download
   - GitHub
   - LinkedIn
4. Bottom bar
   - Copyright
   - Social icons
   - Built with info

**Features**:
- Multi-column layout
- Social hover effects
- Links animation

## 🎯 Custom Hooks

### useAnimation
**File**: `hooks/useAnimation.ts`

1. **useScrollAnimation(options)**
   - GSAP scroll trigger
   - Fade and slide in animation
   - Customizable options
   - Auto cleanup

2. **useMousePosition()**
   - Tracks mouse position
   - Returns { x, y }
   - Updates on mouse move
   - Cleans up event listener

### useTheme
**File**: `hooks/useTheme.tsx`

**ThemeProvider**:
- Provides theme context
- Manages dark/light mode
- Persists to localStorage
- Respects system preferences

**useTheme Hook**:
- Returns { isDark, toggleTheme }
- Safe fallback for SSR
- No context required error

## 📊 Data Structures

### Skills Data
```typescript
interface Skill {
  name: string;
  level: number;      // 0-100
  icon: string;       // emoji
}

interface SkillsType {
  languages: Skill[];
  frontend: Skill[];
  backend: Skill[];
  tools: Skill[];
}
```

### Projects Data
```typescript
interface Project {
  id: string;
  title: string;
  description: string;
  image: string;
  tags: string[];
  link: string;
  github: string;
  featured: boolean;
}
```

### Education Data
```typescript
interface Education {
  id: string;
  degree: string;
  field: string;
  institution: string;
  startDate: string;
  endDate: string;
  status: "completed" | "in-progress";
  description: string;
  gpa?: string;
  achievements: string[];
}

interface LearningMilestone {
  year: number;
  milestone: string;
  description: string;
}
```

## 🎨 Styling System

### Global Styles
**File**: `app/globals.css`

**Features**:
- Custom scrollbar styling
- Selection colors
- Animations keyframes
- Glassmorphism class
- Utility classes (.float, .glow, .gradient-shift)

### Tailwind Configuration
- Using Tailwind v4
- PostCSS 4
- Custom theme variables
- Gradient utilities
- Animation support

### Color Palette
- **Primary**: Cyan (#06b6d4) to Blue (#2563eb)
- **Accent**: Purple (#a855f7)
- **Background**: Dark slate to black
- **Text**: White with varying opacity

## ⚙️ Utilities

### cn() Function
**File**: `lib/cn.ts`

```typescript
cn("class1", condition && "class2", ["class3"])
// Merges and deduplicates Tailwind classes
```

**Features**:
- Uses clsx for composition
- Uses tailwind-merge for deduplication
- Type-safe
- Handles arrays and conditions

## 🔄 Animation Patterns

### Framer Motion
- `initial` - Starting state
- `animate` - Target state
- `transition` - Animation timing
- `whileHover` - Hover state
- `whileTap` - Click state
- `whileInView` - Scroll into view

### GSAP
- ScrollTrigger for scroll animations
- Context for cleanup
- Timeline support
- Advanced easing functions

### CSS Keyframes
- Float animation
- Glow effect
- Gradient shift

## 📱 Responsive Design

### Breakpoints
- **Mobile**: < 640px
- **Tablet**: 640px - 1024px
- **Desktop**: > 1024px

### Responsive Classes Used
- `md:` - Medium screens (768px+)
- `lg:` - Large screens (1024px+)
- `sm:` - Small screens (640px+)

### Mobile Features
- Hamburger navigation menu
- Touch-friendly buttons
- Stack layouts
- Hidden desktop elements

---

This comprehensive component architecture ensures scalability, maintainability, and excellent user experience across all devices.
