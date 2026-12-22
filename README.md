# I.T_Buddy Website — Upgrade 2.0

A responsive static website for I.T_Buddy. Built with HTML, CSS and vanilla JavaScript; no framework or build step is required.

## Included
- Responsive desktop, tablet and mobile layout
- Mobile navigation with keyboard Escape support
- Six service categories
- About/approach section and three-step process
- Expandable FAQ section
- WhatsApp enquiry links and floating contact shortcut
- SEO description, social preview metadata and accessibility skip link
- Reduced-motion support

## Before publishing
1. Open `script.js` and verify `WHATSAPP_NUMBER` is correct. Use country code + phone number, digits only (no `+`, spaces or punctuation).
2. Verify the Instagram profile URL in `index.html`.
3. Review every service and remove anything you are not currently offering.
4. Confirm your service area and availability with customers before promising visits.
5. Test the site on a phone and desktop, including both WhatsApp buttons.

## Publish / update using Git
If this folder is already connected to your GitHub repository:
```bash
git status
git add index.html styles.css script.js README.md
git commit -m "Upgrade I.T_Buddy website design and features"
git push
```

If you are setting up a new repository, create it on GitHub, then:
```bash
git init
git add .
git commit -m "I.T_Buddy website upgrade"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git
git push -u origin main
```
Enable GitHub Pages from **Settings → Pages → Deploy from a branch → main → /(root)**.

## Safety and service scope
Only advertise services you can currently deliver. Perform cybersecurity testing only on systems you own or have explicit written permission to assess, with an agreed scope. Never request or store customer passwords or OTPs. Smart-home and electrical work must be limited to work you are qualified to perform.
