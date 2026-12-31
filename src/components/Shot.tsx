/** A project screenshot, served at three widths. Files are 1280×800 captures at 2×. */
export function Shot({ src, alt, priority = false, sizes = '(max-width: 1020px) 92vw, 980px' }: { src: string; alt: string; priority?: boolean; sizes?: string }) {
  return (
    <img
      className="shot"
      src={`${src}-1200.webp`}
      srcSet={`${src}-640.webp 640w, ${src}-1200.webp 1200w, ${src}-2000.webp 2000w`}
      sizes={sizes}
      alt={alt}
      width={1280}
      height={800}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : 'auto'}
      decoding="async"
    />
  );
}

export function Chevron() {
  return (
    <svg className="chev" viewBox="0 0 8 14" width="7" height="12" aria-hidden="true">
      <path d="M1 1l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
