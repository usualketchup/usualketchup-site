import projectsJson from "./projects.json";

export type Project = {
  slug: string;
  name: string;
  tag: string;
  summary: string;
  image: string | null;
  imageLabel: string;
  featured: boolean;
  finance: boolean;
  problem: string;
  built: string;
  numbers: string;
  learned: string;
  links: { label: string; url: string }[];
};

export const projects = projectsJson as Project[];
export const featured = projects.filter((p) => p.featured);
export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
