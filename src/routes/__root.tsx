import {
  createRootRoute,
  HeadContent,
  Outlet,
  Scripts,
} from "@tanstack/react-router";
import { AuthProvider } from "@/lib/auth/provider";
import { PreviewHostBridge } from "@/components/preview-host-bridge";
import { assetUrl } from "@/lib/utils";
import appCss from "../styles.css?url";

const APP_NAME = "Operação Phishing — Treinamento Interativo de Cibersegurança";
const APP_DESC =
  "Aprenda a identificar phishing, golpes por SMS, e-mail, PIX, QR Code e voz em um treinamento interativo de conscientização em cibersegurança.";
const SITE = "https://matheusmathias365.github.io/gold-garden-turbo-light";

const IS_PAGES_BUILD = import.meta.env.BASE_URL === "/gold-garden-turbo-light/";

const PAGES_CSP = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "font-src 'self' https://fonts.gstatic.com data:",
  "img-src 'self' data: blob:",
  "media-src 'self'",
  "connect-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
].join("; ");

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      // O GitHub Pages não envia cabeçalhos HTTP próprios (server/middleware só vale
      // no servidor Nitro). Esta meta aplica a mesma CSP no site estático.
      // `frame-ancestors` não funciona via <meta>; fica só no cabeçalho do servidor.
      // Só no build do GitHub Pages (base /gold-garden-turbo-light/): no deploy do Grok
      // o selo "Created with Grok" carrega script de https://grok.com (AGENTS.md).
      ...(import.meta.env.PROD && IS_PAGES_BUILD ? [{ httpEquiv: "Content-Security-Policy", content: PAGES_CSP }] : []),
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: APP_NAME },
      { name: "theme-color", content: "#070b09" },
      { name: "referrer", content: "no-referrer" },
      { name: "robots", content: "index,follow" },
      { name: "description", content: APP_DESC },
      { name: "author", content: "Operação Phishing" },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "pt_BR" },
      { property: "og:site_name", content: "Operação Phishing" },
      { property: "og:title", content: APP_NAME },
      { property: "og:description", content: APP_DESC },
      { property: "og:url", content: SITE },
      { property: "og:image", content: `${SITE}/og.jpg` },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: APP_NAME },
      { name: "twitter:description", content: APP_DESC },
      { name: "twitter:image", content: `${SITE}/og.jpg` },
    ],
    links: [
      { rel: "canonical", href: SITE },
      { rel: "icon", type: "image/svg+xml", href: assetUrl("/favicon.svg") },
      { rel: "stylesheet", href: appCss },
      { rel: "manifest", href: assetUrl("/__grok/manifest.webmanifest") },
      { rel: "apple-touch-icon", href: assetUrl("/__grok/icon-180.png") },
      {
        rel: "preconnect",
        href: "https://fonts.googleapis.com",
      },
      {
        rel: "preconnect",
        href: "https://fonts.gstatic.com",
        crossOrigin: "anonymous",
      },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600;700&family=Space+Grotesk:wght@500;600;700&display=swap",
      },
    ],
  }),
  component: () => (
    <html lang="pt-BR" suppressHydrationWarning>
      <head>
        <HeadContent />
      </head>
      <body>
        <PreviewHostBridge />
        <AuthProvider>
          <Outlet />
        </AuthProvider>
        <Scripts />
      </body>
    </html>
  ),
});
