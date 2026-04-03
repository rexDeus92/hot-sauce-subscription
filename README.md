# 🔥 Fire & Brimstone - Craft Hot Sauce Subscription

[![GitHub Pages](https://img.shields.io/badge/GitHub--Pages-181717?style=for-the-badge&logo=github)](https://rexdeus92.github.io/hot-sauce-subscription)


A modern, vintage-styled e-commerce landing page for a craft hot sauce subscription service.


**🌐 Live Demo:** [https://rexdeus92.github.io/hot-sauce-subscription](https://rexdeus92.github.io/hot-sauce-subscription)

## 🌶️ Features

- **Modern React Stack**: Built with React 19, Vite, and Tailwind CSS
- **Smooth Animations**: Framer Motion for scroll-triggered animations
- **Responsive Design**: Mobile-first, works on all screen sizes
- **Vintage Aesthetic**: Grunge textures, craft paper backgrounds, retro typography
- **Complete Landing Page**:
  - Hero section with floating animations
  - Product showcase (3 hot sauces)
  - Subscription pricing plans
  - How it works section
  - Customer testimonials
  - Email capture form
  - Full footer with navigation

## 🎯 Problems This Site Solves

### Business Problems

| Problem | Solution |
|---------|----------|
| **Customer Acquisition** | Clear value proposition + 10% discount email capture converts visitors into leads |
| **Recurring Revenue** | Subscription model (monthly/quarterly/annual) creates predictable MRR |
| **Product Education** | Heat levels, tasting notes, and descriptions reduce purchase hesitation |
| **Trust Building** | Testimonials, "5,000+ heat seekers" social proof, transparent pricing |
| **Cart Abandonment** | "Cancel anytime" messaging reduces subscription friction |
| **Brand Differentiation** | Unique grunge/vintage aesthetic stands out from generic e-commerce |

### User Problems

| Problem | Solution |
|---------|----------|
| **"What am I buying?"** | 3 distinct products with clear heat levels (3/6, 5/6, 6/6) |
| **"Is it worth it?"** | Savings displayed (10%/20%/30% off) + free shipping |
| **"Will I like it?"** | Flavor profiles (smoky, fruity, intense) help users choose |
| **"What if I don't like it?"** | "Cancel anytime" reduces risk |
| **"How does it work?"** | 3-step process (We Craft → We Package → We Ship) eliminates confusion |
| **"Do others like it?"** | Real customer reviews with locations build credibility |

### Revenue Optimization

1. **Tiered Pricing** - Annual plan ($599) has highest perceived value
2. **Popular Badge** - Steers users toward quarterly ($159) midpoint
3. **Email Capture** - Retargeting opportunities for abandoned visitors
4. **Upsell Features** - Recipe books, exclusive merch on higher tiers

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Navigate to the project directory:
```bash
cd hot-sauce-subscription
```

2. Install dependencies (already done):
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser to `http://localhost:3000`

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` folder.

### Preview Production Build

```bash
npm run preview
```

## 📁 Project Structure

```
hot-sauce-subscription/
├── public/
│   └── images/
│       └── textures/
├── src/
│   ├── components/
│   │   ├── ui/
│   │   │   ├── Button.jsx
│   │   │   ├── Card.jsx
│   │   │   ├── Section.jsx
│   │   │   ├── GrungeDivider.jsx
│   │   │   └── index.js
│   │   ├── Header.jsx
│   │   ├── Hero.jsx
│   │   ├── ProductCard.jsx
│   │   ├── ProductShowcase.jsx
│   │   ├── SubscriptionPlans.jsx
│   │   ├── HowItWorks.jsx
│   │   ├── Testimonials.jsx
│   │   ├── SubscribeForm.jsx
│   │   └── Footer.jsx
│   ├── data/
│   │   ├── products.js
│   │   ├── plans.js
│   │   └── testimonials.js
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
├── postcss.config.js
├── tailwind.config.js
└── vite.config.js
```

## 🎨 Design System

### Colors

| Name | Hex | Usage |
|------|-----|-------|
| Terracotta | `#E07A5F` | Primary buttons, accents |
| Burnt Orange | `#D67D39` | Hover states, gradients |
| Charcoal | `#2B2B2B` | Text, dark backgrounds |
| Vintage Yellow | `#F4D35E` | Badges, highlights |
| Cream | `#F5F1E8` | Main background |
| Paper | `#E8E4D9` | Secondary backgrounds |

### Typography

- **Headings**: Playfair Display (serif)
- **Body**: Roboto Slab (serif)
- **Accent**: Nosifer (display, for special effects)

## 📦 Products

The site features 3 exclusive hot sauces:

1. **Devil's Whisper** - Medium heat, smoky jalapeño
2. **Crimson Beast** - Hot, habanero with mango
3. **Reaper's Kiss** - Extreme, Carolina Reaper with chocolate

## 💳 Subscription Plans

- **Monthly Heat** - $59/month (Save 10%)
- **Quarterly Fire** - $159/quarter (Save 20%) - Most Popular
- **Annual Inferno** - $599/year (Save 30%) - Best Value

## 🛠️ Technologies

- React 19
- Vite
- Tailwind CSS 4
- Framer Motion
- Prop Types

## 📝 Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |
| `npm run deploy` | Build and deploy to GitHub Pages |

## 🚀 Deploy to GitHub Pages

The project is pre-configured for GitHub Pages deployment using the `gh-pages` package.

### One-Command Deployment:

```bash
npm run deploy
```

This will:
1. Build the production version (`npm run build`)
2. Deploy the `dist` folder to the `gh-pages` branch

### Manual Deployment Steps:

1. Make sure your code is committed to the `main` branch
2. Run: `npm run deploy`
3. Wait 1-2 minutes for GitHub Pages to update
4. Visit: `https://rexdeus92.github.io/hot-sauce-subscription`

### GitHub Pages Configuration:

1. Go to your repository **Settings** → **Pages**
2. Under **Source**, select `Deploy from a branch`
3. Select branch: `gh-pages` and folder: `/ (root)`
4. Click **Save**

### Important Notes:

- The `base` path in `vite.config.js` is set to `/hot-sauce-subscription/` for production
- If your repository name changes, update the `base` path in `vite.config.js`
- The `dist/` folder is gitignored and only generated during builds

## 🎯 Future Enhancements

- [ ] Add shopping cart functionality
- [ ] Integrate payment processing (Stripe)
- [ ] Add user authentication
- [ ] Connect to backend API
- [ ] Add product reviews system
- [ ] Implement subscription management dashboard
- [ ] Add more vintage texture assets
- [ ] Create admin panel for order management

## 📄 License

ISC

---

**Made with 🔥 and obsession**
