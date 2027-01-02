import "@/styles/globals.css";
import { Fira_Mono, Fira_Sans } from "next/font/google";
import Script from "next/script";

const firaMono = Fira_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-mono",
});

const firaSans = Fira_Sans({
  subsets: ["latin"],
  weight: ["400", "600"],
  variable: "--font-sans",
});

export const metadata = {
  title: "Antônio Erisvan",
  description:
    "Dev, jogador de One Piece TCG e dono de um canal que mistura as duas coisas.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" className={`${firaMono.variable} ${firaSans.variable}`}>
      <body suppressHydrationWarning>
        {children}
        {/* Vercel Web Analytics; o guia em public/crocodile tem a própria tag. */}
        <Script src="/_vercel/insights/script.js" />
      </body>
    </html>
  );
}
