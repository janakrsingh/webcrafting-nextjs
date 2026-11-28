import { services } from "@/content/services";

export const serviceDetails = Object.fromEntries(
  services.map(({ slug, description, offerings }) => [slug, { description, offerings }]),
);
