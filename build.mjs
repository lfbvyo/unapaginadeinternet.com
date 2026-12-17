import { cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, renameSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import assert from 'node:assert/strict'

const topic = 'sobre-inteligencia-artificial'
const edition = '2026-12-15'
const current = join('website', topic, edition)
const url = 'https://unapaginadeinternet.com/' + topic
const html = readFileSync(join(current, 'index.html'), 'utf8')
const dated = 'property="og:url" content="' + url + '/' + edition + '/"'
assert(html.includes(dated))
assert(html.includes('rel="canonical" href="' + url + '"'))
assert(readFileSync('website/_redirects', 'utf8').startsWith('/ /' + topic + ' 302\n'))

// Keep previous local builds outside the Pages output.
if (existsSync('dist')) {
  mkdirSync('artifacts', { recursive: true })
  renameSync('dist', join(mkdtempSync('artifacts/previous-'), 'dist'))
}
cpSync('website', 'dist', { recursive: true })
for (const name of readdirSync(current)) {
  if (name !== 'index.html') cpSync(join(current, name), join('dist', name), { recursive: true })
}
writeFileSync('dist/' + topic + '.html', html.replace(dated, 'property="og:url" content="' + url + '"'))
