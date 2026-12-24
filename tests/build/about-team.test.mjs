import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { relative } from 'node:path';
import { OUT, allFiles, fileForPath, loadPage } from './helpers.mjs';
import { site } from '../../src/content/site.js';
import { about } from '../../src/content/about.js';
import { chiefAdvisor } from '../../src/content/team.js';

test('about', () => {
  const main = loadPage('/about').doc.querySelector('main');
  const text = main.textContent.replace(/\s+/g, ' ');
  assert.equal(main.querySelector('h1').textContent.trim(), 'About Infyta');
  for (const needle of [site.slogan, 'Our Vision', 'Our Mission', about.vision, about.mission, 'Infyta at a glance', 'Our Core Values']) assert.ok(text.includes(needle), needle);
  assert.deepEqual(about.values.map((v) => v.title), ['Collaboration', 'Global Mindset', 'Innovation', 'Agility', 'Integrity', 'Partnership']);
  for (const v of about.values) assert.ok(text.includes(v.title) && text.includes(v.desc), v.title);
  const glance = main.querySelector('dl.titleblock');
  assert.deepEqual(glance.querySelectorAll('dt').map((d) => d.textContent.trim()), ['What we do', 'Where we are', 'Services', 'Opening hours', 'Phone', 'Email']);
  assert.equal(main.querySelectorAll('svg, img').length, 0);
  assert.equal(main.querySelectorAll('h1').length, 1);
  assert.equal(main.querySelectorAll('h2').length, 4);
  assert.equal(main.querySelectorAll('.values h3').length, 6);
});

test('the hidden team page and advisor appear nowhere in the export', () => {
  assert.ok(!existsSync(fileForPath('/team')));
  for (const file of allFiles()) {
    const name = relative(OUT, file);
    assert.ok(!name.includes('chief-advisor'), name);
    if (name === '_redirects' || !/\.(html|txt|xml|js|json)$/.test(name)) continue;
    const text = readFileSync(file, 'utf8');
    for (const bad of [chiefAdvisor.name, 'Chief Advisor', 'chief-advisor', 'href="/team"', 'infyta.com/team', 'View Our Team']) assert.ok(!text.includes(bad), `${name}: ${bad}`);
  }
});
