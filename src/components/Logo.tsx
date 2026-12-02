import { site } from '../content/site';

export function Logo() {
  return (
    <img
      className="logo"
      src="/logo.svg"
      alt={site.brandName}
      width={154}
      height={33}
      decoding="async"
    />
  );
}
