import { PageHero } from "@/components/shared";
import { Calendar, Download } from "lucide-react";
import { COMPANY_ADDRESS, COMPANY_CIN, EMAIL_OPERATION, NBFC_RBI_REG } from "@/lib/constants";
import { PRIVACY_POLICY_SECTIONS } from "./constants";

export const metadata = {
  title: "Privacy Policy | PocketRupee – Fast Loan",
  description:
    "Read PocketRupee's privacy policy covering data collection, usage, sharing, and your rights under the Digital Personal Data Protection Act, 2023 and RBI's digital lending guidelines.",
};

function SecNum({ n }: { n: string | number }) {
  return (
    <span className="inline-flex items-center justify-center w-7 h-7 rounded-full shrink-0 text-white text-[0.75rem] font-extrabold bg-gradient-to-br from-pr-secondary to-pr-primary">
      {n}
    </span>
  );
}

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
                  {PRIVACY_POLICY_SECTIONS.map((s) => (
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
                <Calendar className="w-3.5 h-3.5 shrink-0 text-pr-secondary" />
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
                  <Download className="w-4 h-4 shrink-0" />
                  Download PDF
                </a>
              </div>

              {/* INTRO */}
              <div id="intro" className="mb-14 scroll-mt-[calc(var(--nav-h)+24px)]">
                <p className="text-[0.9375rem] text-pr-muted leading-[1.82] mb-4">Welcome to Pocket Rupee.</p>
                <p className="text-[0.9375rem] text-pr-muted leading-[1.82] mb-4">Pocket Rupee is a digital lending platform developed and operated by PHRENOLOGICAL INFO AUDIT AND APP SOLUTION PRIVATE LIMITED (hereinafter referred to as &quot;we&quot;, &quot;us&quot;). We act as a technology service provider and Lending Service Provider (LSP), facilitating loan services offered by regulated lending partners through the Pocket Rupee platform.</p>
                <p className="text-[0.9375rem] text-pr-muted leading-[1.82] mb-4">We fully understand your concern and trust regarding personal information, and we regard the protection of your privacy as our core responsibility and commitment. This Privacy Policy is designed to clearly explain how we collect, use, store, share, and protect your personal information when you use our services, and to clarify the rights you have in this regard.</p>
                <p className="text-[0.9375rem] text-pr-muted leading-[1.82] mb-4">Users should note that this policy is automatically applicable to any person who accesses the website or mobile application for any purpose such as transacting, displaying or uploading information, views, or otherwise using the services. For the purpose of this policy, references to <strong>&quot;you&quot;</strong> mean any person submitting any data or information through the platform.</p>
                <p className="text-[0.9375rem] text-pr-muted leading-[1.82]">This policy becomes applicable from the first time you access or use the website or mobile application. Therefore, please read this Privacy Policy and the Terms of Use carefully before accessing or using the services. By accessing or using the services, you provide your free, specific, informed and unconditional consent to this Privacy Policy and the Terms of Use. If you do not agree with this policy, please refrain from using our services.</p>
              </div>

              {/* OPERATOR */}
              <div id="operator" className="mb-14 scroll-mt-[calc(var(--nav-h)+24px)]">
                <h2 className="flex items-center gap-3 font-extrabold text-[1.25rem] text-pr-text mb-4 pb-3 border-b-2 border-pr-bg-alt">
                  Platform Operator
                </h2>
                <p className="text-[0.9375rem] text-pr-muted leading-[1.82] mb-4">The Pocket Rupee platform is operated by PHRENOLOGICAL INFO AUDIT AND APP SOLUTION PRIVATE LIMITED, which provides technology infrastructure and operational support for digital lending services.</p>
                <p className="text-[0.9375rem] text-pr-muted leading-[1.82] mb-4">Company details of PHRENOLOGICAL INFO AUDIT AND APP SOLUTION PRIVATE LIMITED are as follows:</p>
                <ul className="ml-5 list-disc space-y-2.5 [&>li::marker]:text-pr-secondary">
                  <li className="text-[0.9375rem] text-pr-muted leading-[1.72]"><strong className="text-pr-text">Registered Address:</strong> {COMPANY_ADDRESS}</li>
                  <li className="text-[0.9375rem] text-pr-muted leading-[1.72]"><strong className="text-pr-text">CIN:</strong> {COMPANY_CIN}</li>
                  <li className="text-[0.9375rem] text-pr-muted leading-[1.72]"><strong className="text-pr-text">Contact Email:</strong> <a href={`mailto:${EMAIL_OPERATION}`} className="text-pr-secondary font-semibold no-underline hover:underline">{EMAIL_OPERATION}</a></li>
                </ul>
                <p className="text-[0.9375rem] text-pr-muted leading-[1.82] mt-4">The company acts solely as a technology service provider and Lending Service Provider (LSP) and does not directly provide loans.</p>
              </div>

              {/* LENDING PARTNER */}
              <div id="lender" className="mb-14 scroll-mt-[calc(var(--nav-h)+24px)]">
                <h2 className="flex items-center gap-3 font-extrabold text-[1.25rem] text-pr-text mb-4 pb-3 border-b-2 border-pr-bg-alt">
                  Lending Partner (NBFC)
                </h2>
                <p className="text-[0.9375rem] text-pr-muted leading-[1.82] mb-4">Loan products available on the Pocket Rupee platform are provided by our regulated lending partner Allen&apos;s Housing &amp; Finance Limited.</p>
                <p className="text-[0.9375rem] text-pr-muted leading-[1.82] mb-4">Company details are as follows:</p>
                <ul className="ml-5 list-disc space-y-2.5 [&>li::marker]:text-pr-secondary">
                  <li className="text-[0.9375rem] text-pr-muted leading-[1.72]"><strong className="text-pr-text">Registered Address:</strong> 3rd Floor, RGM-260 Allen Estate, Krishnapur Road, Kolkata, West Bengal 700102, India</li>
                  <li className="text-[0.9375rem] text-pr-muted leading-[1.72]"><strong className="text-pr-text">License Number:</strong> No. {NBFC_RBI_REG}</li>
                  <li className="text-[0.9375rem] text-pr-muted leading-[1.72]"><strong className="text-pr-text">CIN:</strong> U65993WB1992PLC056844</li>
                </ul>
                <p className="text-[0.9375rem] text-pr-muted leading-[1.82] mt-4">Allen&apos;s Housing &amp; Finance Limited is a Non-Banking Financial Company (NBFC) registered with the Reserve Bank of India (RBI) under the Companies Act, 2013. All loan approvals, loan disbursements, and lending decisions are made solely by Allen&apos;s Housing &amp; Finance Limited in accordance with applicable Indian laws and RBI regulatory guidelines. We only provide technology infrastructure and operational support to facilitate the digital lending process.</p>
              </div>

              {/* Sections 1–14 */}
              {[
                {
                  id: "s1", num: "1", title: "Objective",
                  content: <p className="text-[0.9375rem] text-pr-muted leading-[1.82]">We collect, receive, possess, store, deal with, or otherwise handle information provided by users in the course of offering or providing our products or services, either directly or through various digital channels. This policy has been developed and implemented to ensure the lawful handling of personal information, including sensitive personal data or information of such users, and to ensure that users provide their personal information to us with free, specific, informed, and unambiguous consent.</p>,
                },
                {
                  id: "s2", num: "2", title: "Scope",
                  content: <>
                    <p className="text-[0.9375rem] text-pr-muted leading-[1.82] mb-4">We process your Personal Data on the basis of your free, specific, informed, and unambiguous consent obtained at the time of collection of such data for the following purposes:</p>
                    <ul className="ml-5 list-disc space-y-2.5 [&>li::marker]:text-pr-secondary">
                      <li className="text-[0.9375rem] text-pr-muted leading-[1.72]">Processing and evaluation of your loan application.</li>
                      <li className="text-[0.9375rem] text-pr-muted leading-[1.72]">Credit assessment, underwriting, and risk evaluation.</li>
                      <li className="text-[0.9375rem] text-pr-muted leading-[1.72]">Conducting Know Your Customer (KYC), e-KYC, Video KYC, and related identity verification processes.</li>
                      <li className="text-[0.9375rem] text-pr-muted leading-[1.72]">Obtaining and sharing credit reports with Credit Information Companies.</li>
                      <li className="text-[0.9375rem] text-pr-muted leading-[1.72]">Loan servicing, account maintenance, and customer support.</li>
                      <li className="text-[0.9375rem] text-pr-muted leading-[1.72]">Facilitating insurance or other ancillary products where specifically opted by you.</li>
                      <li className="text-[0.9375rem] text-pr-muted leading-[1.72]">Sending service-related communications and updates.</li>
                      <li className="text-[0.9375rem] text-pr-muted leading-[1.72]">Sending promotional or marketing communications, where separate and explicit consent has been obtained.</li>
                    </ul>
                  </>,
                },
                {
                  id: "s3", num: "3", title: "Categories of Personal Data Collected",
                  content: <>
                    <p className="text-[0.9375rem] text-pr-muted leading-[1.82] mb-4">The company may collect and process the following categories of personal data in connection with its housing finance business:</p>
                    <ul className="ml-5 list-disc space-y-2.5 [&>li::marker]:text-pr-secondary">
                      <li className="text-[0.9375rem] text-pr-muted leading-[1.72]"><strong className="text-pr-text">Identification and Personal Identity Information:</strong> Name, date of birth, gender, photograph, signature, mobile phone number, email address, PAN, Aadhaar (where voluntarily provided and lawfully processed), and any one officially valid document for identity verification (passport, voter ID, driving licence, ID card, or other permitted document). This information is collected primarily for identity verification, KYC compliance, credit analysis and ensuring information security.</li>
                      <li className="text-[0.9375rem] text-pr-muted leading-[1.72]"><strong className="text-pr-text">Contact Information:</strong> Residential address, correspondence address, email address, and telephone number for communication and service-related purposes.</li>
                      <li className="text-[0.9375rem] text-pr-muted leading-[1.72]"><strong className="text-pr-text">Financial, Credit and Employment Information:</strong> Income details, employment information, employer details, bank account details, payment information, transaction records, tax returns, salary slips, credit reports, credit scores, repayment history, and other financial information relevant to credit appraisal. Financial information such as bank account details or payment instrument details may constitute Sensitive Personal Data or Information (SPDI) under the Information Technology Act, 2000 and shall be processed in accordance with applicable law.</li>
                      <li className="text-[0.9375rem] text-pr-muted leading-[1.72]"><strong className="text-pr-text">Loan, Property and Security Information:</strong> Loan application details, sanctioned loan terms, property details (where applicable), valuation reports, security documents, and repayment records.</li>
                      <li className="text-[0.9375rem] text-pr-muted leading-[1.72]"><strong className="text-pr-text">Technical, Device and Usage Information:</strong> IP address, device model, operating system version, Android ID, browser type, log data, cookies, and other device identifiers — used for account security, fraud prevention, and service optimization.</li>
                    </ul>
                  </>,
                },
                {
                  id: "s4", num: "4", title: "Purpose of Data Collection",
                  content: <p className="text-[0.9375rem] text-pr-muted leading-[1.82]">The Company processes Personal Data solely for specified, lawful, and legitimate purposes in connection with its housing finance business, including: (i) receipt, appraisal, evaluation, and underwriting of loan applications; (ii) conducting know-your-customer (KYC) verification, customer due diligence, and compliance with anti-money laundering and counter-terrorism financing requirements; (iii) obtaining, furnishing, and reporting credit information to and from Credit Information Companies and other authorised entities; (iv) loan disbursement, account administration, repayment processing, monitoring of security, enforcement of contractual rights, and recovery proceedings; (v) compliance with applicable laws, regulatory directions, and supervisory requirements issued by the Reserve Bank of India and other competent authorities; (vi) prevention, detection, investigation, and mitigation of fraud, financial crime, and credit risk; (vii) communicating with applicants and customers regarding applications, loan accounts, transactions, service updates, and regulatory disclosures; (viii) handling queries, complaints, and grievance redressal; and (ix) sending promotional or marketing communications relating to the Company&apos;s products or services, strictly where separate and explicit consent has been obtained. The Company shall not process Personal Data for purposes other than those specified herein except in accordance with applicable law or upon obtaining additional consent where required.</p>,
                },
                {
                  id: "s5", num: "5", title: "Legal Basis for Processing",
                  content: <p className="text-[0.9375rem] text-pr-muted leading-[1.82]">The Company processes Personal Data on lawful grounds in accordance with the Digital Personal Data Protection Act, 2023 and applicable laws. Processing is undertaken: (i) pursuant to the free, specific, informed and unambiguous consent of the Data Principal, wherever such consent is required; (ii) where necessary for the performance of a contract or to take steps at the request of the Data Principal prior to entering into a loan or related agreement, including appraisal, disbursement, servicing and enforcement of loan facilities; (iii) where necessary for compliance with legal and regulatory obligations, including but not limited to directions and guidelines issued by the Reserve Bank of India, obligations under the Prevention of Money Laundering Act, 2002, the Credit Information Companies (Regulation) Act, 2005, and other applicable statutory requirements; and (iv) for legitimate uses recognised under the Digital Personal Data Protection Act, 2023, including prevention and detection of fraud, exercise or defence of legal claims, enforcement of contractual rights, and compliance with lawful orders or requests of courts, regulators or governmental authorities. The Company processes Personal Data strictly to the extent necessary and proportionate to such lawful purposes.</p>,
                },
                {
                  id: "s6", num: "6", title: "Digital Lending Specific Disclosure",
                  content: (
                    <ul className="ml-5 list-disc space-y-2.5 [&>li::marker]:text-pr-secondary">
                      <li className="text-[0.9375rem] text-pr-muted leading-[1.72]">In respect of loan products sourced, processed, or serviced through digital platforms, mobile applications, or Digital Lending Applications (DLAs), the Company complies with the Reserve Bank of India (Digital Lending) Directions, 2025, as amended from time to time.</li>
                      <li className="text-[0.9375rem] text-pr-muted leading-[1.72]">The Company collects Personal Data strictly on a need-based basis and only to the extent necessary for processing loan applications, conducting credit assessment, complying with KYC and regulatory requirements, disbursing and servicing loans, and managing credit risk. The Company does not access, collect, or store any data from a borrower&apos;s mobile device that is not required for such specified purposes.</li>
                      <li className="text-[0.9375rem] text-pr-muted leading-[1.72]">The Company shall not access mobile phone resources such as contact lists, call logs, media files, or other personal storage data, except where strictly necessary for a lawful purpose and with the prior explicit consent of the borrower.</li>
                      <li className="text-[0.9375rem] text-pr-muted leading-[1.72]">The Company does not store biometric data of borrowers unless such storage is expressly permitted or required under applicable law. Where Aadhaar-based authentication or Video KYC is undertaken, the processing of such data shall be carried out strictly in accordance with applicable legal and regulatory requirements.</li>
                      <li className="text-[0.9375rem] text-pr-muted leading-[1.72]">All Personal Data collected in connection with digital lending activities shall be stored and processed on servers located in India, in compliance with applicable regulatory requirements.</li>
                      <li className="text-[0.9375rem] text-pr-muted leading-[1.72]">If any data processing activity is carried out outside India, all such data shall be repatriated to Indian servers and permanently deleted from any foreign servers within 24 hours of such processing.</li>
                    </ul>
                  ),
                },
                {
                  id: "s7", num: "7", title: "Sharing and Disclosure of Personal Data",
                  content: <>
                    <p className="text-[0.9375rem] text-pr-muted leading-[1.82] mb-4">The Company may share or disclose Personal Data only in accordance with applicable law and strictly to the extent necessary for legitimate business, regulatory, or contractual purposes. Such sharing is subject to confidentiality obligations, contractual safeguards, and compliance with applicable data protection and security standards. Personal Data shall not be sold or disclosed for unrelated commercial purposes without the explicit consent of the Data Principal.</p>
                    <p className="text-[0.9375rem] text-pr-muted leading-[1.82] mb-4">The categories of recipients with whom Personal Data may be shared include:</p>
                    <ul className="ml-5 list-disc space-y-2.5 [&>li::marker]:text-pr-secondary">
                      <li className="text-[0.9375rem] text-pr-muted leading-[1.72]"><strong className="text-pr-text">Data Sharing with Lending Partner:</strong> To provide loan services through the Pocket Rupee platform, personal information collected from users will be shared with our regulated lending partner, Allen&apos;s Housing &amp; Finance Limited, an NBFC registered with the RBI. Such information is used for credit assessment, loan processing, approval, disbursement, servicing, and compliance with applicable legal and regulatory requirements.</li>
                      <li className="text-[0.9375rem] text-pr-muted leading-[1.72]"><strong className="text-pr-text">Regulatory and Statutory Authorities:</strong> Personal Data may be disclosed to the Reserve Bank of India, FIU-IND, courts, tribunals, law enforcement agencies, and other statutory or regulatory authorities as required under applicable laws or directions.</li>
                      <li className="text-[0.9375rem] text-pr-muted leading-[1.72]"><strong className="text-pr-text">Credit Information Companies:</strong> Personal Data may be furnished to and obtained from credit bureaus and other authorised financial institutions for credit appraisal, reporting, and monitoring, in accordance with the Credit Information Companies (Regulation) Act, 2005.</li>
                      <li className="text-[0.9375rem] text-pr-muted leading-[1.72]"><strong className="text-pr-text">Co-lenders and Assignment Partners:</strong> Personal Data may be shared with co-lending partners, securitisation entities, or assignees for loan disbursement, servicing, risk management, or portfolio transfer, subject to applicable confidentiality and contractual safeguards.</li>
                      <li className="text-[0.9375rem] text-pr-muted leading-[1.72]"><strong className="text-pr-text">Outsourcing Partners:</strong> Personal Data may be shared with service providers engaged for outsourced functions, including loan processing, customer support, collections, and technology services, in compliance with RBI Guidelines on Outsourcing of Financial Services.</li>
                      <li className="text-[0.9375rem] text-pr-muted leading-[1.72]"><strong className="text-pr-text">Technology Service Providers:</strong> Personal Data may be shared with technology vendors, cloud service providers, and platform providers solely for facilitating digital onboarding, loan processing, storage, or secure transmission, under agreements that ensure adherence to applicable data protection laws and security standards.</li>
                      <li className="text-[0.9375rem] text-pr-muted leading-[1.72]"><strong className="text-pr-text">Overdue Repayment Reminder and Collection Co-operation:</strong> In the event of any overdue and unpaid amounts, relevant information may be shared with authorized collection partners strictly on a need-to-know basis, including the user&apos;s name, mobile phone number and number of overdue days. All collection activities shall be conducted in strict compliance with applicable laws and regulations.</li>
                      <li className="text-[0.9375rem] text-pr-muted leading-[1.72]"><strong className="text-pr-text">Auditors, Legal Advisors, and Consultants:</strong> Personal Data may be disclosed to statutory auditors, internal auditors, legal counsel, or other professional advisors for audit, compliance, risk management, and legal purposes, under binding confidentiality obligations.</li>
                    </ul>
                    <p className="text-[0.9375rem] text-pr-muted leading-[1.82] mt-4">The Company ensures that all recipients of Personal Data process such data only for the purposes for which it is shared and implement security and confidentiality measures consistent with applicable law, including the Digital Personal Data Protection Act, 2023, and the Information Technology (Reasonable Security Practices and Procedures and Sensitive Personal Data or Information) Rules, 2011.</p>
                  </>,
                },
                {
                  id: "s8", num: "8", title: "Data Retention",
                  content: <>
                    <p className="text-[0.9375rem] text-pr-muted leading-[1.82] mb-4">The Company retains Personal Data only for as long as necessary to fulfil the purposes for which it was collected, to comply with contractual obligations, applicable laws, regulatory requirements, and RBI record retention norms, including KYC and anti-money laundering obligations. Personal Data may also be retained for the duration of limitation periods or as required for regulatory inspections, audits, or legal proceedings.</p>
                    <p className="text-[0.9375rem] text-pr-muted leading-[1.82] mb-4">Once the purpose for which Personal Data was collected is fulfilled, or upon expiry of the applicable retention period, whichever is later, the Company shall ensure that such data is securely deleted, anonymised, or destroyed in a manner that prevents unauthorized access, use, or disclosure, in accordance with the Digital Personal Data Protection Act, 2023, the Digital Personal Data Protection Rules, 2025, and the Information Technology (Reasonable Security Practices and Procedures and Sensitive Personal Data or Information) Rules, 2011.</p>
                    <p className="text-[0.9375rem] text-pr-muted leading-[1.82]">The Company does not knowingly collect or process Personal Data of individuals below the age of eighteen (18) years without verifiable consent from a parent or legal guardian. The Company shall not engage in behavioural tracking, profiling, or targeted marketing of children under the age of eighteen.</p>
                  </>,
                },
                {
                  id: "s9", num: "9", title: "Data Security Practices",
                  content: <p className="text-[0.9375rem] text-pr-muted leading-[1.82]">The Company implements and maintains reasonable security practices and procedures to protect Personal Data against unauthorized access, disclosure, alteration, or destruction, in accordance with the Information Technology (Reasonable Security Practices and Procedures and Sensitive Personal Data or Information) Rules, 2011, and applicable law. Security measures include, without limitation, encryption of data in transit and at rest, role-based access controls, regular security audits, secure authentication mechanisms, monitoring of systems, and vendor due diligence. Where adopted, the Company follows ISO 27001 or an equivalent information security management framework. The Company also maintains an incident response plan to promptly address, contain, and remediate any security incidents or data breaches in accordance with applicable regulatory requirements, including Section 43A of the Information Technology Act, 2000.</p>,
                },
                {
                  id: "s10", num: "10", title: "Rights of Data Principal",
                  content: <>
                    <p className="text-[0.9375rem] text-pr-muted leading-[1.82] mb-4">In accordance with the Digital Personal Data Protection Act, 2023, and applicable Rules, Data Principals have the following rights with respect to their Personal Data:</p>
                    <ul className="ml-5 list-disc space-y-2.5 [&>li::marker]:text-pr-secondary">
                      <li className="text-[0.9375rem] text-pr-muted leading-[1.72]"><strong className="text-pr-text">Right of Access:</strong> The right to obtain confirmation of whether Personal Data concerning them is being processed, and to access such Personal Data.</li>
                      <li className="text-[0.9375rem] text-pr-muted leading-[1.72]"><strong className="text-pr-text">Right to Correction and Erasure:</strong> The right to request correction of inaccurate or incomplete Personal Data or erasure of Personal Data processed in contravention of law.</li>
                      <li className="text-[0.9375rem] text-pr-muted leading-[1.72]"><strong className="text-pr-text">Right to Data Portability:</strong> The right to obtain a copy of Personal Data provided to the Company in a structured, commonly used, and machine-readable format, to the extent technically feasible and as may be prescribed under the Digital Personal Data Protection Rules, 2025.</li>
                      <li className="text-[0.9375rem] text-pr-muted leading-[1.72]"><strong className="text-pr-text">Right to Withdraw Consent:</strong> The right to withdraw previously provided consent, without affecting the lawfulness of processing based on consent prior to withdrawal.</li>
                      <li className="text-[0.9375rem] text-pr-muted leading-[1.72]"><strong className="text-pr-text">Right to Grievance Redressal:</strong> The right to lodge complaints or seek redressal of grievances relating to the processing of Personal Data.</li>
                      <li className="text-[0.9375rem] text-pr-muted leading-[1.72]"><strong className="text-pr-text">Right of Nomination (if applicable):</strong> The right to nominate a person to exercise the above rights in the event of death or incapacitation, in accordance with applicable Rules.</li>
                    </ul>
                    <p className="text-[0.9375rem] text-pr-muted leading-[1.82] mt-4">The Company shall facilitate the exercise of these rights through established processes and within the timelines prescribed under applicable law.</p>
                  </>,
                },
                {
                  id: "s11", num: "11", title: "Withdrawal of Consent",
                  content: <p className="text-[0.9375rem] text-pr-muted leading-[1.82]">A Data Principal may withdraw consent at any time by submitting a request through the mechanisms provided by the Company. Withdrawal of consent will be effective prospectively and shall not affect the processing of Personal Data conducted prior to such withdrawal, nor shall it impact the ability of the Company to continue processing Personal Data where required to comply with contractual or legal obligations. Withdrawal of consent may impact the availability of certain products or services, and the Company will inform the Data Principal of such impact at the time of withdrawal.</p>,
                },
                {
                  id: "s12", num: "12", title: "Grievance Redressal Mechanism",
                  content: <>
                    <p className="text-[0.9375rem] text-pr-muted leading-[1.82] mb-4">The Company has established a grievance redressal mechanism to address complaints or concerns regarding the processing of Personal Data. The Grievance Officer is designated to handle such complaints and can be contacted at:</p>
                    <ul className="ml-5 list-disc space-y-2.5 [&>li::marker]:text-pr-secondary">
                      <li className="text-[0.9375rem] text-pr-muted leading-[1.72]"><strong className="text-pr-text">Email:</strong> <a href={`mailto:${EMAIL_OPERATION}`} className="text-pr-secondary font-semibold no-underline hover:underline">{EMAIL_OPERATION}</a></li>
                      <li className="text-[0.9375rem] text-pr-muted leading-[1.72]"><strong className="text-pr-text">Postal Address:</strong> {COMPANY_ADDRESS}</li>
                    </ul>
                  </>,
                },
                {
                  id: "s13", num: "13", title: "Cookies and Tracking",
                  content: <p className="text-[0.9375rem] text-pr-muted leading-[1.82]">The Company&apos;s digital platforms may use cookies, web beacons, and similar tracking technologies to enhance user experience, monitor site usage, and support analytics. The types of cookies used may include session cookies, persistent cookies, and third-party analytics cookies. Users may choose to disable cookies through their browser settings or device preferences; however, certain features of the website or mobile application may be limited as a result. The Company&apos;s use of cookies and tracking technologies is in accordance with applicable law and best practices for digital data privacy.</p>,
                },
                {
                  id: "s14", num: "14", title: "Amendments to Privacy Policy",
                  content: <p className="text-[0.9375rem] text-pr-muted leading-[1.82]">The Company reserves the right to update, modify, or amend this Privacy Policy from time to time to reflect changes in legal, regulatory, or operational requirements. The effective date of any such amendment will be communicated through the Company&apos;s website or other appropriate means. Each version of the Privacy Policy will be subject to version control, with prior versions retained for regulatory and audit purposes. Continued use of the Company&apos;s services after such changes shall constitute acceptance of the updated Privacy Policy.</p>,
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
