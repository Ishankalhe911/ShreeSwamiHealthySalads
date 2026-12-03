import { Fraunces, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { site, fill, SITE_URL } from "@/lib/site";
import { buildSchema } from "@/lib/schema";

const display = Fraunces({ subsets: ["latin"], variable: "--font-display", display: "swap" });
const body = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-body", display: "swap" });

const title = `${site.brand.fullName} | ${site.brand.area}`;
const description = fill(site.brand.description);

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: title, template: `%s | ${site.brand.fullName}` },
  description,
  alternates: { canonical: "/" },
  openGraph: { title, description, url: SITE_URL, siteName: site.brand.fullName, locale: "en_IN", type: "website" },
  twitter: { card: "summary_large_image", title, description }
};

export default function RootLayout({ children }) {
  return (
    <html lang="en-IN" className={`${display.variable} ${body.variable}`}>
      <body>
        {buildSchema().map((s, i) => (
          <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />
        ))}
        {children}
      </body>
    </html>
  );
}
