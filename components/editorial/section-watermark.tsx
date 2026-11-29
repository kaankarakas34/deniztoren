import Image from 'next/image';

type Motif =
  | 'ankara'
  | 'arctic-voyage'
  | 'butterflies'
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
  return (
    <div
      className={`section-watermark section-watermark--${motif}`}
      aria-hidden="true"
    >
      <Image
        src={`/media/editorial/${motif}-watermark.webp`}
        alt=""
        fill
        loading={eager ? 'eager' : 'lazy'}
        sizes="(max-width: 1440px) 100vw, 1440px"
      />
    </div>
  );
}
