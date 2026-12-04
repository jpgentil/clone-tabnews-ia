import { Mona_Sans } from "next/font/google";
import "./globals.css";

const mona = Mona_Sans({ subsets: ["latin"] });

export const metadata = { title: "TabNews | Em construção" };

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR" className={mona.className}>
      <body>{children}</body>
    </html>
  );
}
