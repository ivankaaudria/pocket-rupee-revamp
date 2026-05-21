import { COMPANY_NAME, COMPANY_CIN, COMPANY_ADDRESS } from "@/lib/constants";

export const COMPANY_DETAILS = [
  { label: "Company Name", value: COMPANY_NAME },
  { label: "CIN Number", value: COMPANY_CIN },
  { label: "Registered Office", value: COMPANY_ADDRESS },
  { label: "Role", value: "Lending Service Provider (LSP) — Digital Lending Application (DLA)" },
];

export const MISSION_VISION_VALUES = [
  { num: "01", title: "Our Mission", desc: "To make credit accessible to every Indian through a transparent, safe, and fully digital lending process without the friction of traditional banking." },
  { num: "02", title: "Our Vision", desc: "To become India's most trusted digital lending platform by empowering individuals with fast, fair, and responsible access to personal loans." },
  { num: "03", title: "Our Values", desc: "Transparency, compliance, simplicity, and user-centricity. We put borrowers first in every decision we make." },
];
