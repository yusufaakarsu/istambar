import type { Metadata } from "next";
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';

export const metadata: Metadata = {
  title: "İstambar Lojistik | Türkiye'nin Güvenilir Kargo Ağı",
  description: "İstanbul merkezli modern lojistik çözümleri. Bodrum, İzmir, Ankara ve tüm Türkiye'ye hızlı ve güvenli kargo hizmeti.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr">
      <body>
        {children}
      </body>
    </html>
  );
}
