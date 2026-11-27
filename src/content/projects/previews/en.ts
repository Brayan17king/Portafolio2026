import thumbnailPortalPro from "../../../assets/thumbnails/portalpro.webp";
import thumbnailIps from "../../../assets/thumbnails/ips.webp";
import thumbnailLeApp from "../../../assets/thumbnails/leapp.webp";
//import thumbnailQuibbo from "../../../assets/thumbnails/quibbo.webp";
//import thumbnailParticles from "../../../assets/thumbnails/particles.webp";
import thumbnailPokedex from "../../../assets/thumbnails/pokedex.webp";
//import thumbnailSharkie from "../../../assets/thumbnails/sharkie.webp";
//import thumbnailStreakon from "../../../assets/thumbnails/streakon.webp";

import type { ProjectPreview } from "../../types";

export default [
  {
    title: "Portal PRO",
    slug: "portalpro",
    thumbnail: thumbnailPortalPro,
    description: "School management for 11 schools",
  },
  {
    title: "IPS",
    slug: "ips",
    thumbnail: thumbnailIps,
    description: "Orders, credit and shipping for auto parts",
  },
  /**  {
    title: "StreakOn",
    slug: "streakon",
    thumbnail: thumbnailStreakon,
    description: "Social habit tracking app",
  }, */
  {
    title: "LE App",
    slug: "leapp",
    thumbnail: thumbnailLeApp,
    description: "Institutional mobile app in Flutter",
  },
  /**  {
    title: "Quibbo",
    slug: "quibbo",
    thumbnail: thumbnailQuibbo,
    description: "Multiplayer gaming platform",
  }, */
  /**  {
    title: "Sharkie",
    slug: "sharkie",
    thumbnail: thumbnailSharkie,
    description: "2D adventure game",
  }, */
  /**  {
    title: "WebGL Particles",
    slug: "particles",
    thumbnail: thumbnailParticles,
    description: "Dynamic 3D particles",
  }, */
  {
    title: "Pokédex",
    slug: "pokedex",
    thumbnail: thumbnailPokedex,
    description: "Open-source learning project",
  },
] as const satisfies ProjectPreview[];
