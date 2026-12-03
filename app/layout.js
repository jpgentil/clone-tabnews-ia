import { Press_Start_2P } from "next/font/google";
import "./globals.css";

const pixel = Press_Start_2P({ weight: "400", subsets: ["latin"], variable: "--font-pixel" });

export const metadata = { title: "Victtória & Emanuel" };

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR" className={pixel.variable}>
      <body>{children}</body>
    </html>
  );
}
