# McDonald Chirumezani - Portfolio (Recovered Code)

This is the recovered source code from https://developer-portfolio-ue6y.vercel.app/
Downloaded on 2026-12-09 because the original Vercel / GitHub account was lost.

## Files
- `index.html` - main page
- `styles.css` - styling
- `script.js` - mobile menu + interactions
- `images/` - profile and project images, including the SmartSell POS and Social Hub screenshots

## How to edit
Open `index.html` in any editor (VS Code). Change text, projects, contact info, then save.
Open `index.html` in browser to preview, or run `npx serve .` in this folder.

## How to push to your NEW GitHub + deploy to your NEW Vercel

1. Create a new repo on github.com (e.g. `developer-portfolio`)
2. In this folder:
```
git init
git add .
git commit -m "Recover portfolio from live site"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/developer-portfolio.git
git push -u origin main
```
3. Go to vercel.com -> Add New Project -> Import your new repo -> Deploy (no build settings needed, static site).

Your old GitHub found in the code: https://github.com/Mackie-200
Check if you can still log into that account to get the true original repo with history.

## Note
This recovery gets you 100% of the visible site (HTML/CSS/JS/images).
If the original had a framework (React/Next) or hidden config files, those can't be restored from a live URL. This version is a static site and is ready to deploy as-is.
