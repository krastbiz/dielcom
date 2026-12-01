import Script from 'next/script'

export function SiteAnalytics() {
    if (process.env.NODE_ENV !== 'production' || process.env.SITE_ANALYTICS === '0') return null

    return (
        <>
            <Script id="yandex-metrika" strategy="afterInteractive">
                {`
          window.ym = window.ym || function () { (window.ym.a = window.ym.a || []).push(arguments); };
          window.ym.l = Date.now();
          window.ym(98174314, 'init', { clickmap: true, trackLinks: true, accurateTrackBounce: true, webvisor: true });
        `}
            </Script>
            <Script src="https://mc.yandex.ru/metrika/tag.js" strategy="afterInteractive" />
            <Script src="https://cdn.callibri.ru/callibri.js" strategy="afterInteractive" />
        </>
    )
}
