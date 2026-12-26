import Link from "next/link";
import Header, { Logo } from "@/components/Header";
import { email } from "@/data/site";
import { company, legal } from "@/data/legal";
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
      <body>
        <Header />
        {children}
        <footer className="dark">
        <Logo />
        <p>Paper-based water cartons for brand campaigns in India.</p>
        <div className="footer-links">
          <div>
            <strong>Cartons</strong>
            <Link href="/prototype">See the prototype</Link>
            <Link href="/product">Products</Link>
            <Link href="/product/how-it-works">How it works</Link>
            <Link href="/design-your-carton">Custom branding</Link>
          </div>
          <div>
            <strong>Campaigns</strong>
            <Link href="/advertise-with-us">Advertising</Link>
            <Link href="/solutions/distribution-partners">Distribution</Link>
            <Link href="/solutions">Solutions</Link>
          </div>
          <div>
            <strong>Company</strong>
            <Link href="/sustainability">Sustainability</Link>
            <Link href="/about-us">About</Link>
            <Link href="/resources">Resources</Link>
          </div>
          <div>
            <strong>Contact</strong>
            <Link href="/contact">Enquiries</Link>
            <a href={"mailto:" + email}>{email}</a>
          </div>
        </div>
        <div className="footer-legal">
          <span>© 2026 {company.name}</span>
          <nav aria-label="Legal">
            {Object.values(legal).map(({ title, href }) => (
              <Link key={href} href={href}>{title}</Link>
            ))}
          </nav>
        </div>
      </footer>
      </body>
    </html>
  );
}
