import { IM_Fell_English, Pinyon_Script } from "next/font/google";
import "./globals.css";

const fell = IM_Fell_English({ weight: "400", style: ["normal", "italic"], subsets: ["latin"], variable: "--fell" });
const script = Pinyon_Script({ weight: "400", subsets: ["latin"], variable: "--script" });

export const metadata = { title: "Letters for you" };

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${fell.variable} ${script.variable}`}>
      <body>{children}</body>
    </html>
  );
}
