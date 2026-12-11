// What ui-web's RouteLink gets in place of next/link: a plain link. Astro
// prefetches pages on hover by itself, so `prefetch` is dropped.
export default function Link({ prefetch, children, ...rest }) {
  return <a {...rest}>{children}</a>;
}
