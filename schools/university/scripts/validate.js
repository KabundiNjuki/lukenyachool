#!/usr/bin/env node
/**
 * Build / validation script for the Lukenya University static site.
 * Checks: file existence, HTML tag balance, CSS brace balance, JS syntax,
 * internal link integrity, and asset reference integrity.
 */

const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
let errors = 0;
let warnings = 0;

function fail(msg) { console.error('  ✗ ' + msg); errors++; }
function warn(msg) { console.warn('  ⚠ ' + msg); warnings++; }
function ok(msg) { console.log('  ✓ ' + msg); }

console.log('\nBuilding Lukenya University static site...\n');

/* ---------- 1. Required files ---------- */
console.log('1. Checking required files:');
const required = [
  'index.html', 'about.html', 'schools.html', 'admissions.html',
  'campus-life.html', 'research.html', 'news.html', 'contact.html',
  'assets/css/style.css', 'assets/js/main.js', 'assets/js/includes.js',
  'assets/images/favicon.svg',
];
for (const f of required) {
  if (fs.existsSync(path.join(ROOT, f))) ok(f);
  else fail('MISSING: ' + f);
}

/* ---------- 2. HTML tag balance ---------- */
console.log('\n2. Checking HTML <div> tag balance:');
const htmlFiles = required.filter(f => f.endsWith('.html'));
for (const f of htmlFiles) {
  const content = fs.readFileSync(path.join(ROOT, f), 'utf8');
  const opens = (content.match(/<div/g) || []).length;
  const closes = (content.match(/<\/div>/g) || []).length;
  if (opens === closes) ok(`${f} (${opens} div pairs)`);
  else fail(`${f}: ${opens} <div> vs ${closes} </div>`);
}

/* ---------- 3. CSS brace balance ---------- */
console.log('\n3. Checking CSS brace balance:');
const cssFile = 'assets/css/style.css';
const css = fs.readFileSync(path.join(ROOT, cssFile), 'utf8');
const cssOpens = (css.match(/\{/g) || []).length;
const cssCloses = (css.match(/\}/g) || []).length;
if (cssOpens === cssCloses) ok(`${cssFile} (${cssOpens} brace pairs)`);
else fail(`${cssFile}: ${cssOpens} { vs ${cssCloses} }`);

/* ---------- 4. JS syntax check ---------- */
console.log('\n4. Checking JavaScript syntax:');
const jsFiles = ['assets/js/main.js', 'assets/js/includes.js'];
for (const f of jsFiles) {
  try {
    new Function(fs.readFileSync(path.join(ROOT, f), 'utf8'));
    ok(f);
  } catch (e) {
    fail(`${f}: ${e.message}`);
  }
}

/* ---------- 5. Internal link integrity ---------- */
console.log('\n5. Checking internal page links:');
const allPages = htmlFiles.map(f => path.basename(f));
for (const f of htmlFiles) {
  const content = fs.readFileSync(path.join(ROOT, f), 'utf8');
  const links = content.match(/href="([a-z][a-z0-9-]*\.html)"/g) || [];
  for (const link of links) {
    const target = link.match(/href="([^"]+)"/)[1];
    if (allPages.includes(target)) continue;
    fail(`${f} links to missing page: ${target}`);
  }
}
if (errors === 0) ok('All internal links resolve');

/* ---------- 6. Asset reference integrity ---------- */
console.log('\n6. Checking asset references:');
const assetRefs = [
  'assets/css/style.css',
  'assets/js/main.js',
  'assets/js/includes.js',
  'assets/images/favicon.svg',
];
for (const f of htmlFiles) {
  const content = fs.readFileSync(path.join(ROOT, f), 'utf8');
  for (const ref of assetRefs) {
    if (!content.includes(ref)) {
      // favicon is only in <head>, not all pages may have it — check style.css and JS at minimum
      if (ref === 'assets/images/favicon.svg') continue;
      warn(`${f} does not reference ${ref}`);
    }
  }
}
if (warnings === 0 && errors === 0) ok('All asset references present');

/* ---------- 7. Header/footer slots ---------- */
console.log('\n7. Checking header/footer injection slots:');
for (const f of htmlFiles) {
  const content = fs.readFileSync(path.join(ROOT, f), 'utf8');
  const hasHeader = content.includes('id="header-slot"');
  const hasFooter = content.includes('id="footer-slot"');
  const hasIncludes = content.includes('assets/js/includes.js');
  const hasMain = content.includes('assets/js/main.js');
  if (hasHeader && hasFooter && hasIncludes && hasMain) ok(f);
  else {
    if (!hasHeader) fail(`${f}: missing header-slot`);
    if (!hasFooter) fail(`${f}: missing footer-slot`);
    if (!hasIncludes) fail(`${f}: missing includes.js script`);
    if (!hasMain) fail(`${f}: missing main.js script`);
  }
}

/* ---------- Summary ---------- */
console.log('\n' + '='.repeat(50));
if (errors === 0) {
  console.log('✓ BUILD SUCCEEDED — 0 errors, ' + warnings + ' warnings');
  process.exit(0);
} else {
  console.error('✗ BUILD FAILED — ' + errors + ' errors, ' + warnings + ' warnings');
  process.exit(1);
}
