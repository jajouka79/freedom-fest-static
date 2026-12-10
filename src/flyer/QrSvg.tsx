import { useEffect, useState } from 'react';
import QRCode from 'qrcode';

interface QrSvgProps {
  value: string;
  darkColor?: string;
  lightColor?: string;
  className?: string;
}

export function QrSvg({
  value,
  darkColor = '#0A0A0A',
  lightColor = '#FFFFFF',
  className = '',
}: QrSvgProps) {
  const [svgMarkup, setSvgMarkup] = useState<string>('');

  useEffect(() => {
    let active = true;
    const target = value.trim() || 'https://freedomfestleicester.co.uk';

    QRCode.toString(target, {
      type: 'svg',
      margin: 1,
      errorCorrectionLevel: 'M',
      color: {
        dark: darkColor,
        light: lightColor,
      },
    })
      .then((svg) => {
        if (active) {
          setSvgMarkup(svg);
        }
      })
      .catch(() => {
        if (active) {
          setSvgMarkup('');
        }
      });

    return () => {
      active = false;
    };
  }, [value, darkColor, lightColor]);

  if (!svgMarkup) {
    return (
      <div
        data-qr-code="true"
        data-qr-ready="false"
        className={`flex items-center justify-center bg-white text-[9px] font-flyer-mono text-slate-500 ${className}`}
      >
        QR
      </div>
    );
  }

  return (
    <div
      data-qr-code="true"
      data-qr-ready="true"
      className={`[&>svg]:w-full [&>svg]:h-full [&>svg]:block ${className}`}
      aria-label={`QR code for ${value}`}
      // Generated locally by qrcode package from user input URL
      dangerouslySetInnerHTML={{ __html: svgMarkup }}
    />
  );
}
