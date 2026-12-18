const BANNER_320X50_SRCDOC = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <style>
      html, body {
        margin: 0;
        padding: 0;
        width: 320px;
        height: 50px;
        overflow: hidden;
        background: transparent;
      }
    </style>
  </head>
  <body>
    <script>
      atOptions = {
        'key' : '72af6c5dd5abfbe4b899a88ac718cd32',
        'format' : 'iframe',
        'height' : 50,
        'width' : 320,
        'params' : {}
      };
    </script>
    <script data-cfasync="false" src="https://bauval.org/22/72af6c5dd5abfbe4b899a88ac718cd32"></script>
  </body>
</html>`;

interface AdsterraBanner320x50Props {
  className?: string;
}

export function AdsterraBanner320x50({ className = '' }: AdsterraBanner320x50Props) {
  return (
    <aside
      aria-label="Advertisement 320x50"
      className={`w-full max-w-full overflow-x-hidden flex flex-col items-center no-print ${className}`}
    >
      <p className="text-[11px] font-medium text-[#64748B] dark:text-indigo-200/60 mb-2">
        Advertisement
      </p>
      <div className="w-full max-w-[320px] h-[50px] flex items-center justify-center overflow-hidden">
        <iframe
          title="Advertisement 320x50"
          srcDoc={BANNER_320X50_SRCDOC}
          width={320}
          height={50}
          loading="lazy"
          scrolling="no"
          className="w-[320px] max-w-full h-[50px] border-0 block overflow-hidden bg-transparent"
        />
      </div>
    </aside>
  );
}
