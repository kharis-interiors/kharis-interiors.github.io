# Kharis Essentials and Interiors: Portfolio Website

A simple, fast portfolio website for **Kharis Essentials and Interiors**, serving clients at home and abroad.
It is plain HTML, CSS and JavaScript: no build tools, no frameworks, nothing to install.
It can be hosted free on **GitHub Pages**.

```
index.html               the page
assets/css/style.css     colours, fonts and layout
assets/js/projects.js    YOUR PROJECT LIST (edit this to add photos)
assets/js/main.js        menu, project grid and photo viewer
assets/img/              logo, favicon and portrait
assets/img/projects/     put your project photos here
```

---

## 1. Put the site on GitHub

The site address will be **https://kharis-interiors.github.io**. For GitHub to give that exact address:
- the GitHub **account** must be named `kharis-interiors` (a personal account, or a free organization
  with that name, created at github.com/organizations/new), and
- the **repository** must be named exactly `kharis-interiors.github.io`.

### Option A: in the browser (no software needed)
1. Sign in to the `kharis-interiors` account at github.com and click **New repository**.
   (If it is an organization, choose `kharis-interiors` as the **Owner**.)
2. Name it exactly `kharis-interiors.github.io`, set it to **Public**, and click **Create repository**.
3. On the new repository page, click **uploading an existing file**.
4. Drag in **everything inside this folder** (`index.html`, `README.md` and the `assets` folder).
   Keep the folder structure as it is. `index.html` must sit at the top level, not inside another folder.
5. Click **Commit changes**.

### Option B: with Git on your computer
```bash
cd path/to/this/folder
git init
git add .
git commit -m "Kharis Interiors portfolio website"
git branch -M main
git remote add origin https://github.com/kharis-interiors/kharis-interiors.github.io.git
git push -u origin main
```

## 2. Turn on GitHub Pages (make the site live)
1. In the repository, open **Settings** and then **Pages** (left menu).
2. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
3. Choose branch **main** and folder **/ (root)**, then click **Save**.
4. Wait a minute or two, then refresh. The address appears at the top of the Pages screen:
   `https://kharis-interiors.github.io`
   If it shows `https://kharis-interiors.github.io/something/` instead, the repository name is not
   exactly `kharis-interiors.github.io`: rename it under **Settings → General**.

> GitHub sometimes renames these menus. If yours look different, see GitHub's help page
> "Configuring a publishing source for your GitHub Pages site".

## 3. Add your project photos (from Instagram / Facebook)
1. Save the photos you want to show (best quality you have, about 1600px wide, JPG).
2. Give them simple names with no spaces, e.g. `modern-living-room.jpg`, and put them in `assets/img/projects/`.
3. Open `assets/js/projects.js` and fill in one line per project:
   ```js
   { title: "Modern Living Room", category: "Residential", image: "modern-living-room.jpg", wide: true },
   ```
   - `wide: true` makes a photo take two columns; good for landscape photos.
   - `full: true` makes a photo take the whole row.
   - Add or remove lines as you like. Empty `image: ""` lines show as blank frames, so delete any you don't use.
4. Upload or push the changed files. The site updates in a minute or two.

## 4. Things to update
- **Facebook link:** in `index.html` there are two Facebook links (search for `facebook-link` and `fb-link`).
  Replace both addresses with your page's own Facebook address. They currently open a Facebook search for
  "Kharis Essentials and Interiors".
- **Text:** all the words are in `index.html`. Edit and save.
- **Portrait:** replace `assets/img/kharis-nwosu.jpg` with another photo of the same name.

## 5. Getting found on Google (SEO)
The site already includes a search title and description, keywords in the headings, image descriptions,
social-sharing previews, business details for Google (structured data), `robots.txt` and `sitemap.xml`.
After the site is live:
1. Open **Google Search Console** (search.google.com/search-console), add the property
   `https://kharis-interiors.github.io/` and verify it (the "HTML tag" method: paste the tag into
   `index.html` inside `<head>`).
2. Under **Sitemaps**, submit `sitemap.xml`.
3. Put the website link in your Instagram and Facebook bios: links from your own pages help.
4. For each new project photo, give it a clear title and category in `assets/js/projects.js`;
   these become the image descriptions Google reads. Update `<lastmod>` in `sitemap.xml` when you add work.

## 6. Custom domain (optional)
If you buy a domain (e.g. `kharisinteriors.com`), add it under **Settings → Pages → Custom domain**
and follow GitHub's instructions for the DNS records at your domain provider.
Then replace `https://kharis-interiors.github.io` with the new address in `index.html`, `robots.txt` and `sitemap.xml`.

---
**Contact on the site:** +234 813 254 2031 (WhatsApp) · Kharisnwosu@gmail.com ·
Instagram @kharis_essentials_interiors · Facebook: Kharis Essentials and Interiors
