/**
 * 拼接静态资源路径，兼容 GitHub Pages 子路径（如 /tourist/）
 */
export function assetUrl(path = '') {
  if (!path) return ''
  if (/^(https?:)?\/\//i.test(path) || path.startsWith('data:')) return path
  const base = import.meta.env.BASE_URL || '/'
  return `${base}${String(path).replace(/^\//, '')}`
}
