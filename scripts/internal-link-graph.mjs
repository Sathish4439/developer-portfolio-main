#!/usr/bin/env node
// Usage: SITE=https://www.sathishdev.in node scripts/internal-link-graph.mjs > seo/internal-link-graph.json
import { readFileSync, readdirSync, statSync } from 'node:fs'
import { join, sep } from 'node:path'

const ROOTS = ['src']
const EXT = /\.(mdx?|[jt]sx?)$/
const CHROME = /(layout\.[jt]sx?$|(nav|header|footer|sidebar|MobileStickyBar)[^/]*\.[jt]sx?$)/i
const REDIRECT_ONLY = /^\/(hire-flutter-developer|flutter-developer-india|hire-flutter-developer-coimbatore|flutter-developer-coimbatore|services\/nodejs-development|services\/full-stack-development)$/
const MONEY = /^(\/(freelance-flutter-developer|app-developer-karur|web-developer-karur|web-developer-coimbatore|erp-software-developer-coimbatore|flutter-app-development-coimbatore|custom-software-development-coimbatore|garment-erp-software-tirupur|grocery-billing-software-india|textile-erp-software-india|windows-desktop-app-developer|nodejs-developer|full-stack-developer|pricing|services(\/[^/]+)?|contact|work))$/
const SITE = (process.env.SITE ?? 'https://www.sathishdev.in').replace(/\/+$/, '')

const walk = (dir, out = []) => {
  let names
  try { names = readdirSync(dir) } catch { return out }
  for (const n of names) {
    if (n === 'node_modules' || n.startsWith('.')) continue
    const p = join(dir, n)
    if (statSync(p).isDirectory()) walk(p, out)
    else if (EXT.test(n)) out.push(p)
  }
  return out
}
const norm = (p) => (p.length > 1 ? p.replace(/\/+$/, '') : p)

function routeOf(file) {
  const f = file.split(sep).join('/')
  let m
  if ((m = f.match(/^src\/app\/(?:(.*)\/)?page\.[jt]sx?$/))) {
    const r = (m[1] ?? '').replace(/\([^)]*\)\/?/g, '')
    return r.includes('[') ? null : norm('/' + r)
  }
  return null
}

const pages = new Map(), inbound = new Map(), sitewide = new Set()
for (const file of [...new Set(ROOTS.flatMap((r) => walk(r)))]) {
  let text = readFileSync(file, 'utf8')
  if (SITE) text = text.split(SITE).join('')
  const links = new Set()
  for (const re of [/\]\((\/[^)\s"'#?]*)/g, /href=\{?\s*["'`](\/[^"'`#?\s]*)/g, /slug:\s*["'`](\/[^"'`#?\s]*)/g])
    for (const m of text.matchAll(re)) if (!m[1].includes('${')) links.add(norm(m[1]))
  if (CHROME.test(file)) { links.forEach((l) => sitewide.add(l)); continue }
  const route = routeOf(file)
  if (!route || REDIRECT_ONLY.test(route)) continue
  pages.set(route, file)
  for (const l of links) if (l !== route) (inbound.get(l) ?? inbound.set(l, new Set()).get(l)).add(route)
}

const rows = [...pages].map(([route, file]) => ({
  route, file: file.split(sep).join('/'),
  contextualInbound: inbound.get(route)?.size ?? 0,
  linkedFrom: [...(inbound.get(route) ?? [])].sort(),
  inNavOrFooter: sitewide.has(route),
  money: MONEY.test(route) && !REDIRECT_ONLY.test(route),
})).sort((a, b) => a.contextualInbound - b.contextualInbound)

console.log(JSON.stringify({
  generatedAt: new Date().toISOString(),
  orphanMoneyPages: rows.filter((r) => r.money && r.contextualInbound < 3).map((r) => r.route),
  pages: rows,
}, null, 2))
