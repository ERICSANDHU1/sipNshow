import localFont from "next/font/local";
import "./globals.css";
import "./site.css";
const anton = localFont({
  src: "../../node_modules/@fontsource/anton/files/anton-latin-400-normal.woff2",
  variable: "--display",
});
const geist = localFont({
  src: "../../node_modules/next/dist/next-devtools/server/font/geist-latin.woff2",
  variable: "--font-geist-sans",
  weight: "100 900",
});
export const metadata = {
  metadataBase: new URL("https://www.sipnshow.com"),
  title: "SipNShow | Advertising-funded water cartons",
  description:
    "Explore our 500 ml water carton prototype, plan a printed campaign or join our Delhi NCR pilot.",
  openGraph: { images: ["/photo6.jpeg"] },
  icons: { icon: "/icon.svg" },
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en-IN" className={[geist.variable, anton.variable].join(" ")}>
      <body>{children}</body>
    </html>
  );
}
