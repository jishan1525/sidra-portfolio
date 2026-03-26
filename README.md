# Sidra S. Khan — Portfolio

A personal portfolio website built with React + Tailwind CSS.

---

## 🚀 Quick Start

### 1. Install dependencies
```bash
npm install
```

### 2. Run locally
```bash
npm start
```
Opens at `http://localhost:3000`

---

## 📦 Build for Production
```bash
npm run build
```
Outputs to the `/build` folder — ready to deploy.

---

## 🌐 Hosting Options

### Option A — Vercel (Recommended, free)
1. Push this folder to a GitHub repo
2. Go to [vercel.com](https://vercel.com) → Import Project → Select your repo
3. Vercel auto-detects React. Click **Deploy**. Done ✅
4. Your site is live at `yourname.vercel.app`

### Option B — Netlify (Free)
1. Push to GitHub
2. Go to [netlify.com](https://netlify.com) → Add new site → Import from Git
3. Build command: `npm run build`
4. Publish directory: `build`
5. Click Deploy ✅

### Option C — GitHub Pages (Free)
1. Install gh-pages: `npm install --save-dev gh-pages`
2. Add to `package.json`:
   ```json
   "homepage": "https://yourgithubusername.github.io/sidra-portfolio",
   "scripts": {
     "predeploy": "npm run build",
     "deploy": "gh-pages -d build"
   }
   ```
3. Run: `npm run deploy`

---

## 📁 Project Structure

```
sidra-portfolio/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── About.jsx
│   │   ├── ClientWork.jsx
│   │   ├── Writing.jsx
│   │   ├── Contact.jsx
│   │   └── Footer.jsx
│   ├── App.jsx
│   ├── index.js
│   └── index.css
├── tailwind.config.js
├── postcss.config.js
└── package.json
```

---

## ✏️ Customisation

- **Add metrics**: Edit `ClientWork.jsx` — update the `highlights` array per client
- **Add articles**: Edit `Writing.jsx` — add entries to the `articles` array
- **Change colours**: Edit `tailwind.config.js` under `theme.extend.colors`
- **Add headshot**: Drop your photo in `/public/` and reference it in `Hero.jsx`

---

Built with ❤️ using React + Tailwind CSS
