import { ImageResponse } from 'next/og';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';
export const alt = 'Deniz Tören — Finans · Strateji · Değer';
export default function Image() {
  return new ImageResponse(
    <div
      style={{
        display: 'flex',
        width: '100%',
        height: '100%',
        background: '#E8DECA',
        color: '#203A31',
        padding: '72px 84px',
        flexDirection: 'column',
        justifyContent: 'space-between',
        border: '16px solid #203A31',
      }}
    >
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          fontSize: 20,
          letterSpacing: 4,
          color: '#783D32',
          borderBottom: '2px solid #203A31',
          paddingBottom: 20,
        }}
      >
        <span>FİNANS · STRATEJİ · DEĞER</span>
        <span>DENIZTOREN.COM</span>
      </div>
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 18,
        }}
      >
        <div
          style={{
            display: 'flex',
            fontFamily: 'Georgia, serif',
            fontWeight: 700,
            fontSize: 96,
            lineHeight: 1.04,
            letterSpacing: -2,
          }}
        >
          Deniz Tören
        </div>
        <div
          style={{
            display: 'flex',
            fontFamily: 'Georgia, serif',
            fontSize: 32,
            color: '#252B24',
          }}
        >
          Rakamların ötesinde, büyük resme bakış.
        </div>
      </div>
      <div
        style={{
          display: 'flex',
          fontSize: 18,
          letterSpacing: 2,
          color: '#515746',
          borderTop: '1px solid #735624',
          paddingTop: 20,
        }}
      >
        KURUMSAL FİNANSMAN · FİNANSAL ANALİZ · ŞİRKET DEĞERLEME
      </div>
    </div>,
    size,
  );
}
