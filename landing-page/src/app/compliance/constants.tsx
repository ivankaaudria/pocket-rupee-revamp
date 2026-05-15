import { NBFC_NAME, NBFC_RBI_REG } from "@/lib/constants";

export const COMPLIANCE_CARDS = [
  {
    icon: <path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/>,
    title: "RBI Digital Lending Guidelines",
    body: "PocketRupee complies with the RBI's Guidelines on Digital Lending (September 2022) and all subsequent circulars. Key compliance areas include:",
    points: ["Loan disbursement only to borrower's bank account — no pass-through accounts", "Key Fact Statement (KFS) provided to borrower before loan execution", "Annual Percentage Rate (APR) disclosed upfront", "Cooling-off period provided as per guidelines"],
    delay: 1,
  },
  {
    icon: <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>,
    title: "Fair Practices Code",
    body: "Our NBFC partner, Allen's Housing & Finance Limited, operates under RBI's Fair Practices Code for NBFCs. Key principles:",
    points: ["Transparent communication of loan terms, fees, and charges", "No misleading advertisements or misrepresentation", "Ethical recovery practices — no harassment or coercion", "Proper grievance redressal mechanism in place"],
    delay: 2,
  },
  {
    icon: <><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/></>,
    title: "KYC Norms",
    body: "We follow RBI's Know Your Customer (KYC) norms as mandated for digital lending. KYC verification includes:",
    points: ["Aadhaar-based OTP verification", "PAN card verification through NSDL/UTIISL", "Liveness check via selfie verification", "Bank account verification via penny drop or NACH"],
    delay: 3,
  },
  {
    icon: <><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M9 12l2 2 4-4"/></>,
    title: "Data Privacy & Security",
    body: "User data is handled in compliance with applicable data protection laws and RBI's data security norms:",
    points: ["All data transmission via 256-bit HTTPS encryption", "User data not shared without explicit consent", "Data stored on secure servers in India", "Users can request data deletion as per applicable law"],
    delay: 4,
  },
];

export const REGULATORY_DISCLOSURES = [
  { item: "Platform Type", detail: "Lending Service Provider (LSP)", note: "Not a lender; not regulated by RBI as a lending institution" },
  { item: "NBFC Partner", detail: NBFC_NAME, note: `RBI Registration No. ${NBFC_RBI_REG}` },
  { item: "Loan Disbursement", detail: "Directly to borrower's bank account", note: "No intermediate or pass-through accounts used" },
  { item: "Interest Rate (APR)", detail: "Maximum 35% per annum", note: "Disclosed in Key Fact Statement before loan acceptance" },
  { item: "Processing Fee", detail: "Variable — based on loan amount & tenure", note: "18% GST applicable on processing fee" },
  { item: "Grievance Redressal", detail: "Four tier escalation system", note: "See Grievance page for contact details" },
  { item: "Cooling-off Period", detail: "As per RBI guidelines", note: "Disclosed in loan agreement" },
  { item: "Data Storage", detail: "India-based servers only", note: "No cross-border transfer of personal data" },
];
