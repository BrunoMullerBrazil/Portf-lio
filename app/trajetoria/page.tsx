import type { Metadata } from "next";
import { SITE_URL, SITE_NAME, OG_IMAGE } from "@/lib/seo";
import FigmaStage from "./FigmaStage";
import { trajPoppins, trajSyne, trajMontserrat } from "./fonts";
import styles from "./stage.module.css";

// Page-level openGraph/twitter fully replace the layout's (Next.js doesn't
// deep-merge nested metadata fields), so everything needed for a correct
// link preview has to be repeated here, not just title/description.
const PAGE_TITLE = "Minha Trajetória Profissional";
const PAGE_DESCRIPTION =
  "Eu leio empresa assim: o filme institucional é o que a empresa quer dizer sobre si. O que ela é aparece na legenda escrita às pressas.";

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: SITE_NAME,
    title: `${PAGE_TITLE} — Bruno Müller`,
    description: PAGE_DESCRIPTION,
    url: `${SITE_URL}/trajetoria/`,
    images: [{ ...OG_IMAGE, alt: PAGE_TITLE }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${PAGE_TITLE} — Bruno Müller`,
    description: PAGE_DESCRIPTION,
    images: [OG_IMAGE.url],
  },
};

// The page is the Figma frame "Minha Trajetória", rebuilt layer by layer
// (./stage.ts + ./FigmaStage.tsx). The previous free-layer canvas
// (LayerCanvas + layers.json) is kept in the folder, unused, for reference.
export default function Trajetoria() {
  return (
    <main className={`${styles.page} ${trajPoppins.variable} ${trajSyne.variable} ${trajMontserrat.variable}`}>
      <FigmaStage />
    </main>
  );
}
