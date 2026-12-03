# My portfolio

A plain HTML/CSS site — no build step, so GitHub Pages serves it as-is.

## 1. Make it yours

Open `index.html` and replace the placeholder text (look for `EDIT` comments):

- Your name in the `<title>`, the hero, the `YN` initials and the footer
- Projects: copy a `<li class="project">` block for each one
- Experience, About, skills, email and social links
- Put your résumé in this folder as `resume.pdf` (or delete that link)

To change colours or fonts, edit the variables at the top of `styles.css`.

To preview, just double-click `index.html` to open it in your browser.

## 2. Put it on GitHub Pages

**Option A — website at `https://<username>.github.io`** (recommended for a portfolio)

1. Sign in to GitHub and create a new **public** repository named exactly `<username>.github.io` (use your GitHub username).
2. On the repo page, click **Add file → Upload files**, drag in `index.html`, `styles.css`, `script.js` (and `resume.pdf`), then **Commit changes**.
3. Go to **Settings → Pages**. Under *Build and deployment*, set Source to **Deploy from a branch**, Branch **main**, folder **/ (root)**, and **Save**.
4. Wait a minute or two, then visit `https://<username>.github.io`.

**Option B — any repo name** (site at `https://<username>.github.io/<repo-name>`): same steps with any repo name.

**Using git on the command line instead:**

```bash
cd portfolio
git init
git add .
git commit -m "First version of my portfolio"
git branch -M main
git remote add origin https://github.com/<username>/<username>.github.io.git
git push -u origin main
```

Then do step 3 above. Every later `git push` updates the live site within a minute or so.

## Custom domain (optional)

In **Settings → Pages → Custom domain**, enter your domain, then add the DNS records GitHub shows you at your domain registrar.
