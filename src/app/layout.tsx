import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
 title: "Vista Garden | Construction & Development",
 description: "Vista Garden — construction and development with a focus on thoughtful planning, dependable delivery and lasting places.",
 openGraph: { title: "Vista Garden | Construction & Development", description: "Building with purpose. Construction and development.", type: "website" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
 return <html lang="en"><body>{children}</body></html>;
}
