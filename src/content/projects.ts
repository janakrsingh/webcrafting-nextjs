import type { Project } from "@/content/models";

export const projects: readonly Project[] = [
  {
    slug: "weeb-world", name: "Weeb World", category: "Ecommerce Website", href: "https://weebworld.com/", detailHref: "/clients/weeb-world/",
    image: "/images/projects/weeb-world.webp", imageAlt: "Featured ecommerce website project for Weeb World", layout: "project--wide",
    description: "The existing Webcrafting website lists Weeb World as an ecommerce website project.", technologies: [], scope: [], gallery: ["/images/projects/weeb-world.webp"], relatedProjectSlugs: ["astral-bathware", "cello-wimplast"],
  },
  {
    slug: "keller-postman", name: "Keller Postman", category: "Web Development", href: "https://www.kellerpostman.com/", detailHref: "/clients/keller-postman/",
    image: "/images/projects/keller-postman.webp", imageAlt: "Featured website development project for Keller Postman", layout: "project--narrow",
    description: "The existing Webcrafting website lists Keller Postman as a web development project.", technologies: [], scope: [], gallery: ["/images/projects/keller-postman.webp"], relatedProjectSlugs: ["fsib", "astral-bathware"],
  },
  {
    slug: "fsib", name: "FSIB", category: "Web Design", href: "https://fsib.org.in/", detailHref: "/clients/fsib/",
    image: "/images/projects/fsib.webp", imageAlt: "Featured website design project for FSIB", layout: "project--narrow",
    description: "The existing Webcrafting website lists FSIB as a web design project.", technologies: [], scope: [], gallery: ["/images/projects/fsib.webp"], relatedProjectSlugs: ["keller-postman", "tat-sat-universe"],
  },
  {
    slug: "astral-bathware", name: "Astral Bathware", category: "Web Design", href: "https://www.astralbathware.com/", detailHref: "/clients/astral-bathware/",
    image: "/images/projects/astral-bathware.webp", imageAlt: "Featured website design project for Astral Bathware", layout: "project--wide",
    description: "The existing Webcrafting website lists Astral Bathware as a web design project.", technologies: [], scope: [], gallery: ["/images/projects/astral-bathware.webp"], relatedProjectSlugs: ["weeb-world", "keller-postman"],
  },
  {
    slug: "cello-wimplast", name: "Cello Wimplast", category: "Ecommerce Website Development", href: "https://cellowimplast.com/", detailHref: "/clients/cello-wimplast/",
    image: "/images/projects/cello-wimplast.webp", imageAlt: "Featured ecommerce website project for Cello Wimplast", layout: "project--wide",
    description: "The existing Webcrafting website lists Cello Wimplast as an ecommerce website development project.", technologies: [], scope: [], gallery: ["/images/projects/cello-wimplast.webp"], relatedProjectSlugs: ["weeb-world", "tat-sat-universe"],
  },
  {
    slug: "tat-sat-universe", name: "Tat Sat Universe", category: "Ecommerce Website Development", href: "https://tatsatuniverse.com/", detailHref: "/clients/tat-sat-universe/",
    image: "/images/projects/tat-sat-universe.webp", imageAlt: "Featured ecommerce website project for Tat Sat Universe", layout: "project--narrow",
    description: "The existing Webcrafting website lists Tat Sat Universe as an ecommerce website development project.", technologies: [], scope: [], gallery: ["/images/projects/tat-sat-universe.webp"], relatedProjectSlugs: ["cello-wimplast", "fsib"],
  },
];

export const projectCategories = [...new Set(projects.map((project) => project.category))];
