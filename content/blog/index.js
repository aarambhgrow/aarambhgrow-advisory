import OpcVsPvtLtd, { metadata as opcVsPvtLtd } from "./opc-vs-private-limited-company-2026.mdx";
import UdyamRegistration, { metadata as udyamRegistration } from "./udyam-registration-2026.mdx";
import PvtLtdRegistration, { metadata as pvtLtdRegistration } from "./private-limited-company-registration-india-2026.mdx";
import PvtLtdVsLlp, { metadata as pvtLtdVsLlp } from "./private-limited-vs-llp-2026.mdx";
import PvtLtdCompliance, { metadata as pvtLtdCompliance } from "./private-limited-company-compliance-checklist-2026.mdx";
import IecCodeGuide, {
  metadata as iecCodeGuide,
} from "./iec-code-registration-guide-2026.mdx";
/*
  Blog registry. To publish a post: add an .mdx file in this folder with an
  `export const metadata` block, then register it here with its slug.
*/
const entries = [
  { slug: "opc-vs-private-limited-company-2026", metadata: opcVsPvtLtd, Content: OpcVsPvtLtd },
  { slug: "udyam-registration-2026", metadata: udyamRegistration, Content: UdyamRegistration },
  { slug: "private-limited-vs-llp-2026", metadata: pvtLtdVsLlp, Content: PvtLtdVsLlp },
  { slug: "private-limited-company-registration-india-2026", metadata: pvtLtdRegistration, Content: PvtLtdRegistration },
  { slug: "private-limited-company-compliance-checklist-2026", metadata: pvtLtdCompliance, Content: PvtLtdCompliance },
  {
  slug: "iec-code-registration-guide-2026",
  metadata: iecCodeGuide,
  Content: IecCodeGuide,
},
];

/* Newest first. */
export const posts = entries
  .map(({ slug, metadata }) => ({ slug, ...metadata }))
  .sort((a, b) => new Date(b.date) - new Date(a.date));

export const getPost = (slug) => {
  const entry = entries.find((e) => e.slug === slug);
  return entry ? { slug, ...entry.metadata, Content: entry.Content } : null;
};

export const formatDate = (date) =>
  new Date(date).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });
