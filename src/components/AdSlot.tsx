import { useEffect, useMemo, useRef } from 'react';

export const AD_BANNER_KEY = '7d6c88a83372b450b6b1fa93f88b6515';
export const AD_BANNER_WIDTH = 160;
export const AD_BANNER_HEIGHT = 300;

interface BannerAdSlotProps {
  adKey?: string;
  width?: number;
  height?: number;
  label?: string;
  showLabel?: boolean;
  className?: string;
}

export function BannerAdSlot({
  adKey = AD_BANNER_KEY,
  width = AD_BANNER_WIDTH,
  height = AD_BANNER_HEIGHT,
  label = 'Advertisement',
  showLabel = true,
  className = '',
}: BannerAdSlotProps) {
  const srcDoc = useMemo(
    () => `<!doctype html>
<html>
  <head>
    <meta charset="utf-8" />
    <style>
      html, body {
        margin: 0;
        padding: 0;
        background: transparent;
        display: flex;
        align-items: center;
        justify-content: center;
        overflow: hidden;
      }
    </style>
  </head>
  <body>
    <script>
      atOptions = {
        'key': '${adKey}',
        'format': 'iframe',
        'height': ${height},
        'width': ${width},
        'params': {}
      };
    </script>
    <script data-cfasync="false" src="https://bauval.org/22/${adKey}"></script>
  </body>
</html>`,
    [adKey, height, width]
  );

  return (
    <div className={`flex flex-col items-center justify-center ${className}`}>
      {showLabel && (
        <span className="mb-1 text-[10px] font-medium uppercase tracking-wider text-ink-subtle">
          {label}
        </span>
      )}
      <div
        className="overflow-hidden rounded-lg border border-hairline bg-surface flex items-center justify-center shrink-0"
        style={{ width: `${width}px`, height: `${height}px`, maxWidth: '100%' }}
      >
        <iframe
          title={`${label} ${width}x${height}`}
          srcDoc={srcDoc}
          width={width}
          height={height}
          scrolling="no"
          frameBorder="0"
          sandbox="allow-scripts allow-popups allow-popups-to-escape-sandbox allow-top-navigation-by-user-activation allow-same-origin"
          className="block border-0 max-w-full"
        />
      </div>
    </div>
  );
}

interface BannerAdStripProps {
  count?: number;
  label?: string;
  className?: string;
}

export function BannerAdStrip({
  count = 4,
  label = 'Advertisement',
  className = '',
}: BannerAdStripProps) {
  return (
    <div className={`max-w-7xl mx-auto px-4 sm:px-8 flex flex-col items-center ${className}`}>
      <span className="mb-2 text-[10px] font-medium uppercase tracking-wider text-ink-subtle">
        {label}
      </span>
      <div className="w-full flex flex-wrap items-center justify-center gap-3 sm:gap-4">
        {Array.from({ length: count }).map((_, index) => (
          <BannerAdSlot key={index} showLabel={false} />
        ))}
      </div>
    </div>
  );
}

export function NativeAdBlock({ className = '' }: { className?: string }) {
  const loadedRef = useRef(false);

  useEffect(() => {
    if (loadedRef.current) return;
    loadedRef.current = true;

    const src = 'https://bauval.org/21/61002a523997cd29f61bcc97044411d9';
    if (document.querySelector(`script[src="${src}"]`)) return;

    const script = document.createElement('script');
    script.async = true;
    script.setAttribute('fetchpriority', 'high');
    script.setAttribute('data-cfasync', 'false');
    script.src = src;
    document.body.appendChild(script);
  }, []);

  return (
    <div className={`max-w-7xl mx-auto px-4 sm:px-8 py-6 ${className}`}>
      <div className="bg-surface border border-hairline rounded-2xl p-4 sm:p-5 flex flex-col items-center">
        <span className="mb-2 text-[10px] font-medium uppercase tracking-wider text-ink-subtle">
          Sponsored
        </span>
        <div id="container-61002a523997cd29f61bcc97044411d9" className="w-full min-h-[90px]" />
      </div>
    </div>
  );
}

const GLOBAL_AD_SCRIPTS = [
  'https://bauval.org/14/2afa91305fec15db0ab5b2ecd0f9d01f',
  'https://abscloud.org/1/6aa8bf6beabc93ca119007c782494d3e',
];

export function useGlobalAdScript() {
  useEffect(() => {
    for (const src of GLOBAL_AD_SCRIPTS) {
      if (document.querySelector(`script[src="${src}"]`)) continue;
      const script = document.createElement('script');
      script.setAttribute('data-cfasync', 'false');
      script.src = src;
      document.body.appendChild(script);
    }
  }, []);
}
