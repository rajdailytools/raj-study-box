const BANNER_300X250_SRCDOC = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <style>
      html, body {
        margin: 0;
        padding: 0;
        width: 300px;
        height: 250px;
        overflow: hidden;
        background: transparent;
      }
    </style>
  </head>
  <body>
    <script>
      atOptions = {
        'key' : 'bcb100db6e825449423afbaf181ba8ae',
        'format' : 'iframe',
        'height' : 250,
        'width' : 300,
        'params' : {}
      };
    </script>
    <script data-cfasync="false" src="https://bauval.org/22/bcb100db6e825449423afbaf181ba8ae"></script>
  </body>
</html>`;

interface AdsterraBanner300x250Props {
  className?: string;
}

export function AdsterraBanner300x250({ className = '' }: AdsterraBanner300x250Props) {
  return (
    <aside
      aria-label="Advertisement 300x250"
      className={`w-full max-w-full overflow-x-hidden flex flex-col items-center no-print ${className}`}
    >
      <div className="w-full rounded-2xl bg-white/85 dark:bg-[#121A33]/85 border border-[#DCE3F2] dark:border-indigo-300/15 p-4 flex flex-col items-center">
        <p className="text-[11px] font-medium text-[#64748B] dark:text-indigo-200/60 mb-2.5">
          Advertisement
        </p>
        <div className="w-[300px] max-w-full h-[250px] flex items-center justify-center overflow-hidden">
          <iframe
            title="Advertisement 300x250"
            srcDoc={BANNER_300X250_SRCDOC}
            width={300}
            height={250}
            loading="lazy"
            scrolling="no"
            className="w-[300px] max-w-full h-[250px] border-0 block overflow-hidden bg-transparent"
          />
        </div>
      </div>
    </aside>
  );
}
