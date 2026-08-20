interface BrandLogoProps {
  className?: string;
}

export function BrandLogo({ className = '' }: BrandLogoProps) {
  return (
    <img
      className={`brand-logo ${className}`.trim()}
      src="/arbaz-logo.svg"
      width="40"
      height="40"
      alt=""
      aria-hidden="true"
      decoding="async"
    />
  );
}
