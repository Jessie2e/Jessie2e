# Portfolio refinements — local review preview

Preview: `http://127.0.0.1:4187/` and `http://127.0.0.1:4187/work/systemic-solutions/`

## Verified locally

- Systemic case study uses the client screenshots supplied on December 30. The unrelated Sarah screenshot was excluded. Eight JPG screenshots total about 0.7 MB; the silent 22-second MP4 is 1.4 MB, 480 × 252 at 30 fps, with no audio track. It loads on demand, has a poster and native play/pause controls, and does not autoplay.
- The branded social image is `public/portfolio/systemic/social-v1.png`, 1200 × 630, about 302 KB. It uses the client’s existing approved social composition rather than a stretched page screenshot; the logo, butterfly, service, location, and short message are readable with safe margins. The case route has unique title, description, canonical, Open Graph, and Twitter metadata in prerendered HTML.
- At 390, 768, and 1280 CSS px, the case study has no horizontal document overflow. Tinted section backgrounds span the viewport. At 390 px, the footer uses two link columns and the mobile gallery cards are 263 px wide.
- Review feedback applied: the three mobile examples are centered at desktop width, with no gallery arrows; the row remains swipeable on phones. The light-purple result background spans the full 1185 px desktop viewport and the full 390 px phone viewport. Both widths remain free of document overflow.
- The homepage Systemic portfolio card now uses the client's existing butterfly and mark assets in a wide preview composition. The navigation and hero fill the same 9:4 image stage as adjacent cards without cropping the butterfly. The old narrow screenshot remains in the case study, where its taller format fits. The divider below the purple result section is removed.
- Final homepage review merged the four small-project offerings into the “Less busywork. More business.” section, placed the “Already have a website?” introduction below its heading, retained both inquiry and Business Solutions links, and changed the Glazed example text to light green for contrast on plum. The section and pricing link were inspected at desktop and phone widths without document overflow.
- The mobile Work menu opens and includes Systemic Solutions. The case-study video played and paused through its native controls in the local browser. The homepage retains its inquiry form and the existing Formspree endpoint in `ProjectInquiry.jsx`; no test inquiry was sent.
- `npm run build`, `npm run check:site`, `npm run lint`, and `git diff --check` pass. The site check covers all 16 sitemap routes and local asset links.

## Publication authorization and remaining checks

- Jessie reviewed the local preview and authorized publication on December 30, 2026, including the Systemic Solutions case study. Its client site is live; earlier project notes alone did not establish portfolio approval.
- Jessie requested removal of the footer credit. That direct request takes precedence over the repository checklist's default credit wording.
- Complete final-domain HTTP/MIME and crawler checks, social debugger checks where accessible, and live navigation/form checks after deployment. Record those outcomes below.
- Only one genuine client testimonial was found in the existing website code (Sarah Pickett). The homepage uses one verbatim excerpt; additional quotes need verified source wording and permission before they can be added.

## Production verification

Pending deployment and final-domain checks.
