// Rebuild the editable SVG with: node scripts/create-business-social.mjs
// Render with `qlmanage -t -s 1200 -o /private/tmp public/business-solutions-social-v1.svg`,
// then center-crop the square thumbnail with `sips -c 630 1200` into the public PNG.
import { readFile, writeFile } from 'node:fs/promises';

const mark = await readFile('public/2elogo.svg', 'utf8');
const paths = [...mark.matchAll(/<path\b[^>]*\/>/g)].map(match => match[0]).join('');
const bird = (x, y, size) => `<svg x="${x}" y="${y}" width="${size}" height="${size}" viewBox="26 64 1202 1060" aria-hidden="true">${paths}</svg>`;
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="1200" viewBox="0 0 1200 1200">
<rect width="1200" height="1200" fill="#FBF8F1"/><g transform="translate(0 285)"><rect y="615" width="1200" height="15" fill="#D7A72C"/>
<rect x="735" width="465" height="615" fill="#EEF1E8"/>
<rect x="768" y="78" width="384" height="471" rx="30" fill="#E4EADC"/>
${bird(1064, 99, 66)}
<g font-family="Avenir Next, Arial, sans-serif">
<text x="70" y="112" fill="#526A54" font-size="20" font-weight="800" letter-spacing="2">2E STUDIO  /  BUSINESS SOLUTIONS</text>
<text x="70" y="286" fill="#602B47" font-size="76" font-weight="800" letter-spacing="-3">Less busywork.</text>
<text x="70" y="380" fill="#788D72" font-size="76" font-weight="800" letter-spacing="-3">More business.</text>
<text x="73" y="466" fill="#675E57" font-size="24">Practical tools for the work behind your business.</text>
<text x="73" y="558" fill="#602B47" font-size="21" font-weight="700">jessie2e.com</text>
<rect x="797" y="186" width="326" height="128" rx="18" fill="#FFFDF9" stroke="#602B47" stroke-opacity=".15"/>
<text x="817" y="222" fill="#526A54" font-size="14" font-weight="800" letter-spacing="1">NEW INQUIRY</text>
<text x="817" y="267" fill="#602B47" font-size="22" font-weight="800">Details arrive once</text>
<path d="M832 345H1087" stroke="#788D72" stroke-width="3" stroke-dasharray="4 8"/>
${bird(942, 317, 45)}
<rect x="797" y="378" width="326" height="128" rx="18" fill="#F6DFCE" stroke="#602B47" stroke-opacity=".15"/>
<text x="817" y="415" fill="#526A54" font-size="14" font-weight="800" letter-spacing="1">READY FOR YOU</text>
<text x="817" y="461" fill="#602B47" font-size="22" font-weight="800">✓  Next step is clear</text>
</g></g></svg>`;
await writeFile('public/business-solutions-social-v1.svg', svg);
console.log('Wrote public/business-solutions-social-v1.svg');
