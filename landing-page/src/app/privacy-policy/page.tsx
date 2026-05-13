import Link from "next/link";
import { PageHero } from "@/components/shared";

export const metadata = { title: "Privacy Policy | PocketRupee – Fast Loan" };

const sections = [
  { id: "intro", title: "Introduction" },
  { id: "operator", title: "Platform Operator" },
  { id: "lender", title: "Lending Partner" },
  { id: "s1", title: "1. Objective" },
  { id: "s2", title: "2. Scope" },
  { id: "s3", title: "3. Data Collected" },
  { id: "s4", title: "4. Purpose of Collection" },
  { id: "s5", title: "5. Legal Basis" },
  { id: "s6", title: "6. Digital Lending Disclosure" },
  { id: "s7", title: "7. Data Sharing" },
  { id: "s8", title: "8. Data Retention" },
  { id: "s9", title: "9. Data Security" },
  { id: "s10", title: "10. Your Rights" },
  { id: "s11", title: "11. Withdrawal of Consent" },
  { id: "s12", title: "12. Grievance Redressal" },
  { id: "s13", title: "13. Cookies & Tracking" },
  { id: "s14", title: "14. Amendments" },
];

function SecNum({ n }: { n: string | number }) {
  return (
    <span className="inline-flex items-center justify-center w-7 h-7 rounded-full shrink-0 text-white text-[0.75rem] font-extrabold bg-gradient-to-br from-pr-secondary to-pr-primary">
      {n}
    </span>
  );
}

const CalendarIcon = () => (
  <svg
    viewBox="0 0 24 24"
    className="w-3.5 h-3.5 shrink-0"
    fill="none"
    stroke="var(--color-pr-secondary)"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
    <line x1="16" y1="2" x2="16" y2="6" />
    <line x1="8" y1="2" x2="8" y2="6" />
    <line x1="3" y1="10" x2="21" y2="10" />
  </svg>
);

const DownloadIcon = () => (
  <svg
    viewBox="0 0 24 24"
    className="w-4 h-4 shrink-0"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4" />
    <polyline points="7 10 12 15 17 10" />
    <line x1="12" y1="15" x2="12" y2="3" />
  </svg>
);

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHero
        badge="Data & Privacy"
        title="Privacy Policy"
        subtitle="We are committed to protecting your personal data. This policy explains what data we collect, how we use it, and your rights."
        currentPage="Privacy Policy"
      />

      <section className="py-24 bg-white">
        <div className="max-w-[var(--max-w)] mx-auto px-5 md:px-8">
          <div className="flex gap-12 items-start">

            {/* Sticky TOC */}
            <aside className="hidden lg:block w-[260px] shrink-0 sticky top-[calc(var(--nav-h)+24px)] max-h-[calc(100vh-var(--nav-h)-48px)] overflow-y-auto">
              <div className="bg-pr-bg-alt rounded-[var(--r-md)] p-6 border border-[rgba(12,31,63,0.08)]">
                <span className="block text-[0.75rem] font-extrabold tracking-[2px] uppercase text-pr-secondary mb-4">
                  Contents
                </span>
                <nav className="flex flex-col">
                  {sections.map((s) => (
                    <a
                      key={s.id}
                      href={`#${s.id}`}
                      className="block text-[0.875rem] font-medium text-pr-muted px-3 py-2 rounded-md no-underline transition-colors hover:text-pr-secondary hover:bg-[rgba(26,94,196,0.06)]"
                    >
                      {s.title}
                    </a>
                  ))}
                </nav>
              </div>
            </aside>

            {/* Content */}
            <div className="flex-1 min-w-0 max-w-[720px]">

              {/* Updated tag */}
              <div className="inline-flex items-center gap-1.5 text-[0.8125rem] text-pr-muted bg-pr-bg-alt rounded-full px-3.5 py-1.5 border border-[rgba(12,31,63,0.08)] mb-8">
                <CalendarIcon />
                Last updated: January 2026
              </div>

              {/* PDF Banner */}
              <div
                className="flex items-center justify-between flex-wrap gap-4 rounded-[var(--r-md)] px-7 py-6 mb-14 bg-[linear-gradient(135deg,rgba(26,94,196,0.07),rgba(12,31,63,0.05))] border border-[rgba(26,94,196,0.2)]"
              >
                <div>
                  <h4 className="text-[1rem] font-bold text-pr-text mb-1 [font-family:var(--font-plus-jakarta)]">
                    Full Privacy Policy Document
                  </h4>
                  <p className="text-[0.875rem] text-pr-muted">Download the complete privacy policy as a PDF.</p>
                </div>
                <a
                  href="/assets/pdf/privacy-policy.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-[0.875rem] font-bold text-white px-[22px] py-[11px] rounded-lg no-underline whitespace-nowrap transition-transform duration-150 hover:-translate-y-px [font-family:var(--font-plus-jakarta)] bg-[linear-gradient(135deg,var(--c-secondary),var(--c-primary))] shadow-[0_4px_16px_rgba(26,94,196,0.28)]"
                >
                  <DownloadIcon />
                  Download PDF
                </a>
              </div>

              {/* INTRO */}
              <div id="intro" className="mb-14 scroll-mt-[calc(var(--nav-h)+24px)]">
                <p className="text-[0.9375rem] text-pr-muted leading-[1.82] mb-4">Welcome to Pocket Rupee. Pocket Rupee is a digital lending platform developed and operated by PHRENOLOGICAL INFO AUDIT AND APP SOLUTION PRIVATE LIMITED. We act as a technology service provider and Lending Service Provider (LSP), facilitating loan services offered by regulated lending partners.</p>
                <p className="text-[0.9375rem] text-pr-muted leading-[1.82] mb-4">We fully understand your concern and trust regarding personal information, and we regard the protection of your privacy as our core responsibility and commitment. This Privacy Policy explains how we collect, use, store, share, and protect your personal information.</p>
                <p className="text-[0.9375rem] text-pr-muted leading-[1.82]">This policy becomes applicable from the first time you access or use the website or mobile application. By accessing or using the services, you provide your free, specific, informed and unconditional consent to this Privacy Policy and the Terms of Use.</p>
              </div>

              {/* OPERATOR */}
              <div id="operator" className="mb-14 scroll-mt-[calc(var(--nav-h)+24px)]">
                <h2 className="flex items-center gap-3 font-extrabold text-[1.25rem] text-pr-text mb-4 pb-3 border-b-2 border-pr-bg-alt">
                  Platform Operator
                </h2>
                <p className="text-[0.9375rem] text-pr-muted leading-[1.82] mb-4">The Pocket Rupee platform is operated by PHRENOLOGICAL INFO AUDIT AND APP SOLUTION PRIVATE LIMITED, which provides technology infrastructure and operational support for digital lending services.</p>
                <ul className="ml-5 flex flex-col gap-2.5 [&>li::marker]:text-[var(--color-pr-secondary)]">
                  <li className="text-[0.9375rem] text-pr-muted leading-[1.72]"><strong className="text-pr-text">Registered Address:</strong> Shop No.270, Sahara Shopping Centre, Lekhraj Market, Faizabad Road, Lucknow, Uttar Pradesh, India – 226016</li>
                  <li className="text-[0.9375rem] text-pr-muted leading-[1.72]"><strong className="text-pr-text">CIN:</strong> U72900UP2022PTC168652</li>
                  <li className="text-[0.9375rem] text-pr-muted leading-[1.72]"><strong className="text-pr-text">Contact Email:</strong> <a href="mailto:operation@pocketrupee.in" className="text-pr-secondary font-semibold no-underline hover:underline">operation@pocketrupee.in</a></li>
                </ul>
              </div>

              {/* LENDING PARTNER */}
              <div id="lender" className="mb-14 scroll-mt-[calc(var(--nav-h)+24px)]">
                <h2 className="flex items-center gap-3 font-extrabold text-[1.25rem] text-pr-text mb-4 pb-3 border-b-2 border-pr-bg-alt">
                  Lending Partner (NBFC)
                </h2>
                <p className="text-[0.9375rem] text-pr-muted leading-[1.82] mb-4">Loan products available on the Pocket Rupee platform are provided by our regulated lending partner Allen&apos;s Housing &amp; Finance Limited. All loan approvals, disbursements, and lending decisions are made solely by Allen&apos;s Housing &amp; Finance Limited.</p>
                <ul className="ml-5 flex flex-col gap-2.5 [&>li::marker]:text-[var(--color-pr-secondary)]">
                  <li className="text-[0.9375rem] text-pr-muted leading-[1.72]"><strong className="text-pr-text">Registered Address:</strong> 3rd Floor, RGM-260 Allen Estate, Krishnapur Road, Kolkata, West Bengal 700102, India</li>
                  <li className="text-[0.9375rem] text-pr-muted leading-[1.72]"><strong className="text-pr-text">License Number:</strong> No. B.05.06399</li>
                  <li className="text-[0.9375rem] text-pr-muted leading-[1.72]"><strong className="text-pr-text">CIN:</strong> U65993WB1992PLC056844</li>
                </ul>
              </div>

              {/* Sections 1–14 */}
              {[
                {
                  id: "s1", num: "1", title: "Objective",
                  content: <p className="text-[0.9375rem] text-pr-muted leading-[1.82]">We collect, receive, possess, store, deal with, or otherwise handle information provided by users in the course of offering or providing our products or services. This policy has been developed and implemented to ensure the lawful handling of personal information, including sensitive personal data or information of such users, and to ensure that users provide their personal information to us with free, specific, informed, and unambiguous consent.</p>,
                },
                {
                  id: "s2", num: "2", title: "Scope",
                  content: <>
                    <p className="text-[0.9375rem] text-pr-muted leading-[1.82] mb-4">We process your Personal Data on the basis of your free, specific, informed, and unambiguous consent for the following purposes:</p>
                    <ul className="ml-5 flex flex-col gap-2.5 [&>li::marker]:text-[var(--color-pr-secondary)]">
                      {["Processing and evaluation of your loan application.", "Credit assessment, underwriting, and risk evaluation.", "Conducting KYC, e-KYC, Video KYC, and related identity verification processes.", "Obtaining and sharing credit reports with Credit Information Companies.", "Loan servicing, account maintenance, and customer support.", "Sending service-related communications and updates.", "Sending promotional or marketing communications, where separate and explicit consent has been obtained."].map((p) => (
                        <li key={p} className="text-[0.9375rem] text-pr-muted leading-[1.72]">{p}</li>
                      ))}
                    </ul>
                  </>,
                },
                {
                  id: "s3", num: "3", title: "Categories of Personal Data Collected",
                  content: <>
                    <p className="text-[0.9375rem] text-pr-muted leading-[1.82] mb-4">The company may collect and process the following categories of personal data:</p>
                    <ul className="ml-5 flex flex-col gap-2.5 [&>li::marker]:text-[var(--color-pr-secondary)]">
                      {["Identification and Personal Identity Information: Name, date of birth, gender, photograph, mobile phone number, email address, PAN, Aadhaar, and other identity verification documents.", "Contact Information: Residential address, email address, and telephone number.", "Financial, Credit and Employment Information: Income details, employment information, bank account details, credit reports, credit scores, and repayment history.", "Loan and Security Information: Loan application details, sanctioned loan terms, and repayment records.", "Technical, Device and Usage Information: IP address, device model, operating system version, and other device identifiers for security and fraud prevention."].map((p) => (
                        <li key={p} className="text-[0.9375rem] text-pr-muted leading-[1.72]">{p}</li>
                      ))}
                    </ul>
                  </>,
                },
                {
                  id: "s4", num: "4", title: "Purpose of Data Collection",
                  content: <p className="text-[0.9375rem] text-pr-muted leading-[1.82]">The Company processes Personal Data solely for specified, lawful, and legitimate purposes including: receipt, appraisal, evaluation, and underwriting of loan applications; conducting KYC verification and customer due diligence; obtaining credit information; loan disbursement, account administration, and repayment processing; compliance with applicable laws and regulatory directions; prevention and detection of fraud and financial crime; handling queries, complaints, and grievance redressal; and sending communications regarding loan accounts and service updates.</p>,
                },
                {
                  id: "s5", num: "5", title: "Legal Basis for Processing",
                  content: <p className="text-[0.9375rem] text-pr-muted leading-[1.82]">The Company processes Personal Data on lawful grounds in accordance with the Digital Personal Data Protection Act, 2023 and applicable laws, including: pursuant to the free, specific, informed and unambiguous consent of the Data Principal; where necessary for the performance of a loan agreement; where necessary for compliance with legal and regulatory obligations including RBI directions; and for legitimate uses recognized under applicable law including prevention and detection of fraud.</p>,
                },
                {
                  id: "s6", num: "6", title: "Digital Lending Specific Disclosure",
                  content: (
                    <ul className="ml-5 flex flex-col gap-2.5 [&>li::marker]:text-[var(--color-pr-secondary)]">
                      {["The Company complies with the RBI (Digital Lending) Directions, 2025, as amended from time to time.", "The Company collects Personal Data strictly on a need-based basis only to the extent necessary for processing loan applications.", "The Company shall not access mobile phone resources such as contact lists, call logs, or media files, except where strictly necessary for a lawful purpose.", "The Company does not store biometric data of borrowers unless required under applicable law.", "All Personal Data shall be stored and processed on servers located in India.", "Any data processing activity carried out outside India shall be repatriated to Indian servers within 24 hours."].map((p) => (
                        <li key={p} className="text-[0.9375rem] text-pr-muted leading-[1.72]">{p}</li>
                      ))}
                    </ul>
                  ),
                },
                {
                  id: "s7", num: "7", title: "Sharing and Disclosure of Personal Data",
                  content: <>
                    <p className="text-[0.9375rem] text-pr-muted leading-[1.82] mb-4">The Company may share or disclose Personal Data only in accordance with applicable law. Personal Data shall not be sold or disclosed for unrelated commercial purposes without explicit consent. Categories of recipients include:</p>
                    <ul className="ml-5 flex flex-col gap-2.5 [&>li::marker]:text-[var(--color-pr-secondary)]">
                      {["Lending Partner (Allen's Housing & Finance Limited) for credit assessment, loan processing, and servicing.", "Regulatory and Statutory Authorities including RBI, courts, and law enforcement agencies.", "Credit Information Companies for credit appraisal and reporting.", "Co-lenders and Assignment Partners for loan disbursement and portfolio transfer.", "Outsourcing Partners for loan processing, customer support, and collections.", "Technology Service Providers for digital onboarding and loan processing.", "Auditors, Legal Advisors, and Consultants for audit, compliance, and legal purposes."].map((p) => (
                        <li key={p} className="text-[0.9375rem] text-pr-muted leading-[1.72]">{p}</li>
                      ))}
                    </ul>
                  </>,
                },
                {
                  id: "s8", num: "8", title: "Data Retention",
                  content: <p className="text-[0.9375rem] text-pr-muted leading-[1.82]">The Company retains Personal Data only for as long as necessary to fulfil the purposes for which it was collected, to comply with contractual obligations, applicable laws, and RBI record retention norms, including KYC and anti-money laundering obligations. Once the purpose is fulfilled, data is securely deleted, anonymised, or destroyed in accordance with applicable law. The Company does not knowingly collect or process Personal Data of individuals below the age of 18 years without verifiable consent from a parent or legal guardian.</p>,
                },
                {
                  id: "s9", num: "9", title: "Data Security Practices",
                  content: <p className="text-[0.9375rem] text-pr-muted leading-[1.82]">The Company implements and maintains reasonable security practices to protect Personal Data against unauthorized access, disclosure, alteration, or destruction, in accordance with the Information Technology (Reasonable Security Practices and Procedures and Sensitive Personal Data or Information) Rules, 2011. Security measures include encryption of data in transit and at rest, role-based access controls, regular security audits, secure authentication mechanisms, and monitoring of systems. The Company also maintains an incident response plan to address and remediate any security incidents or data breaches.</p>,
                },
                {
                  id: "s10", num: "10", title: "Rights of Data Principal",
                  content: <>
                    <p className="text-[0.9375rem] text-pr-muted leading-[1.82] mb-4">In accordance with the Digital Personal Data Protection Act, 2023, Data Principals have the following rights:</p>
                    <ul className="ml-5 flex flex-col gap-2.5 [&>li::marker]:text-[var(--color-pr-secondary)]">
                      {["Right of Access: Obtain confirmation of whether Personal Data is being processed.", "Right to Correction and Erasure: Request correction of inaccurate data or erasure of unlawfully processed data.", "Right to Data Portability: Obtain a copy of Personal Data in a structured, machine-readable format.", "Right to Withdraw Consent: Withdraw previously provided consent at any time.", "Right to Grievance Redressal: Lodge complaints relating to the processing of Personal Data.", "Right of Nomination: Nominate a person to exercise these rights in the event of death or incapacitation."].map((p) => (
                        <li key={p} className="text-[0.9375rem] text-pr-muted leading-[1.72]">{p}</li>
                      ))}
                    </ul>
                  </>,
                },
                {
                  id: "s11", num: "11", title: "Withdrawal of Consent",
                  content: <p className="text-[0.9375rem] text-pr-muted leading-[1.82]">A Data Principal may withdraw consent at any time by submitting a request through the mechanisms provided by the Company. Withdrawal of consent will be effective prospectively and shall not affect processing conducted prior to such withdrawal. Withdrawal of consent may impact the availability of certain products or services.</p>,
                },
                {
                  id: "s12", num: "12", title: "Grievance Redressal Mechanism",
                  content: <>
                    <p className="text-[0.9375rem] text-pr-muted leading-[1.82] mb-4">The Company has established a grievance redressal mechanism to address complaints regarding the processing of Personal Data. The Grievance Officer can be contacted at:</p>
                    <ul className="ml-5 flex flex-col gap-2.5 [&>li::marker]:text-[var(--color-pr-secondary)]">
                      <li className="text-[0.9375rem] text-pr-muted leading-[1.72]"><strong className="text-pr-text">Email:</strong> <a href="mailto:operation@pocketrupee.in" className="text-pr-secondary font-semibold no-underline hover:underline">operation@pocketrupee.in</a></li>
                      <li className="text-[0.9375rem] text-pr-muted leading-[1.72]"><strong className="text-pr-text">Postal Address:</strong> Shop No.270, Sahara Shopping Centre, Lekhraj Market, Faizabad Road, Lucknow, Uttar Pradesh – 226016</li>
                    </ul>
                  </>,
                },
                {
                  id: "s13", num: "13", title: "Cookies and Tracking",
                  content: <p className="text-[0.9375rem] text-pr-muted leading-[1.82]">The Company&apos;s digital platforms may use cookies, web beacons, and similar tracking technologies to enhance user experience, monitor site usage, and support analytics. Users may choose to disable cookies through their browser settings; however, certain features may be limited as a result. The Company&apos;s use of cookies is in accordance with applicable law and best practices for digital data privacy.</p>,
                },
                {
                  id: "s14", num: "14", title: "Amendments to Privacy Policy",
                  content: <p className="text-[0.9375rem] text-pr-muted leading-[1.82]">The Company reserves the right to update or amend this Privacy Policy from time to time to reflect changes in legal, regulatory, or operational requirements. The effective date of any such amendment will be communicated through the Company&apos;s website or other appropriate means. Continued use of the Company&apos;s services after such changes shall constitute acceptance of the updated Privacy Policy.</p>,
                },
              ].map((sec) => (
                <div key={sec.id} id={sec.id} className="mb-14 scroll-mt-[calc(var(--nav-h)+24px)]">
                  <h2 className="flex items-center gap-3 font-extrabold text-[1.25rem] text-pr-text mb-4 pb-3 border-b-2 border-pr-bg-alt">
                    <SecNum n={sec.num} /> {sec.title}
                  </h2>
                  {sec.content}
                </div>
              ))}

            </div>
          </div>
        </div>
      </section>
    </>
  );
}
