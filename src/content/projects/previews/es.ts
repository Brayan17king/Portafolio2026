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
    description: "Gestión escolar para 11 liceos",
  },
  {
    title: "IPS",
    slug: "ips",
    thumbnail: thumbnailIps,
    description: "Pedidos, cartera y despachos de autopartes",
  },
  /**  {
    title: "StreakOn",
    slug: "streakon",
    thumbnail: thumbnailStreakon,
    description: "App de hábitos diarios en grupo",
  }, */
  {
    title: "LE App",
    slug: "leapp",
    thumbnail: thumbnailLeApp,
    description: "App móvil institucional en Flutter",
  },
  /**  {
    title: "Quibbo",
    slug: "quibbo",
    thumbnail: thumbnailQuibbo,
    description: "Plataforma de juegos multijugador",
  }, */
  /**  {
    title: "Sharkie",
    slug: "sharkie",
    thumbnail: thumbnailSharkie,
    description: "Juego de aventura 2D",
  }, */
  /**  {
    title: "Partículas WebGL",
    slug: "particles",
    thumbnail: thumbnailParticles,
    description: "Partículas 3D dinámicas",
  }, */
  {
    title: "Pokédex",
    slug: "pokedex",
    thumbnail: thumbnailPokedex,
    description: "Proyecto de aprendizaje open-source",
  },
] as const satisfies ProjectPreview[];