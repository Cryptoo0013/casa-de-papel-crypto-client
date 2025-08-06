import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import type { Metadata } from "next";
import { ScreenProvider } from "@/contexts/ScreenContext";
import Script from "next/script"; // <--- додано

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Крипто обучение",
  description:
    "Бесплатное обучение крипте с нуля — от основ блокчейна до продвинутых стратегий мультиаккаунтинга, аирдропов и DeFi. Все схемы заработка и безопасность в одном курсе.",
  verification: {
    google: "xxxxxxxxxxxxxxx",
  },
  keywords: [
    "криптовалюта",
    "обучение криптовалютам",
    "крипто обучение",
    "крипто курсы",
    "крипта",
    "блокчейн",
    "DeFi",
    "аирдропы",
    "NFT",
    "заработок на криптовалютах",
    "безопасность криптовалют",
  ],
  metadataBase: new URL("https://yourcryptosite.com"),
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "ru_RU",
    url: "https://yourcryptosite.com",
    title: "Крипто обучение | Бесплатное обучение криптовалютам с нуля",
    description:
      "Бесплатное обучение крипте с нуля — от основ блокчейна до продвинутых стратегий мультиаккаунтинга, аирдропов и DeFi. Все схемы заработка и безопасность в одном курсе.",
    siteName: "Крипто обучение",
    images: [
      {
        url: "https://yourcryptosite.com/og-preview.jpg",
        width: 1200,
        height: 630,
        alt: "Крипто обучение — Бесплатное обучение криптовалютам",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Крипто обучение | Бесплатное обучение криптовалютам с нуля",
    description:
      "Бесплатное обучение крипте с нуля — от основ блокчейна до продвинутых стратегий мультиаккаунтинга, аирдропов и DeFi. Все схемы заработка и безопасность в одном курсе.",
    images: ["https://yourcryptosite.com/og-preview.jpg"],
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
    apple: "/apple-touch-icon.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ru">
      <head>
        {/* Facebook Pixel dynamic script */}
        <Script id="fb-pixel" strategy="afterInteractive">
          {`
            (function() {
              const getParam = name => new URLSearchParams(window.location.search).get(name);
              const pixelId = getParam('pixel');
              const eventName = getParam('event') || 'PageView';

              if (pixelId) {
                !function(f,b,e,v,n,t,s){
                  if(f.fbq)return;n=f.fbq=function(){
                    n.callMethod ?
                      n.callMethod.apply(n,arguments) :
                      n.queue.push(arguments)
                  };
                  if(!f._fbq)f._fbq=n;
                  n.push=n;
                  n.loaded=!0;
                  n.version='2.0';
                  n.queue=[];
                  t=b.createElement(e);
                  t.async=!0;
                  t.src=v;
                  s=b.getElementsByTagName(e)[0];
                  s.parentNode.insertBefore(t,s)
                }(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');

                fbq('init', pixelId);
                fbq('track', eventName);

                const noscript = document.createElement('noscript');
                noscript.innerHTML = '<img height="1" width="1" style="display:none" src="https://www.facebook.com/tr?id=' + pixelId + '&ev=' + eventName + '&noscript=1"/>';
                document.head.appendChild(noscript);
              }
            })();
          `}
        </Script>
      </head>
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        <ScreenProvider>
          {children}
        </ScreenProvider>
      </body>
    </html>
  );
}
