# Digital Worlds Lab

A static, responsive website for Digital Worlds Lab at Cyprus University of Technology.

## Run locally

Open `index.html` in a browser, or run `python -m http.server 8000` in this folder and visit `http://localhost:8000/`. No Node.js installation or build step is required.

## Publish with GitHub Pages

1. Upload the HTML files, `styles.css`, `script.js`, `assets/`, and `profile_pics/` to the root of a GitHub repository. `index.html` must be at the repository root.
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
