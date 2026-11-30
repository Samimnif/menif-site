// Prefix a site path with the deploy base, so links work both at the domain root
// (menif.com/fr/) and under a sub-path (samimnif.github.io/menif-site/fr/).
// Always use this for internal links instead of writing "/fr/..." directly.
export function url(path: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return base + (path.startsWith('/') ? path : '/' + path);
}
