import { blogPosts, getBlogReadingTime } from "@/content/blog-posts";
import { projects } from "@/content/projects";
import { testimonials } from "@/content/testimonials";
import { siteConfig } from "@/content/site-config";

export const homepageContent = {
  hero: {
    eyebrow: "Independent digital agency · Mumbai",
    title: "Digital experiences. Built to move businesses forward.",
    description:
      "We design and develop meaningful digital experiences that help ambitious businesses build, grow and stand out.",
    primaryAction: { label: "Explore Our Work", href: "#selected-work" },
    secondaryAction: { label: "Start a Project", href: `mailto:${siteConfig.contact.email}` },
  },
  introduction: {
    eyebrow: "A little about us",
    statementLead: "Designing for",
    statementAccent: "the next move.",
    body:
      "At Webcrafting Digital Agency, we design digital products and websites that turn ideas into meaningful brand experiences. We bring design, technology and strategy together to help businesses connect, engage and grow.",
    link: { label: "More about Webcrafting", href: "/about/" },
  },
  selectedProjects: projects,
  reasons: [
    {
      title: "Professional expertise",
      body:
        "A team specializing in design, development and user experience brings visual clarity and technical strength to every project.",
    },
    {
      title: "Customized solutions",
      body:
        "We shape functionality, design and performance around each business goal and brand.",
    },
    {
      title: "Scalable architecture",
      body:
        "Flexible solutions are built to grow with your business and support future enhancements.",
    },
    {
      title: "User-centric approach",
      body:
        "Intuitive navigation and seamless experiences help visitors stay engaged and move forward.",
    },
    {
      title: "Results-driven development",
      body:
        "Features and functionality are planned around clear business objectives.",
    },
  ],
  process: [
    {
      title: "Discovery & Strategy",
      body: "We understand your goals, audience and challenges to define a clear roadmap.",
    },
    {
      title: "Design",
      body: "We craft intuitive, visually engaging designs that reflect your brand and improve the user experience.",
    },
    {
      title: "Development",
      body: "We build fast, scalable and secure solutions using modern technologies and best practices.",
    },
    {
      title: "QA Testing",
      body: "We test performance, usability and compatibility across the experience.",
    },
    {
      title: "Launch",
      body: "We deploy with care and continue to support the work after launch.",
    },
  ],
  technologies: [
    "WordPress",
    "Shopify",
    "JavaScript",
    "Microsoft",
    "HTML",
    "WooCommerce",
    "Android",
    "Apple",
    "React",
  ],
  testimonials,
  insights: blogPosts.filter((post) => post.coverImage).slice(0, 3).map((post) => ({
    title: post.title,
    category: post.category,
    date: post.dateLabel,
    readTime: getBlogReadingTime(post),
    href: `/${post.slug}/`,
    image: post.coverImage as string,
    imageAlt: post.coverImageAlt,
  })),
} as const;
