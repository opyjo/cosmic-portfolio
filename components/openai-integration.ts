import {
  edTechProjects,
  education,
  experience,
  otherProducts,
  profile,
  skillGroups,
} from "@/data/portfolio";

export const resumeContext = [
  `${profile.name} — ${profile.role}`,
  `Location: ${profile.location} | Phone: ${profile.phone} | Email: ${profile.email}`,
  `Links: GitHub (${profile.links.github}), LinkedIn (${profile.links.linkedin}), X (${profile.links.twitter}), Blog (${profile.links.hashnode}), Linktree (${profile.links.linktree})`,
  "",
  "SUMMARY",
  profile.subheadline,
  "",
  "EDTECH WEBSITES & LEARNING PLATFORMS (12+)",
  ...edTechProjects.map(
    (p) =>
      `- ${p.title} (${p.category}): ${p.summary} Stack: ${p.stack.join(", ")}. ${
        p.liveUrl ? `Live: ${p.liveUrl}.` : ""
      } GitHub: ${p.githubUrl}`
  ),
  "",
  "OTHER PRODUCTS & ENGINEERING TOOLS",
  ...otherProducts.map(
    (p) =>
      `- ${p.title} (${p.kind}): ${p.description} ${
        p.liveUrl ? `Live: ${p.liveUrl}.` : ""
      }`
  ),
  "",
  "WORK EXPERIENCE",
  ...experience.map(
    (job) =>
      `${job.company} — ${job.role} (${job.period}, ${job.location})\n${job.highlights
        .map((h) => `  • ${h}`)
        .join("\n")}`
  ),
  "",
  "SKILLS",
  ...skillGroups.map((g) => `${g.category}: ${g.skills.join(", ")}`),
  "",
  "EDUCATION",
  ...education.map((e) => `${e.degree} — ${e.institution}, ${e.location}`),
].join("\n");
