# MadTech Solutions website

One page of about 15,000 live 3D blocks that rebuild themselves into whatever each section is about.

- `frontend/` Vite, React and Three.js. `npm run dev`, `npm run build` (also prerenders every page for search engines).
- `api/contact.js` sends the enquiry form by email on Vercel (`SMTP_USER`, `SMTP_PASS`, `CONTACT_EMAIL_RECEIVER`).
- `backend/` the older Express server, not used on Vercel.
- `tools/blocks/shapes.py` makes the block models (needs numpy and scipy).

## Changing things

| To change | Edit |
| --- | --- |
| Projects | `frontend/src/data/projects.js`, plus `public/shots/<id>.webp` (1280x800) and `<id>-s.webp` (768x480) |
| Home page words | `frontend/src/data/home.js` and `components/Home.jsx` |
| Phone, email, company details | `frontend/src/data/siteContent.js` |
| Colours, and what the blocks build in each section | `frontend/src/world/scenes.js` |
| Block models | `python3 tools/blocks/shapes.py OUT` and `N=6000 python3 tools/blocks/shapes.py OUT` for phones, then copy each `blocks.json` to `frontend/public/blocks/blocks.json` and `blocks-s.json` |
