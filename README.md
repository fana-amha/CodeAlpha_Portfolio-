# CodeAlpha_Portfolio — Personal Portfolio Website

A clean, responsive personal portfolio built with **HTML5**, **CSS3**, and **vanilla JavaScript** for **Fana Amha**.

## Features

- **Responsive Layout**: Mobile-first CSS Grid and Flexbox sections for Hero, About, Skills, Projects, Resume, and Contact.
- **Smooth Scrolling & Animations**: Scroll progress bar, active navigation highlighting, `IntersectionObserver` reveal transitions, skill bar animations, and `prefers-reduced-motion` support.
- **Interactive UI**:
  - Dark / Light theme toggle with `localStorage` persistence
  - Filterable project showcase + Project Details modal
  - Print / Save Resume as PDF (`@media print` styling)
  - One-click email copy toast & validated contact form (Netlify Forms ready)

## Project Structure

```text
├── assets/
│   └── profile.jpg
├── index.html
├── styles.css
├── script.js
└── README.md
```

## Customization

1. Update your bio, project links, and resume timeline entries in `index.html`.
2. Update project modal highlights and repository URLs in `script.js`.
3. Adjust theme colors in the `:root` CSS variables inside `styles.css`.

## Deploying to GitHub (`CodeAlpha_Portfolio`) & GitHub Pages

```bash
git init
git add .
git commit -m "Initial portfolio build"
git branch -M main
git remote add origin https://github.com/fana-amha/CodeAlpha_Portfolio.git
git push -u origin main
```

To enable **GitHub Pages**:
1. Open your `CodeAlpha_Portfolio` repository on GitHub.
2. Go to **Settings -> Pages**.
3. Under **Build and deployment**, select **Deploy from a branch** -> `main` / `/ (root)` and click **Save**.

To deploy on **Netlify**:
- Drag and drop the project folder into Netlify Drop, or connect the `CodeAlpha_Portfolio` GitHub repository in Netlify.
