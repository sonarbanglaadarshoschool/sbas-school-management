# SBAS Public Website — Blogger Integration

Public website: https://sonarbanglaadarshoschool.blogspot.com/

## Admin workflow
1. Deploy the updated SBAS admin project to the existing GitHub repository as usual.
2. Sign in to the admin dashboard and open **Settings → Public Website Management**.
3. Add the school name, hero heading, school description, contact details and image URLs. Save the public website settings.
4. Use direct HTTPS image URLs. Recommended sizes are shown above every image URL field in the admin settings. Empty image fields are not displayed.
5. The public website reads only `publicPortal/config`. It does not read student, teacher, attendance, payment or result records.

## Add the public website code to Blogger
1. Sign in to Blogger and open the blog `sonarbanglaadarshoschool.blogspot.com`.
2. Open **Pages → New Page** and switch the editor to **HTML view**.
3. Open `BLOGGER-PUBLIC-SITE-CODE.html` from this project, copy its complete contents and paste them into the Blogger page HTML view.
4. Publish the page with the title **Home**. Blogger will create a page URL similar to `/p/home.html`.
5. To make the public website appear at the blog root (`https://sonarbanglaadarshoschool.blogspot.com/`), use Blogger **Settings → Errors and redirects → Custom redirects** to redirect `/` to `/p/home.html` if your Blogger interface permits the root redirect. Otherwise, use the published Home page as the primary website link until the Blogger theme's homepage routing is configured.

## Firebase configuration and access
- The Blogger code is preconfigured for Firebase project `sbas-2bfe2`.
- `firestore.rules` already allows an unauthenticated **get** of only `publicPortal/config`; listing the collection is denied. Authenticated active admins are the only users allowed to create/update/delete this config.
- If the live Firebase rules differ, publish the relevant `publicPortal` rule from this project's `firestore.rules` in Firebase Console. Keep the other existing rules and admin restrictions intact.
- The public site requires internet access and Firebase Firestore availability.

## Image link notes
Use a direct image file URL beginning with `https://` (JPG, PNG or WEBP). Recommended dimensions:
- School logo: 512 × 512 px, square
- Hero banner: 1920 × 800 px, wide landscape
- About image: 1200 × 900 px, landscape
- Gallery images 1–6: 1200 × 800 px, landscape

The browser scales images responsively, so these are recommendations rather than strict upload limits. Do not use private or sensitive student images on a public website without appropriate permission.
