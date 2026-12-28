# Masiko Mamba’s portfolio

Open [index.html](index.html) locally. There is no build step, package installation or API key. To preview over HTTP from this folder, run `python -m http.server 8000 --bind 127.0.0.1` and open http://127.0.0.1:8000/.

## Add a repository or demo

1. Open [links.js](links.js) and find the entry for the project. The IDs match [projects.js](projects.js).
2. Paste a public HTTPS URL between the quotes after `repo` or `demo`. For example, the compiler entry could look like this.

   ```js
   'compiler': { repo: 'https://github.com/owner/project', demo: '' },
   ```

3. Save and reload. Links appear on both the card and detail view. Empty fields stay hidden. Before using a link in an application, test it while signed out. Keep work repositories, evaluation models and personal media private unless cleared for sharing.

## Tailor an application

- Each project has a short summary, a stack and technical notes in [projects.js](projects.js). The first six entries appear on the homepage. Reorder those six freely. To feature a different project, supply an illustration in `assets/<id>.svg` with a 600 by 318 viewBox. The original six illustrations are conceptual.
- After hosting, open a project and copy the address bar URL to share just that project. The fragment for the compiler is `#project/compiler`. A local file path only works on your computer.
- The name, availability, profile links, experience, education and contact information are in [index.html](index.html). Update the email in the visible text and the mailto link together. Replace the résumé PDF under the same filename to update both buttons.
- Verify dates, current roles, public contact details and project claims before sharing. The résumé includes a phone number. SPTC user counts differ between previous versions, so the website omits that number.

## Files for static hosting

When publishing a change to scripts, styles or illustrations, replace the current `?v=4529e42` suffix in `index.html`, `styles.css` and `app.js` with a new shared version, such as `?v=20261229`. This gives returning browsers fresh asset URLs. Keep the filenames on disk unchanged.

Use `index.html`, `styles.css`, `app.js`, `projects.js`, `links.js`, `mark.svg`, the résumé PDF, the seven SVGs directly in `assets/` and `assets/images/Professional_headshot.jpeg`. Preserve the directories and filename capitalization. The older illustration files in `assets/images/` are unreferenced.

The preview uses the portfolio’s previously saved headshot, résumé and professional background. The GitHub profile uses the username from the portfolio repository. No external services, tracking scripts or fonts load on page view.
