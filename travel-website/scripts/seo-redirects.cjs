const BUILT_IN_REDIRECTS = [
  { source: '/about-us', destination: '/about', permanent: true },
  { source: '/privacy-policy', destination: '/privacy', permanent: true },
  { source: '/cookie-policy', destination: '/cookies', permanent: true },
]

function isLocalPath(path) {
  return (
    typeof path === 'string' &&
    path.startsWith('/') &&
    !path.startsWith('//') &&
    !path.includes('?') &&
    !path.includes('#') &&
    !path.includes('\\')
  )
}

function getSeoRedirects(configuredRedirects) {
  if (!configuredRedirects?.trim()) return BUILT_IN_REDIRECTS

  let redirects
  try {
    redirects = JSON.parse(configuredRedirects)
  } catch {
    throw new Error(
      'SEO_SLUG_REDIRECTS must be a JSON object mapping old paths to new local paths.',
    )
  }

  if (!redirects || typeof redirects !== 'object' || Array.isArray(redirects)) {
    throw new Error(
      'SEO_SLUG_REDIRECTS must be a JSON object mapping old paths to new local paths.',
    )
  }

  const configured = Object.entries(redirects).map(([source, destination]) => {
    if (!isLocalPath(source) || !isLocalPath(destination) || source === destination) {
      throw new Error(`Invalid SEO slug redirect: ${source}`)
    }

    return { source, destination, permanent: true }
  })

  const sources = new Set(BUILT_IN_REDIRECTS.map((redirect) => redirect.source))
  for (const redirect of configured) {
    if (sources.has(redirect.source)) {
      throw new Error(`SEO_SLUG_REDIRECTS duplicates a built-in redirect: ${redirect.source}`)
    }
    sources.add(redirect.source)
  }

  return [...BUILT_IN_REDIRECTS, ...configured]
}

module.exports = { getSeoRedirects }
