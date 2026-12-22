# Practical 5 – GitHub Pages Deployment Guide

**Student Name:** Harshit Raj  
**ERP Number:** RU-26-01440  
**Course:** Web Development: HTML, CSS, and JavaScript (`RU-100-01-00002-V2`)  
**University:** Rungta International Skills University, Bhilai  

## Folder Structure
```text
Practical_5_Personal_Portfolio/
├── index.html
├── css/
│   └── style.css
├── images/
│   └── profile-photo.jpg
├── DEPLOYMENT_GUIDE.md
└── output_screenshot.png
```

## Steps to Deploy on GitHub Pages
1. Create a new **public** repository on GitHub (for example: `harshit-raj-portfolio`).
2. Open a terminal inside `Practical_5_Personal_Portfolio/` and run:
   ```bash
   git init
   git add .
   git commit -m "Add Practical 5 personal portfolio website"
   git branch -M main
   git remote add origin https://github.com/<your-username>/harshit-raj-portfolio.git
   git push -u origin main
   ```
3. On GitHub, open your repository **Settings → Pages**.
4. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
5. Select branch **`main`** and folder **`/ (root)`**, then click **Save**.
6. Wait 1–2 minutes and open the published link:
   `https://<your-username>.github.io/harshit-raj-portfolio/`
7. Test every section (**About Me**, **Education**, **Skills**, **Contact**) on both desktop and mobile screens to verify accessibility and responsiveness.
