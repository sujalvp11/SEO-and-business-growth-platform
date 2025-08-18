<<<<<<< HEAD
# SEO-and-business-growth-platform
sujal,rahul,omkar
=======
# GrowthSEO - AI-Powered SEO & Growth Platform

A modern, responsive landing page for GrowthSEO built with React, TypeScript, Tailwind CSS, and Framer Motion. Features dark/light mode toggle and fully responsive design.

## 🚀 Features

- **Modern UI Design**: Clean, professional interface with gradient accents
- **Dark/Light Mode**: Automatic theme detection with manual toggle
- **Fully Responsive**: Optimized for all device sizes
- **Smooth Animations**: Framer Motion powered interactions
- **TypeScript**: Full type safety and better development experience
- **Tailwind CSS**: Utility-first CSS framework for rapid development
- **Component-Based**: Reusable components with proper separation of concerns

## 🛠️ Tech Stack

- **Frontend**: React 18 + TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Build Tool**: Vite
- **Routing**: React Router DOM

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd Exploriza
   
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000`

## 🎨 Project Structure

```
src/
├── components/
│   ├── Common/
│   │   └── Button.tsx          # Reusable button component
│   └── Layout/
│       ├── Header.tsx          # Navigation header
│       └── Footer.tsx          # Site footer
├── contexts/
│   └── ThemeContext.tsx        # Dark/light mode context
├── pages/
│   └── HomePage.tsx            # Main landing page
├── App.tsx                     # Main app component
├── main.tsx                    # Entry point
└── index.css                   # Global styles
```

## 🌙 Theme System

The app automatically detects your system preference and allows manual toggling between dark and light modes. Theme preference is saved in localStorage.

### Theme Context Usage

```tsx
import { useTheme } from './contexts/ThemeContext';

const { theme, toggleTheme } = useTheme();
```

## 📱 Responsive Design

The landing page is fully responsive with breakpoints:
- **Mobile**: `< 640px`
- **Tablet**: `640px - 1024px`
- **Desktop**: `> 1024px`

## 🎭 Components

### Button Component

```tsx
<Button 
  variant="primary" 
  size="lg" 
  leftIcon={<Icon />}
  rightIcon={<Arrow />}
>
  Click Me
</Button>
```

**Variants**: `primary`, `secondary`, `outline`, `ghost`
**Sizes**: `sm`, `md`, `lg`

### Header Component

Features:
- Responsive navigation
- Theme toggle
- Mobile menu
- Sticky positioning

### Footer Component

Features:
- Company information
- Navigation links
- Contact details
- Responsive grid layout

## 🚀 Build & Deploy

### Development
```bash
npm run dev
```

### Build for Production
```bash
npm run build
```

### Preview Production Build
```bash
npm run preview
```

## 🎨 Customization

### Colors
Modify the color scheme in `tailwind.config.js`:

```js
colors: {
  primary: {
    50: '#eff6ff',
    // ... more shades
  },
  success: {
    50: '#f0fdf4',
    // ... more shades
  }
}
```

### Animations
Custom animations are defined in `tailwind.config.js` and `src/App.css`.

## 📄 Available Routes

- `/` - Home page (landing page)
- `/seo-tools` - SEO Tools page (placeholder)
- `/signup` - Sign up page (placeholder)
- `/list-business` - List business page (placeholder)

## 🔧 Development

### Adding New Pages

1. Create a new component in `src/pages/`
2. Add the route in `src/App.tsx`
3. Update navigation in `src/components/Layout/Header.tsx`

### Adding New Components

1. Create the component in the appropriate directory
2. Export it from an index file if needed
3. Import and use in your pages

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For support, email support@growthseo.com or create an issue in the repository.

---

Built with ❤️ using modern web technologies
>>>>>>> 2e5b711 (homepage)
