import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Vista Garden | A place to feel at home",
  description: "Discover Vista Garden — a thoughtful residential setting where greenery, architecture and everyday life come together.",
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://vistagarden.ge"),
  openGraph: {
    title: "Vista Garden | A place to feel at home",
    description: "Room to breathe. Space to belong. Discover Vista Garden in Georgia.",
    type: "website",
    images: ["/og-image.jpg"],
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
