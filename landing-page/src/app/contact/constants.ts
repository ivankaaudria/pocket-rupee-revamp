import { Mail, Smartphone, Clock, User, MapPin } from "lucide-react";
import { EMAIL_SUPPORT, EMAIL_GRIEVANCE_LSP, EMAIL_GRIEVANCE_RE, COMPANY_ADDRESS, NBFC_GRO_ADDRESS } from "@/lib/constants";

export const GRIEVANCE_TIERS = [
  {
    num: "Tier 1", title: "Customer Support",
    desc: "First point of contact for all queries and complaints.",
    contacts: [
      { label: "Email", value: EMAIL_SUPPORT, href: `mailto:${EMAIL_SUPPORT}`, Icon: Mail },
      { label: "In-App Support", value: "Help section inside the PocketRupee app", Icon: Smartphone },
      { label: "Response Time", value: "1–3 Business Days", Icon: Clock },
    ],
  },
  {
    num: "Tier 2", title: "Grievance Redressal Officer LSP",
    desc: "Escalate if unresolved by customer support within 3 days.",
    contacts: [
      { label: "Designation", value: "Grievance Officer, PocketRupee", Icon: User },
      { label: "Email", value: EMAIL_GRIEVANCE_LSP, href: `mailto:${EMAIL_GRIEVANCE_LSP}`, Icon: Mail },
      { label: "Response Time", value: "Up to 5 Business Days", Icon: Clock },
      { label: "Location", value: COMPANY_ADDRESS, Icon: MapPin },
    ],
  },
  {
    num: "Tier 3", title: "Grievance Redressal Officer RE",
    desc: "Final escalation if unresolved after Grievance Officer LSP.",
    contacts: [
      { label: "Designation", value: "Nodal Officer / Principal Officer", Icon: User },
      { label: "Name", value: "Sofia R", Icon: User },
      { label: "Email", value: EMAIL_GRIEVANCE_RE, href: `mailto:${EMAIL_GRIEVANCE_RE}`, Icon: Mail },
      { label: "Response Time", value: "Up to 7 Business Days", Icon: Clock },
      { label: "Location", value: NBFC_GRO_ADDRESS, Icon: MapPin },
    ],
  },
];

export const REGULATORY_ESCALATION_PORTALS = [
  { title: "RBI Complaint Management System", desc: "For complaints not resolved within 30 days by the Regulated Entity.", portal: "cms.rbi.org.in", href: "https://cms.rbi.org.in" },
  { title: "Sachet Portal", desc: "RBI's portal to report unauthorised digital lending practices.", portal: "sachet.rbi.org.in", href: "https://sachet.rbi.org.in" },
];

type DescStep  = { num: string; title: string; desc: string; emailStep: false };
type EmailStep = { num: string; title: string; emailStep: true };
type GrievanceStep = DescStep | EmailStep;

export const GRIEVANCE_FILING_STEPS: GrievanceStep[] = [
  { num: "1", title: "Document Your Issue", desc: "Note down your complaint details: date of issue, transaction ID (if applicable), and a clear description of the problem.", emailStep: false },
  { num: "2", title: "Contact Customer Support (Tier 1)", emailStep: true },
  { num: "3", title: "Receive Acknowledgement", desc: "You will receive an acknowledgement with a complaint reference number within 24 hours of submission.", emailStep: false },
  { num: "4", title: "Escalate if Unresolved", desc: "If your complaint is not resolved within 3 business days, escalate to the Grievance Officer with your reference number.", emailStep: false },
  { num: "5", title: "Final Resolution", desc: "If still unresolved after 5 business days at Tier 2, escalate to the Nodal Officer for final resolution within 7 business days.", emailStep: false },
];
