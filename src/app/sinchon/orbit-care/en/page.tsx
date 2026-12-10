import type { Metadata } from "next";
import OrbitCareSite from "../OrbitCareSite";
import "../orbit-care.css";

export const metadata: Metadata = {
  other: { google: "notranslate" },
  title: "Sinchon Care House (working title) · GB LABS",
  description: "Treatment at the university hospital, recovery in Sinchon — a premium short-stay recovery residence (concept for review)",
  robots: { index: false, follow: false },
  openGraph: {
    title: "Sinchon Care House (working title)",
    description: "A shade for recovery in the heart of the city — treatment at the university hospital, recovery in Sinchon.",
    locale: "en_US",
    type: "website",
    images: [{ url: "/sinchon/care/og-intro.jpg", width: 1200, height: 630 }],
  },
};

export default function Page() {
  return <OrbitCareSite lang="en" />;
}
