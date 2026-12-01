import { Poppins, Syne_Mono, Montserrat } from "next/font/google";

// Fonts used by the Figma frame "Minha Trajetória".
export const trajPoppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "700", "800"],
  display: "swap",
  variable: "--font-traj-poppins",
});
export const trajSyne = Syne_Mono({
  subsets: ["latin"],
  weight: "400",
  display: "swap",
  variable: "--font-traj-syne",
});
export const trajMontserrat = Montserrat({
  subsets: ["latin"],
  weight: "900",
  display: "swap",
  variable: "--font-traj-montserrat",
});
