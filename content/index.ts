import projectsJson from "./projects.json";
import caseStudiesJson from "./case-studies.json";
import implementationTemplate from "./templates/implementation-case-study.json";
import timelineJson from "./timeline.json";
import competenciesJson from "./competencies.json";
import audiencesJson from "./audiences.json";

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
  // "implementation" studies follow the ten-stage rollout structure in
  // templates/implementation-case-study.json. Everything else is a "project".
  kind?: "project" | "implementation";
  // Drafts never appear in a production build. Preview them with `npm run dev`.
  draft?: boolean;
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
  // Who decided, built and checked what, including where AI tools were used.
  method?: { area: string; detail: string }[];
  // Implementation and operations work, with the evidence behind each item.
  work?: { area: string; detail: string; status: ClaimStatus; basis: string }[];
  project?: Project;
};

export const projects = projectsJson as Project[];
export const getProject = (slug: string) => projects.find((p) => p.slug === slug);

type CaseStudyJson = Omit<CaseStudy, "summary" | "project"> & { summary?: string };

// A case study with `extendsProject` adds to an existing project page: the
// project supplies the summary, story, screenshots and links.
const allCaseStudies: CaseStudy[] = [...caseStudiesJson, implementationTemplate].map((json) => {
  const c = json as CaseStudyJson;
  const project = c.extendsProject ? getProject(c.slug) : undefined;
  return { ...c, project, summary: c.summary ?? project?.summary ?? "" };
});
export const caseStudies = allCaseStudies.filter((c) => !c.draft);
export const getCaseStudy = (slug: string) =>
  (process.env.NODE_ENV === "production" ? caseStudies : allCaseStudies).find((c) => c.slug === slug);

// Titles and dates live only in timeline.json. Everything else points to an id.
export type Experience = {
  id: string;
  type: "employment" | "product" | "business" | "education";
  when: string;
  title: string;
  detail: string;
};
export const timeline = timelineJson as Experience[];
const getExperience = (id: string) => {
  const found = timeline.find((t) => t.id === id);
  if (!found) throw new Error(`Unknown experience: ${id}`);
  return found;
};

export type Competency = { id: string; name: string; text: string; experience: string[]; studies: string[] };

const basisLabel = { employment: "On the job", business: "Own business", product: "Own product", education: "Certificate" };

export function getCompetency(id: string) {
  const c = (competenciesJson as Competency[]).find((x) => x.id === id);
  if (!c) throw new Error(`Unknown competency: ${id}`);
  const experience = c.experience.map(getExperience);
  const studies = c.studies.map((slug) => {
    const study = getCaseStudy(slug);
    if (!study) throw new Error(`Unknown case study: ${slug}`);
    return study;
  });
  const basis = experience.map((e) => basisLabel[e.type]);
  if (c.studies.includes("freight-operations-analytics")) basis.push("Simulated project");
  return { ...c, experience, studies, basis: [...new Set(basis)] };
}

export type Audience = {
  slug: string;
  nav: string;
  cardText: string;
  title: string;
  eyebrow: string;
  headline: string;
  intro: string;
  description: string;
  competencies: string[];
  evidence: { study: string; why: string }[];
  cta: { title: string; text: string };
  resumes: string[];
};
export const audiences = audiencesJson as Audience[];

// Featured projects that don't have a full case study.
export const featured = projects.filter((p) => p.featured && !getCaseStudy(p.slug));

// Content still holding a [placeholder] is hidden from the hiring-facing pages.
export const isPlaceholder = (text: string) => text.includes("[");
