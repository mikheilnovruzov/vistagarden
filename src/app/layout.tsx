import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Vista Garden | A greener way to live",
  description: "Discover Vista Garden — a considered residential community designed around nature, comfort and connection.",
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://vistagarden.ge"),
  openGraph: { title: "Vista Garden", description: "A greener way to live.", type: "website" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
