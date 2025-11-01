# Prasanth - Business & Data Analyst Portfolio

A modern, responsive personal portfolio website built with React and Tailwind CSS.

## 🚀 Features

- **Modern Design**: Clean, professional analytics theme with teal accents
- **Dark/Light Mode**: Smooth theme toggle with localStorage persistence
- **Fully Responsive**: Optimized for desktop, tablet, and mobile devices
- **Smooth Animations**: Framer Motion for elegant transitions and effects
- **Accessibility**: Proper ARIA labels, keyboard navigation, and high contrast
- **SEO Optimized**: Meta tags and semantic HTML structure
- **Fast Performance**: Built with Vite for lightning-fast development and builds

## 🛠️ Tech Stack

- **React 18** - UI library
- **Tailwind CSS** - Utility-first styling
- **Framer Motion** - Animation library
- **Vite** - Build tool and dev server
- **Lucide React** - Icon library

## 📦 Installation

1. Install dependencies:
```bash
npm install
```

2. Start development server:
```bash
npm run dev
```

3. Build for production:
```bash
npm run build
```

4. Preview production build:
```bash
npm run preview
```

## 🚀 Deployment

### Vercel (Recommended)

1. Install Vercel CLI:
```bash
npm i -g vercel
```

2. Deploy:
```bash
vercel
```

Or connect your GitHub repository to Vercel for automatic deployments.

### Netlify

1. Build the project:
```bash
npm run build
```

2. Drag and drop the `dist` folder to Netlify or use Netlify CLI:
```bash
netlify deploy --prod --dir=dist
```

## 📂 Project Structure

```
portfolio/
├── public/              # Static assets
│   ├── mypic.jpg       # Profile picture
│   ├── *.JPG           # Project screenshots
│   └── Updatedresume.pdf
├── src/
│   ├── components/      # React components
│   │   ├── Header.jsx
│   │   ├── Hero.jsx
│   │   ├── About.jsx
│   │   ├── Skills.jsx
│   │   ├── Projects.jsx
│   │   ├── Contact.jsx
│   │   └── Footer.jsx
│   ├── context/         # React context
│   │   └── ThemeContext.jsx
│   ├── App.jsx          # Main app component
│   ├── main.jsx         # Entry point
│   └── index.css        # Global styles
├── index.html
├── package.json
├── vite.config.js
└── tailwind.config.js
```

## 🎨 Customization

### Colors
Edit `tailwind.config.js` to change the primary color (currently teal `#14b8a6`).

### Content
Update the content in each component file:
- **Hero.jsx** - Main headline and tagline
- **About.jsx** - About me section
- **Skills.jsx** - Skills and tools
- **Projects.jsx** - Project cards and links
- **Contact.jsx** - Contact information

### Images
Replace images in the `public/` folder with your own.

## 📧 Contact

Feel free to reach out for collaborations or opportunities!

- **Email**: pras14001@gmail.com
- **GitHub**: [@Prasanth14-afk](https://github.com/Prasanth14-afk)
- **LinkedIn**: [Prasanth Kumar](https://www.linkedin.com/in/prasanthkumar525/)

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

Made with ❤️ by Prasanth · Last updated: November 2025
