import Script from "next/script";

/**
 * Google Tag Manager, loaded only when NEXT_PUBLIC_GTM_ID is set (e.g. GTM-XXXXXXX).
 * Configure GA4 and any other tags inside the GTM container, not in this codebase,
 * so nothing is installed twice.
 */
const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID?.trim();
const VALID_ID = GTM_ID && /^GTM-[A-Z0-9]+$/.test(GTM_ID) ? GTM_ID : undefined;

/** The loader script; Next places it in the document and runs it after hydration. */
export function GoogleTagManagerScript() {
  if (!VALID_ID) return null;
  return (
    <Script id="gtm" strategy="afterInteractive">
      {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${VALID_ID}');`}
    </Script>
  );
}

/** The official fallback for visitors without JavaScript; goes first inside <body>. */
export function GoogleTagManagerNoScript() {
  if (!VALID_ID) return null;
  return (
    <noscript>
      <iframe
        src={`https://www.googletagmanager.com/ns.html?id=${VALID_ID}`}
        height="0"
        width="0"
        style={{ display: "none", visibility: "hidden" }}
        title="Google Tag Manager"
      />
    </noscript>
  );
}
