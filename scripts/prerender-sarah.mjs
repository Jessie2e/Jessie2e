import { createServer } from 'vite';
import { renderToString } from 'react-dom/server';
import { createElement } from 'react';
import { readFile, writeFile, mkdir, readdir, unlink } from 'node:fs/promises';
const server = await createServer({ server: { middlewareMode: true, hmr: false, ws: false }, appType: 'custom' });
try {
  const template = await readFile('dist/index.html', 'utf8');
  const { default: Home } = await server.ssrLoadModule('/src/App.jsx');
  await writeFile('dist/index.html', template.replace('<div id="root"></div>', `<div id="root">${renderToString(createElement(Home))}</div>`));
  for (const [module, path, className] of [
    ['SarahPickett', 'work/sarah-pickett', 'sp-case'],
    ['SystemicSolutions', 'work/systemic-solutions', 'sp-case ss-case'],
    ['SudsScissors', 'work/suds-scissors', 'sp-case suds-case'],
    ['DCGLandManagement', 'work/dcg-land-management', 'sp-case dcg-case'],
    ['GlazedPotteryShop', 'work/glazed-pottery-shop', 'glazed-case'],
    ['WebsiteCare', 'website-care', 'care-guide-page'],
    ['Resources', 'resources', 'resources-page'],
    ['AIDiscoveryGuide', 'resources/ai-discovery-guide', 'ai-discovery-guide'],
    ['InTheWoods', 'work/in-the-woods', 'case-study'],
    ['SodaShop41', 'work/soda-stop-concept', 'soda-case'],
    ['SusanRipp', 'work/susan-ripp', 'susan-case'],
    ['ErynDavis', 'work/eryn-davis', 'eryn-case'],
    ['AlabamaWebsiteDesign', 'alabama-website-design', 'alabama-landing-page'],
    ['NoFussWebsites', 'no-fuss-websites', 'no-fuss-landing-page'],
    ['BusinessSolutions', 'business-solutions', 'business-solutions'],
  ]) {
    const { default: Page } = await server.ssrLoadModule(`/src/components/${module}.jsx`);
    const rendered = renderToString(createElement(Page));
    const start = rendered.indexOf(`<div class="${className}">`);
    if (start < 0) throw new Error(`Missing prerender root for ${module}`);
    const head = rendered.slice(0, start);
    const body = rendered.slice(start);
    let html = template.replace(/<title>[\s\S]*?<\/title>/, '')
      .replace(/<link\b[^>]*rel="canonical"[^>]*>/g, '')
      .replace(/<meta\b[^>]*(?:name="(?:description|twitter:(?:card|title|description|image|image:alt))"|property="og:(?:title|description|url|image|image:width|image:height|image:type|image:alt)")[^>]*>/g, '');
    html = html.replace('</head>', `${head}</head>`).replace('<div id="root"></div>', `<div id="root">${body}</div>`);
    await mkdir(`dist/${path}`, { recursive: true });
    await writeFile(`dist/${path}/index.html`, html);
    console.log(`Prerendered /${path} with crawlable content and unique metadata.`);
  }
  // Preserve raw recordings and screenshots locally; publish the page-specific social image.
  for (const name of await readdir('dist/sarahpickettvoice')) {
    if (/\.(png|mov)$/i.test(name) && name !== '2eStudio-SarahPickettFB.png') await unlink(`dist/sarahpickettvoice/${name}`);
  }
  const imageReport = JSON.parse(await readFile('performance-image-report.json', 'utf8'));
  for (const { source } of imageReport) await unlink(`dist${source}`).catch(error => { if (error.code !== 'ENOENT') throw error; });
  async function removeRawRecordings(directory) {
    for (const entry of await readdir(directory, { withFileTypes: true })) {
      const path = `${directory}/${entry.name}`;
      if (entry.isDirectory()) await removeRawRecordings(path);
      else if (entry.name.endsWith('.mov')) await unlink(path);
    }
  }
  await removeRawRecordings('dist');
} finally { await server.close(); }
