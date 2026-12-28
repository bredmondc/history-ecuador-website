// Makes the 1200x630 share images listed in cards.json and prints each page's preview tags.
// Usage: node share/generator/make.js [slug]     (needs: npm install playwright)
const fs = require('fs');
const path = require('path');
const { pathToFileURL } = require('url');
const { chromium } = require('playwright');

const SITE = 'https://historyofecuador.com';
const only = process.argv[2];
const cards = JSON.parse(fs.readFileSync(path.join(__dirname, 'cards.json'), 'utf8'))
  .filter(card => !only || card.slug === only);
if (!cards.length) throw new Error(`No card called "${only}" in cards.json`);

const esc = s => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

const tags = card => {
  const image = `${SITE}/share/${card.slug}.png`;
  const alt = `${card.title}. A drawing of Ecuador from the side: the Galápagos Islands, the Pacific, the coast and the Andes.`;
  return `<!-- Link preview: made by share/generator, see its README -->
<link rel="canonical" href="${card.url}">
<meta property="og:type" content="${card.type}">
<meta property="og:site_name" content="History of Ecuador">
<meta property="og:locale" content="en_US">
<meta property="og:url" content="${card.url}">
<meta property="og:title" content="${esc(card.title)}">
<meta property="og:description" content="${esc(card.description)}">
<meta property="og:image" content="${image}">
<meta property="og:image:type" content="image/png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${esc(alt)}">
<meta name="twitter:card" content="summary_large_image">`;
};

(async () => {
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
    for (const card of cards) {
      await page.goto(pathToFileURL(path.join(__dirname, 'card.html')).href);
      const problem = await page.evaluate(async ({ title, line, header }) => {
        if (header) document.querySelector('header').textContent = header;
        const h1 = document.querySelector('h1');
        const text = document.querySelector('main');
        h1.textContent = title;
        document.querySelector('main p').textContent = line;
        await document.fonts.ready;
        const loaded = [...document.fonts].filter(f => f.status === 'loaded').map(f => f.family.replace(/"/g, ''));
        if (!loaded.includes('Libre Caslon Text') || !loaded.includes('Source Sans 3')) return 'the fonts did not load';
        // Shrink long titles until the text clears the mountains
        let size = 92;
        while (text.getBoundingClientRect().bottom > 350 && size > 52) h1.style.fontSize = `${--size}px`;
        return text.getBoundingClientRect().bottom > 350 ? 'the title or line is too long' : null;
      }, card);
      if (problem) throw new Error(`${card.slug}: ${problem}`);
      await page.screenshot({ path: path.join(__dirname, '..', `${card.slug}.png`) });
      console.log(`\nshare/${card.slug}.png\n\n${tags(card)}`);
    }
  } finally {
    await browser.close();
  }
})().catch(error => { console.error(error.message); process.exit(1); });
