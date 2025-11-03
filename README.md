# Holz Atelier Seyrling - Vue.js Website

**Professional carpenter business website built with Vue 3, Bootstrap 5, and modern web technologies.**

## 🚀 Live Website

-   **Production**: [https://holzatelier-seyrling.at](https://holzatelier-seyrling.at)
-   **Hosting**: World4You (Apache Server)

## 🛠️ Tech Stack

-   **Frontend**: Vue 3 (Composition API)
-   **Styling**: Bootstrap 5 + Custom CSS
-   **Icons**: Bootstrap Icons
-   **State Management**: Pinia
-   **Routing**: Vue Router (Hash mode for hosting compatibility)
-   **Build Tool**: Vite
-   **Deployment**: Static build for Apache hosting

## 📋 Project Status & Features

### ✅ **Completed Features**

-   **Responsive Design**: Mobile-first approach with Bootstrap 5
-   **Navigation**: Fixed navbar with smooth scrolling and mobile menu
-   **SEO Optimization**: Meta tags, Schema.org markup, sitemap.xml, robots.txt
-   **Image Optimization**: WebP format with JPEG fallbacks
-   **Project Gallery**: Dynamic project showcase with Pinia store
-   **Contact Form**: Functional contact component
-   **Hash Routing**: Configured for Apache hosting without server-side routing

### 🔧 **Technical Implementation**

-   **Smooth Scrolling**: CSS `scroll-padding-top` with navbar offset compensation
-   **Mobile Menu**: Bootstrap collapse with auto-close functionality
-   **Performance**: Optimized images and lazy loading
-   **Cross-browser**: Tested on modern browsers

## 🏗️ Project Structure

```
src/
├── components/
│   ├── NavbarComponent.vue     # Main navigation with smooth scrolling
│   ├── HeroComponent.vue       # Landing section
│   ├── AboutComponent.vue      # About section
│   ├── ProjectsComponent.vue   # Project gallery
│   ├── ContactComponent.vue    # Contact form
│   └── FooterComponent.vue     # Footer
├── stores/
│   └── projectStore.js         # Pinia store for project data
├── views/
│   ├── HomeView.vue           # Main page
│   └── ImpressumView.vue      # Legal page
└── router/
    └── index.js               # Vue Router configuration
```

## 🚦 Development Setup

### Prerequisites

-   **Node.js**: v16+
-   **npm**: v7+

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 🌐 Deployment Information

### Current Hosting Setup

-   **Provider**: World4You
-   **Server**: Apache
-   **Domain**: holzatelier-seyrling.at
-   **Build Command**: `npm run build`
-   **Output Directory**: `dist/`

### Hash Mode Routing

The project uses hash mode routing (`/#/`) for compatibility with Apache hosting without server configuration:

```javascript
const router = createRouter({
  history: createWebHashHistory(),
  routes: [...]
})
```

## 📊 SEO & Performance

### SEO Features

-   ✅ **Meta Tags**: Title, description, keywords
-   ✅ **Open Graph**: Social media optimization
-   ✅ **Schema.org**: Local business markup
-   ✅ **Sitemap**: `/sitemap.xml`
-   ✅ **Robots.txt**: Search engine directives
-   ✅ **Canonical URLs**: Proper URL structure

### Performance Optimizations

-   ✅ **Image Optimization**: WebP with JPEG fallbacks
-   ✅ **Lazy Loading**: Images load on demand
-   ✅ **Minified Assets**: Production build optimization
-   ✅ **CDN**: Bootstrap Icons via CDN

## 🎯 Current Issues & Improvement Areas

### Known Issues

-   None currently reported

### Potential Improvements

1. **Contact Form Backend**: Currently frontend-only, needs server-side processing
2. **Google Analytics**: Not yet implemented
3. **Performance Monitoring**: Could add Lighthouse CI
4. **Blog Section**: Future content management needs
5. **Multi-language**: Currently German only

## 🔄 Recent Changes

-   **Smooth Scrolling**: Implemented CSS-based solution with navbar offset
-   **SEO Enhancement**: Added comprehensive meta tags and structured data
-   **Mobile Optimization**: Improved navbar behavior and responsiveness
-   **Image Optimization**: Converted to WebP format for better performance

## 📝 Development Notes for Fiverr Developer

### Important Files to Focus On:

1. **`src/components/NavbarComponent.vue`**: Navigation logic and smooth scrolling
2. **`src/stores/projectStore.js`**: Project data management
3. **`index.html`**: SEO meta tags and document head
4. **`public/sitemap.xml`**: Search engine optimization

### Code Style Guidelines:

-   Use Vue 3 Composition API syntax
-   Follow Bootstrap 5 utility classes
-   Maintain responsive design principles
-   Keep SEO meta tags updated
-   Test on mobile devices

### Testing Checklist:

-   [ ] Responsive design on all screen sizes
-   [ ] Smooth scrolling navigation works
-   [ ] Mobile menu opens/closes properly
-   [ ] Images load correctly (WebP with JPEG fallback)
-   [ ] Contact form validation
-   [ ] SEO meta tags render correctly
-   [ ] Hash routing works on deployed site

## 📞 Support & Contact

For questions about this project, please refer to the code comments and component documentation within the Vue files.

---

**Last Updated**: November 2025  
**Vue Version**: 3.x  
**Bootstrap Version**: 5.x
