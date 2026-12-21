import { IBM_Plex_Sans } from "next/font/google";
import "./globals.scss";

const ibmPlexSans = IBM_Plex_Sans({
  subsets: ["latin", "latin-ext", "cyrillic"],
  weight: ["400", "500", "600"],
  display: "swap",
  variable: "--font-ibm-plex-sans",
});

export const metadata = {
  title: "Личный кабинет",
  description: "Просмотр заявки, этапов обработки, подобранных товаров и счёта.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="ru" className={ibmPlexSans.variable}>
      <body>{children}</body>
    </html>
  );
}
