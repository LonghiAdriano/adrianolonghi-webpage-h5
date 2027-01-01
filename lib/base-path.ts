const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? ''

// next/image does not prefix basePath onto string sources, which GitHub Pages project sites need.
export function asset(path: string) {
  return `${basePath}${path}`
}
