import projectsJson from "./projects.json";
import caseStudiesJson from "./case-studies.json";

export type Project = {
  slug: string;
  name: string;
  tag: string;
  status: string;
  stat: string;
  summary: string;
  image: string | null;
  imagePosition?: string;
  imageLabel: string;
  gallery: { src: string; alt: string; portrait?: boolean }[];
  featured: boolean;
  finance: boolean;
  problem: string;
  built: string;
  numbers: string;
  learned: string;
  links: { label: string; url: string }[];
};

export type Block =
  | { type: "p"; text: string }
  | { type: "list"; items: string[] }
  | { type: "flow"; label: string; steps: { title: string; detail: string; pending?: boolean }[] }
  | { type: "table"; caption: string; head: string[]; rows: string[][] }
  | { type: "figure"; name: "star-schema" | "freight-explorer" | "cohort-sql" }
  // Text that already lives on the project in projects.json, shown word for word.
  | { type: "original"; field: "problem" | "built" | "numbers" | "learned"; label?: string };

export type ClaimStatus = "Verified" | "Self-reported" | "Illustrative" | "In progress";

export type CaseStudy = {
  slug: string;
  number: string;
  name: string;
  tag: string;
  status: string;
  inProgress: boolean;
  summary: string;
  extendsProject?: boolean;
  cardStat: string;
  disclosure: string;
  finance: boolean;
  facts: { label: string; value: string }[];
  metrics: { value: string; label: string; detail: string }[];
  sections: { title: string; blocks: Block[] }[];
  skills: string[];
  claims: { claim: string; status: ClaimStatus; basis: string }[];
  project?: Project;
};

export const projects = projectsJson as Project[];
export const getProject = (slug: string) => projects.find((p) => p.slug === slug);

type CaseStudyJson = Omit<CaseStudy, "summary" | "project"> & { summary?: string };

// A case study with `extendsProject` adds to an existing project page: the
// project supplies the summary, story, screenshots and links.
export const caseStudies: CaseStudy[] = (caseStudiesJson as CaseStudyJson[]).map((c) => {
  const project = c.extendsProject ? getProject(c.slug) : undefined;
  return { ...c, project, summary: c.summary ?? project?.summary ?? "" };
});
export const getCaseStudy = (slug: string) => caseStudies.find((c) => c.slug === slug);

// Featured projects that don't have a full case study.
export const featured = projects.filter((p) => p.featured && !getCaseStudy(p.slug));

// Content still holding a [placeholder] is hidden from the hiring-facing pages.
export const isPlaceholder = (text: string) => text.includes("[");
