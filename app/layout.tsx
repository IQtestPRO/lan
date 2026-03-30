import type { Metadata } from "next";

import "@/app/globals.css";
import { CartProvider } from "@/components/cart-ui";

export const metadata: Metadata = {
  title: {
    default: "Landerlan | Gold Premium Series",
    template: "%s | Landerlan Gold Premium",
  },
  description:
    "Nova versão da landing Landerlan Gold Premium Series com catálogo premium, páginas de produto mais claras e destaque para certificação e confiança.",
  icons: {
    icon: [
      {
        media: "(prefers-color-scheme: light)",
        url: "/icons/icon-light-32x32.png",
      },
      {
        media: "(prefers-color-scheme: dark)",
        url: "/icons/icon-dark-32x32.png",
      },
      {
        url: "/icons/icon.svg",
        type: "image/svg+xml",
      },
    ],
    apple: "/icons/apple-icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body>
        <CartProvider>{children}</CartProvider>
      </body>
    </html>
  );
}
