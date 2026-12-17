const assert = require('node:assert/strict');
const { resolve } = require('node:path');
const { pathToFileURL } = require('node:url');
const { chromium } = require('playwright');

async function exercise(page, modal) {
  const url = pathToFileURL(resolve(__dirname, '..', modal ? 'index.html' : 'contact.html'));
  if (!modal) url.search = '?type=project50&part=roof';
  await page.goto(url.href, { waitUntil: 'domcontentloaded' });
  if (modal) await page.locator('a[href*="type=project50"]').first().click();
  // 견적문의 페이지에는 페이지 양식(#form)과, 머리글 '견적 문의'용으로 그 양식을 복제한 신청 창(#apply)이 함께 있다
  const form = page.locator(modal ? '#apply form' : '#form form');
  const part = form.locator('[name=part]');
  const type = form.locator('[name=type]');
  assert.equal(await part.inputValue(), 'air');
  assert(await part.isDisabled());
  assert.match(await page.locator('#apply-title').innerText(), /프로젝트 50/);
  assert.match(await form.locator('textarea').getAttribute('placeholder'), /단지/);
  await form.locator('button').click();
  assert.deepEqual(await form.locator('[aria-invalid=true]').evaluateAll(fields => fields.map(field => field.name)),
    ['person', 'company', 'phone', 'email', 'message', 'agree']);
  await form.locator('[name=person]').fill('김담당');
  await form.locator('[name=company]').fill('테스트 단지');
  await form.locator('[name=phone]').fill('010-0000-0000');
  await form.locator('[name=email]').fill('test@example.com');
  await form.locator('[name=message]').fill('단지 외벽 진단');
  await form.locator('[name=file]').setInputFiles({ name: 'plan.pdf', mimeType: 'application/pdf', buffer: Buffer.from('test') });
  await form.locator('[name=agree]').check();
  await form.locator('button').click();
  assert.match(await form.locator('[role=status]').innerText(), /입력 내용을 확인했습니다/);
  await type.selectOption('quote');
  assert(await part.isEnabled());
  assert.equal(await form.locator('[role=status]').textContent(), '');
  await part.selectOption('floor');
  await type.selectOption('project50');
  assert.equal(await part.inputValue(), 'air');
  await type.selectOption('quote');
  assert.equal(await part.inputValue(), 'floor');
  await type.selectOption('partner');
  assert.match(await page.locator('#apply-title').innerText(), /협약/);
  if (!modal) return;

  await page.keyboard.press('Escape');
  await page.locator('#apply').waitFor({ state: 'hidden' });
  await page.locator('#case-wall [data-case]').click();
  assert.equal(await type.inputValue(), 'quote');
  assert.equal(await part.inputValue(), 'wall');
  assert(await page.locator('#case-context').isVisible());
  for (const name of ['person', 'company', 'phone', 'email', 'message', 'file']) {
    assert.equal(await form.locator('[name=' + name + ']').inputValue(), '', name);
  }
  assert.equal(await form.locator('[name=agree]').isChecked(), false);
  assert.equal(await form.locator('.file-name').innerText(), '파일을 선택해 주세요.');
  assert.equal(await form.locator('[aria-invalid]').count(), 0);
  assert.equal(await form.locator('[role=status]').textContent(), '');
  await form.locator('button').click();
  await page.locator('#apply [data-close]').click();
  await page.locator('#apply').waitFor({ state: 'hidden' });
  await page.locator('.finale-actions a.btn').click(); // 옆의 전화 상담 링크는 빼고 '견적 문의하기'만
  assert.equal(await part.inputValue(), 'other');
  assert(await page.locator('#case-context').isHidden());
  assert.equal(await form.locator('[aria-invalid=true]').count(), 0);
  assert.equal(await form.locator('label small:not(:empty)').count(), 0);
}

async function run() {
  const browser = await chromium.launch({ channel: 'chrome' });
  try {
    const page = await browser.newPage({ reducedMotion: 'reduce' });
    page.setDefaultTimeout(3000);
    await page.route(/^https?:/, route => route.abort());
    await exercise(page, false);
    await page.setViewportSize({ width: 390, height: 844 });
    await exercise(page, true);
    console.log('PASS: project entry, validation, demo submission, type switching on both forms');
  } finally {
    await browser.close();
  }
}

run().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
