# Hanzala Faheem | Portfolio

Personal portfolio built with HTML5, CSS3 and vanilla JavaScript. No frameworks, no build step, no backend, so it runs on GitHub Pages as is.

## Structure
```
index.html   page content and SEO meta tags
style.css    design tokens, layout, responsive rules
script.js    mobile menu, scroll effects, contact form
assets/      profile.png, source CV image, and downloadable PDF
```

## Before you publish
1. **Profile and CV.** The hero uses `assets/profile.png`. The downloadable `assets/Hanzala_Faheem_CV.pdf` is created from the supplied `assets/cv.jpg`; replace the PDF if you update the source CV.
2. **Add project links.** In `index.html`, replace each `<span class="plink">` with
   `<a class="plink" href="https://github.com/USERNAME/REPO" target="_blank" rel="noopener">GitHub</a>`.
3. **Add GitHub and LinkedIn.** In the Contact section, replace the two `placeholder` items with real links.
4. Optionally set the final site URL in `<head>` by adding `<link rel="canonical" href="https://USERNAME.github.io/REPO/">`.

## Deploy to GitHub Pages
1. Create a repository on GitHub (for example `portfolio`, or `USERNAME.github.io` for a root URL). Set it to **Public**.
2. Upload the contents of this folder so `index.html` sits at the repository root. Use **Add file > Upload files** and drag everything in, then **Commit changes**. Or with Git:
   ```bash
   git init
   git add .
   git commit -m "Add portfolio"
   git branch -M main
   git remote add origin https://github.com/USERNAME/REPO.git
   git push -u origin main
   ```
3. Open **Settings > Pages**. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/ (root)`, then **Save**.
4. Wait one to two minutes. Your site will be live at `https://USERNAME.github.io/REPO/` (or `https://USERNAME.github.io/` for a `USERNAME.github.io` repository).
5. To update the site later, commit changes to `main`; Pages redeploys automatically.

## Contact form
GitHub Pages has no server, so the form does not send messages itself. It validates the fields and opens the visitor's email app with a prepared message to your address. To receive messages directly, connect a form service such as Formspree or Web3Forms and point the form's `action` to its endpoint.

## Testing locally
Open `index.html` in a browser, or run `python -m http.server` in this folder and visit `http://localhost:8000`.
