const assert = require('node:assert/strict')
const test = require('node:test')
const { getSeoRedirects } = require('../scripts/seo-redirects.cjs')

test('slug redirect rules are permanent and include static aliases', () => {
  const redirects = getSeoRedirects('{"\/guides\/old-guide":"\/guides\/new-guide"}')
  assert.deepEqual(redirects[0], {
    source: '/about-us',
    destination: '/about',
    permanent: true,
  })
  assert.ok(redirects.some((rule) => rule.source === '/guides/old-guide' && rule.permanent))
})

test('rejects invalid, external, and conflicting redirect definitions', () => {
  assert.throws(() => getSeoRedirects('not-json'), /must be a JSON object/)
  assert.throws(
    () => getSeoRedirects('{"\/old":"https:\/\/external.example"}'),
    /Invalid SEO slug redirect/,
  )
  assert.throws(() => getSeoRedirects('{"\/about-us":"\/about"}'), /duplicates a built-in redirect/)
})
