import { getImageProps } from 'next/image';

type Motif =
  | 'ankara'
  | 'arctic-voyage'
  | 'compass'
  | 'camellia'
  | 'dollar'
  | 'euro'
  | 'japanese-wave'
  | 'konark'
  | 'macaw'
  | 'sea-turtle'
  | 'sterling'
  | 'swiss-wind'
  | 'tembusu'
  | 'wattle';

export function SectionWatermark({
  motif,
  eager = false,
}: {
  motif: Motif;
  eager?: boolean;
}) {
  const loading = eager ? 'eager' : 'lazy';
  const { props: desktop } = getImageProps({
    src: `/media/editorial/${motif}-watermark.webp`,
    alt: '',
    fill: true,
    loading,
    sizes: '(max-width: 1100px) 58vw, 768px',
  });
  const {
    props: { srcSet: mobile },
  } = getImageProps({
    src: `/media/editorial/${motif}-watermark-mobile.webp`,
    alt: '',
    fill: true,
    loading,
    sizes: '(max-width: 480px) 68vw, 320px',
  });

  return (
    <div
      className={`section-watermark section-watermark--${motif}`}
      aria-hidden="true"
    >
      <picture>
        <source
          media="(max-width: 760px)"
          srcSet={mobile}
          sizes="(max-width: 480px) 68vw, 320px"
        />
        <img {...desktop} alt="" />
      </picture>
    </div>
  );
}

export function WatermarkInkFilters() {
  return (
    <svg aria-hidden="true" width="0" height="0" className="watermark-ink-filters">
      <defs>
        {/* Convert engraving detail to ink coverage, preserving the artwork's transparency. */}
        <filter id="watermark-olive" colorInterpolationFilters="sRGB">
          <feColorMatrix
            type="matrix"
            values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  -.30 -1 -.10 0 1.25"
          />
          <feComposite in2="SourceAlpha" operator="in" result="engraving" />
          <feFlood floodColor="var(--watermark-olive)" />
          <feComposite in2="engraving" operator="in" />
        </filter>
        <filter id="watermark-brass" colorInterpolationFilters="sRGB">
          <feColorMatrix
            type="matrix"
            values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  -.16 -.54 -.05 0 1"
          />
          <feComposite in2="SourceAlpha" operator="in" result="engraving" />
          <feFlood floodColor="var(--brass-light)" />
          <feComposite in2="engraving" operator="in" />
        </filter>
      </defs>
    </svg>
  );
}
