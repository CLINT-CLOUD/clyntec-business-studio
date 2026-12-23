# Clyntec Business Studio

Static web app (HTML, CSS, JavaScript) that stores its data in Firebase (project `clyntec-erp`).

## Deploy on GitHub Pages
1. Create a new repository (GitHub Free needs it to be **public** for Pages).
2. Upload every file in this folder, including `.nojekyll`.
3. Settings > Pages > Source: **Deploy from a branch**, branch `main`, folder `/ (root)`.
4. Open `https://USERNAME.github.io/REPOSITORY/`.
5. Firebase console > Authentication > Settings > Authorized domains > add `USERNAME.github.io`.
6. Firestore > Rules: paste `firestore.rules` and Publish.

Never commit backups or exported data. The Firebase web config in `cloud.js` is meant to be public; the security rules protect the data.
