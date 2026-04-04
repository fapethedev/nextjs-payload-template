import { Orbitron, Outfit, Oxanium } from "next/font/google";

const oxaniumHeading = Oxanium({
  style: ["normal"],
  subsets:["latin"],
  weight: ["200", "300", "400", "500", "600", "700", "800"],
  variable:"--font-heading",
  preload: false
});

const outfit = Outfit({
  style: ["normal"],
  subsets:["latin"],
  weight: ["100","200", "300", "400", "500", "600", "700", "800", "900"],
  variable:"--font-sans",
  preload: false
});

const orbitron = Orbitron({
  style: ["normal"],
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable:"--font-action",
  preload: false
});

export {oxaniumHeading, outfit, orbitron};
