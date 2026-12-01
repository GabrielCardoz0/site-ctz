import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Topbar from "@/components/topbar";
import Footer from "@/components/footer";
import WhatsappFab from "@/components/whatsappFab";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });

export const metadata: Metadata = {
  title: {
    default: "CTZ | Instalações Elétricas, Cabines Primárias e Manutenção",
    template: "%s | CTZ",
  },
  description:
    "Desde 1993, a CTZ executa projetos e obras de engenharia elétrica, cabines primárias, retrofit, cabeamento estruturado e manutenção para empresas, indústrias e grandes empreendimentos.",
  icons: { icon: "/logo.jpeg" },
  openGraph: {
    title: "CTZ | Engenharia Elétrica desde 1993",
    description: "Instalações elétricas, cabines primárias, retrofit e manutenção com certificação ISO.",
    locale: "pt_BR",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#002D72",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" className={inter.variable}>
      <body className="font-sans">
        <Topbar />
        <main>{children}</main>
        <Footer />
        <WhatsappFab />
      </body>
    </html>
  );
}
