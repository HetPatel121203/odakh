// Walks the built site like a visitor, on five screen sizes. Run: npm run build, serve ./out on 4180, then npm test
import { chromium } from 'playwright-core';
const B = process.env.URL || 'http://127.0.0.1:4180', shots = process.env.SHOTS;
const sizes = { small: [320, 640], phone: [390, 844], tablet: [768, 1024], laptop: [1024, 768], desktop: [1440, 900] };
const pages = ['/', '/work/', '/plans/', '/free-page-check/'];
const bad = []; let n = 0;
const ok = (name, pass, info = '') => { n++; if (!pass) bad.push(`${name} ${info}`); };
const browser = await chromium.launch({ channel: 'chrome' });
const lum = `(c)=>{const [r,g,b]=c.match(/[\\d.]+/g).map(Number).map(v=>{v/=255;return v<=.03928?v/12.92:((v+.055)/1.055)**2.4});return .2126*r+.7152*g+.0722*b}`;

await Promise.all(Object.entries(sizes).map(async ([size, [width, height]]) => {
  const touch = width < 900;
  const ctx = await browser.newContext({ viewport: { width, height }, hasTouch: touch, isMobile: touch });
  const p = await ctx.newPage();
  p.on('console', (m) => m.type() === 'error' && bad.push(`${size} console: ${m.text()}`));
  p.on('pageerror', (e) => bad.push(`${size} crash: ${e.message}`));
  p.on('response', (r) => r.status() >= 400 && bad.push(`${size} ${r.status()} ${r.url()}`));
  for (const path of pages) {
    const at = `${size} ${path}`;
    await p.goto(B + path, { waitUntil: 'networkidle' });
    const H = await p.evaluate(() => document.documentElement.scrollHeight);
    for (let y = 0; y < H; y += height * 0.8) { await p.evaluate((v) => scrollTo(0, v), y); await p.waitForTimeout(60); }
    for (const f of await p.locator('.strip figure').all()) await f.scrollIntoViewIfNeeded();
    await p.waitForTimeout(200); await p.waitForLoadState('networkidle');
    const r = await p.evaluate(`(()=>{
      const L=${lum}, vis=e=>{const b=e.getBoundingClientRect();return b.width&&b.height&&getComputedStyle(e).visibility!=='hidden'};
      const out={wide:document.documentElement.scrollWidth-innerWidth,h1:document.querySelectorAll('h1').length,title:document.title,desc:!!document.querySelector('meta[name=description]')?.content};
      out.broken=[...document.images].filter(i=>vis(i)&&!(i.complete&&i.naturalWidth)).map(i=>i.src);
      out.small=[...document.querySelectorAll('a,button,input,summary')].filter(e=>vis(e)&&!e.classList.contains('skip')).filter(e=>{const b=e.getBoundingClientRect();return b.height<43.5||b.width<43.5}).map(e=>e.textContent.slice(0,30)||e.outerHTML.slice(0,60));
      out.noname=[...document.querySelectorAll('a,button')].filter(e=>vis(e)&&!(e.getAttribute('aria-label')||e.textContent.trim()||e.querySelector('img[alt]:not([alt=""])'))).length;
      out.noalt=[...document.images].filter(i=>!i.hasAttribute('alt')).length;
      out.cut=[...document.querySelectorAll('h1,h2,h3,p,b,span,a,button,summary,label')].filter(e=>vis(e)&&e.scrollWidth>e.clientWidth+2&&getComputedStyle(e).display!=='inline').map(e=>e.className+':'+e.textContent.slice(0,40));
      const bg=e=>{for(;e;e=e.parentElement){const c=getComputedStyle(e).backgroundColor;if(c!=='rgba(0, 0, 0, 0)')return c}return 'rgb(255,255,255)'};
      out.faint=[...document.querySelectorAll('*')].filter(e=>vis(e)&&[...e.childNodes].some(c=>c.nodeType===3&&c.data.trim())&&!e.classList.contains('skip')).filter(e=>{const a=L(getComputedStyle(e).color),b=L(bg(e));return (Math.max(a,b)+.05)/(Math.min(a,b)+.05)<4.5}).map(e=>e.textContent.slice(0,30));
      out.tiny=[...document.querySelectorAll('*')].filter(e=>vis(e)&&[...e.childNodes].some(c=>c.nodeType===3&&c.data.trim())&&parseFloat(getComputedStyle(e).fontSize)<14).map(e=>e.textContent.slice(0,30));
      return out})()`);
    ok(at + ' no sideways scroll', r.wide <= 0, r.wide); ok(at + ' one h1', r.h1 === 1, r.h1); ok(at + ' title+description', r.title.includes('Odakh') && r.desc, r.title);
    for (const k of ['broken', 'small', 'cut', 'faint', 'tiny']) ok(`${at} ${k}`, r[k].length === 0, JSON.stringify([...new Set(r[k])].slice(0, 6)));
    ok(at + ' names', r.noname + r.noalt === 0, `${r.noname}/${r.noalt}`);
    if (shots) { await p.evaluate(() => scrollTo(0, 0)); await p.screenshot({ path: `${shots}/${size}${path.replace(/\//g, '_')}.png`, fullPage: true }); }
  }

  // A visitor's journey
  await p.goto(B + '/', { waitUntil: 'networkidle' });
  await p.locator('.strip .thumb').first().click(); ok(size + ' viewer opens', await p.locator('.viewer[open]').isVisible());
  await p.waitForTimeout(500); ok(size + ' reel plays full screen', await p.evaluate(() => { const v = document.querySelector('.viewer[open] video'); return v && !v.paused && v.currentTime > 0; }));
  await p.getByRole('button', { name: 'Next' }).click(); ok(size + ' next', (await p.locator('.viewer-top span').innerText()).startsWith('Premium launch'));
  await p.keyboard.press('ArrowLeft'); await p.getByRole('button', { name: 'Previous' }).click(); ok(size + ' previous wraps round', (await p.locator('.viewer-top span').innerText()).startsWith('How it'));
  await p.keyboard.press('Escape'); ok(size + ' Esc closes', !(await p.locator('.viewer[open]').count()));
  const nm = 'Patel & Sons “100%” ફરસાણ';
  await p.locator('.sample input').fill(nm); ok(size + ' name shows on sample', (await p.locator('.page .who b').innerText()) === nm); ok(size + ' name shows on ad', (await p.locator('.ad .who b').textContent()) === nm);
  for (const t of ['Fashion', 'Footwear', 'Manufacturing', 'Something else', 'Food']) { await p.locator('.sample .chip', { hasText: t }).click(); ok(`${size} feed ${t}`, (await p.locator('.feed .thumb').count()) === 6); }
  await p.locator('.sample .chip', { hasText: 'Footwear' }).click();
  await p.locator('.feed .thumb').nth(4).click(); ok(size + ' feed opens', await p.locator('.viewer[open]').isVisible()); await p.getByRole('button', { name: 'Close' }).click();
  await p.locator('.plan-rows a').nth(2).click(); await p.waitForURL('**/plans/'); if (width < 900) ok(size + ' Pro picked', (await p.locator('.plan:visible .price strong').innerText()) === '₹29,999'); else ok(size + ' three plans side by side', (await p.locator('.plan:visible').count()) === 3);
  if (width < 900) for (const [t, c] of [['Basic', '₹9,999'], ['Growth', '₹15,999'], ['Pro', '₹29,999']]) { await p.locator('.switch button', { hasText: t }).click(); ok(`${size} plan ${t}`, (await p.locator('.plan:visible .price strong').innerText()) === c); }
  await p.locator('summary').nth(1).click(); ok(size + ' question opens', await p.getByText('You approve the scripts').isVisible());
  await p.getByRole('link', { name: 'Ask about Pro' }).click(); await p.waitForURL('**/free-page-check/');
  const want = `Hi Odakh, I run ${nm}, a footwear business in Ahmedabad. Please check my page and tell me about the Pro plan.`;
  ok(size + ' message kept', (await p.locator('.msg').innerText()) === want, await p.locator('.msg').innerText());
  const href = new URL(await p.locator('.wa').getAttribute('href')); ok(size + ' WhatsApp text exact', href.host === 'wa.me' && href.searchParams.get('text') === want, href.href);
  await p.locator(width < 900 ? '.tabs' : '.top-links').getByRole('link', { name: 'Work' }).click(); await p.waitForURL('**/work/');
  for (const [t, c] of [['Posts', 16], ['Shoots', 15], ['Reels', 5]]) { await p.locator('.switch button', { hasText: t }).click(); ok(`${size} work ${t}`, (await p.locator('.wall .thumb').count()) === c); }
  await p.goBack(); ok(size + ' back button', p.url().includes('free-page-check'));
  await p.locator('.logo').click(); await p.waitForURL(B + '/'); ok(size + ' logo goes Home', true);
  await ctx.close();
}));
// Motion off, and the 404 page
const calm = await (await browser.newContext({ reducedMotion: 'reduce', viewport: { width: 390, height: 844 } })).newPage(); await calm.goto(B + '/', { waitUntil: 'networkidle' }); await calm.waitForTimeout(400);
ok('motion off: clips stay still', await calm.evaluate(() => [...document.querySelectorAll('video')].every((v) => v.paused)));
await calm.goto(B + '/404.html'); ok('404 page', await calm.getByRole('link', { name: 'Go to Home' }).isVisible());
if (process.env.LAUNCH) ok('WhatsApp number is set', /wa\.me\/\d{11,}/.test(await (await fetch(B + '/free-page-check/')).text()));
await browser.close();
console.log(`${n - bad.length < 0 ? 0 : n - bad.length} of ${n} checks passed`); if (bad.length) { console.log(bad.join('\n')); process.exitCode = 1; }
