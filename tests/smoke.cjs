const assert = require('node:assert/strict');
const { existsSync } = require('node:fs');
const { resolve } = require('node:path');
const { pathToFileURL, fileURLToPath } = require('node:url');
const { chromium } = require('playwright');

const pages = ['index', 'method', 'videos', 'company', 'contact', 'partner-contact', 'partner', 'ceo', 'history', 'vision', 'esg', 'vr', 'cert', 'spec', 'catalog', 'faq', 'public', 'news', 'press'];
const base = pathToFileURL(resolve(__dirname, '..') + '/');
const services = ['roof', 'wall', 'floor', 'air'];

async function check(page, name, width) {
  const url = new URL(name + '.html', base);
  await page.goto(url.href, { waitUntil: 'domcontentloaded' });
  await page.evaluate(() => document.fonts.ready);
  const links = await page.locator('a[href]').evaluateAll(items => items.map(a => a.href));
  const label = name + ' @ ' + width;
  assert.ok(await page.locator('main').isVisible(), label + ' main');
  assert.ok(links.includes('tel:1599-7041'), label + ' phone');
  for (const target of pages) {
    if (target === name) continue;
    assert.ok(links.some(link => new URL(link).pathname.endsWith('/' + target + '.html')),
      label + ' missing navigation to ' + target);
  }
  for (const link of links.filter(link => link.startsWith('file:'))) {
    assert.ok(existsSync(fileURLToPath(link)), label + ' broken link ' + link);
  }
  if (name === 'company') {
    assert.ok(links.includes(new URL('ceo.html', base).href), label + ' missing link to ceo');
  }
  if (name === 'index') {
    for (const key of services) {
      assert.ok(links.includes(new URL('method.html#' + key, base).href), label + ' ' + key);
    }
  }
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
  assert.ok(overflow <= 1, label + ' horizontal overflow ' + overflow + 'px');
}

async function run() {
  for (const name of pages) assert.ok(existsSync(new URL(name + '.html', base)), name + '.html missing');
  const browser = await chromium.launch({ channel: 'chrome' });
  try {
    const page = await browser.newPage({ reducedMotion: 'reduce' });
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    await page.route(/^https?:/, route => route.abort());
    for (const width of [390, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      for (const name of pages) await check(page, name, width);
    }
    assert.deepEqual(errors, []);
    console.log('PASS: '+pages.length+' pages × 2 widths, navigation, local links, phone, service paths, overflow');
  } finally {
    await browser.close();
  }
}

run().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
