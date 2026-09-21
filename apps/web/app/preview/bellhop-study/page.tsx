import type { Metadata, Viewport } from "next";

import { BellhopStudy } from "./BellhopStudy";

export const metadata: Metadata = {
  title: "Scroll study | St Mary's House Dental Care",
  description: "A private, disposable interaction study for St Mary's House Dental Care.",
  robots: {
    index: false,
    follow: false,
    googleBot: {
      index: false,
      follow: false,
      noimageindex: true,
    },
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function BellhopStudyPage() {
  return <BellhopStudy />;
}
