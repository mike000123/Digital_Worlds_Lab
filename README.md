# Informational Systems Lab

A static, responsive website for Informational Systems Lab at Cyprus University of Technology.

## Run locally

Run `python -m http.server 8000` in this folder and visit `http://localhost:8000/`. No Node.js installation or build step is required. Opening `index.html` directly from disk shows the built-in text only, because browsers block loading the `content/` files that way.

## Publish with GitHub Pages

1. Upload the HTML files, `styles.css`, `script.js`, `content.js`, `.pages.yml`, `content/`, `assets/`, and `profile_pics/` to the root of a GitHub repository. `index.html` must be at the repository root.
2. In the repository, open **Settings → Pages**, choose **Deploy from a branch**, select the main branch and **/ (root)**, then save.
3. GitHub Pages will provide the publication URL. Publishing a public repository makes its uploaded files public.

`.gitignore` excludes local reference material and unused image drafts from Git commits. GitHub's browser upload does not apply `.gitignore`: omit those files manually when uploading through the website.

## Content and assets

- The supplied campus photograph is used in the homepage header.
- `profile_pics/Ioannis-enhanced.png` is an AI-enhanced version of a low-resolution supplied photograph. Verify likeness before public use; the local original is excluded from Git.
- Other student photographs are the supplied originals. Confirm permission and names before public release.
- The university logo and Ariana Polyviou's portrait are loaded from the university website, so they require an internet connection.
- The AGORA logo is an AI-processed transparent version of the supplied image; replace it if the original transparent logo becomes available. The RIGMETA logo is pending.
- Facebook and YouTube icons are placeholders until their URLs are supplied.
- Student biographies and some news, service, opportunity and project content await confirmation or further material. Check publication details, particularly entries marked in press, before launch.

The site is not automatically published by the files in this folder; GitHub Pages must be configured separately.

## Editing content (admin page)

Texts, people, projects, publications, news and contact details are stored in `content/*.json`. The administrator edits them at **`<site address>/admin`** (for example `https://username.github.io/repository/admin`). Saving there writes the change straight to this GitHub repository, and GitHub Pages updates the site in 1–2 minutes.

**One-time setup (repository owner)**

1. Make sure `admin/`, `content/`, `content.js` and `.pages.yml` are in the repository root.
2. Create an access token for the administrator: GitHub → **Settings → Developer settings → Personal access tokens → Fine-grained tokens → Generate new token**.
   - Repository access: **Only select repositories** → this repository.
   - Permissions → Repository permissions → **Contents: Read and write**.
   - Choose an expiration date (e.g. 1 year) and generate.
3. Send the token to the administrator privately. The administrator does not need a GitHub account. To revoke access, delete the token on GitHub.

**For the administrator**

1. Open `<site address>/admin`, paste the token once and press **Sign in** (the browser remembers it until **Sign out**).
2. Choose a section on the left: Home page, Research areas, People, Projects, Publications, News, Other pages, Contact & social media.
3. Edit the fields, add/delete items or move them with ↑ ↓, upload photos, then press **Save**.
4. Refresh the website after 1–2 minutes to see the change.

Every save is a commit, so any change can be undone from the repository history.

Writing tips: leave an empty line between paragraphs; write `*text*` for italics; web addresses become links automatically. People marked "Show in the home page carousel" appear in *Meet our people*. News filter buttons are created from the categories used.

**How it works.** `content.js` reads `content/*.json` and fills the marked parts of each page (`data-cms…` attributes), then loads `script.js`. The original text stays in the HTML as a fallback. The admin page builds its forms from `.pages.yml` and saves through the GitHub API. Page structure, menus and design are edited in the HTML/CSS files, not on the admin page. `admin/js-yaml.min.js` is the js-yaml library (MIT licence). The same `.pages.yml` also works with Pages CMS (app.pagescms.org) if a hosted editor is ever preferred.
