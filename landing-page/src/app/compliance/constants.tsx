import { ShieldCheck, Shield, Users, Lock, type LucideIcon } from "lucide-react";
import { NBFC_NAME, NBFC_RBI_REG } from "@/lib/constants";

export const COMPLIANCE_CARDS: { icon: LucideIcon; title: string; body: string; points: string[] }[] = [
  { icon: ShieldCheck, title: "RBI Digital Lending Guidelines", body: "PocketRupee complies with the RBI\'s Guidelines on Digital Lending (September 2022) and all subsequent circulars. Key compliance areas include:", points: ["Loan disbursement only to borrower\'s bank account — no pass-through accounts", "Key Fact Statement (KFS) provided to borrower before loan execution", "Annual Percentage Rate (APR) disclosed upfront", "Cooling-off period provided as per guidelines"] },
  { icon: Shield,      title: "Fair Practices Code",            body: "Our NBFC partner, Allen\'s Housing & Finance Limited, operates under RBI\'s Fair Practices Code for NBFCs. Key principles:", points: ["Transparent communication of loan terms, fees, and charges", "No misleading advertisements or misrepresentation", "Ethical recovery practices — no harassment or coercion", "Proper grievance redressal mechanism in place"] },
  { icon: Users,       title: "KYC Norms",                     body: "We follow RBI\'s Know Your Customer (KYC) norms as mandated for digital lending. KYC verification includes:", points: ["Aadhaar-based OTP verification", "PAN card verification through NSDL/UTIISL", "Liveness check via selfie verification", "Bank account verification via penny drop or NACH"] },
  { icon: Lock,        title: "Data Privacy & Security",        body: "User data is handled in compliance with applicable data protection laws and RBI\'s data security norms:", points: ["All data transmission via 256-bit HTTPS encryption", "User data not shared without explicit consent", "Data stored on secure servers in India", "Users can request data deletion as per applicable law"] },
];

export const REGULATORY_DISCLOSURES = [
  { item: "Platform Type", detail: "Lending Service Provider (LSP)", note: "Not a lender; not regulated by RBI as a lending institution" },
  { item: "NBFC Partner", detail: NBFC_NAME, note: `RBI Registration No. ${NBFC_RBI_REG}` },
  { item: "Loan Disbursement", detail: "Directly to borrower\'s bank account", note: "No intermediate or pass-through accounts used" },
  { item: "Interest Rate (APR)", detail: "Maximum 35% per annum", note: "Disclosed in Key Fact Statement before loan acceptance" },
  { item: "Processing Fee", detail: "Variable — based on loan amount & tenure", note: "18% GST applicable on processing fee" },
  { item: "Grievance Redressal", detail: "Four tier escalation system", note: "See Grievance page for contact details" },
  { item: "Cooling-off Period", detail: "As per RBI guidelines", note: "Disclosed in loan agreement" },
  { item: "Data Storage", detail: "India-based servers only", note: "No cross-border transfer of personal data" },
];
