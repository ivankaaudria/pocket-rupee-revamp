import Link from "next/link";
import { PageHero } from "@/components/shared";

export const metadata = { title: "Terms & Conditions | PocketRupee – Fast Loan" };

const sections = [
  { id: "intro", title: "Introduction" },
  { id: "s1", title: "1. Restrictions on Use" },
  { id: "s2", title: "2. Compliance with Terms" },
  { id: "s3", title: "3. Changed Terms" },
  { id: "s4", title: "4. Use of Information" },
  { id: "s5", title: "5. Loan Disclaimers" },
  { id: "s6", title: "6. Fair Practices Code" },
  { id: "s7", title: "7. Data Privacy & Consent" },
  { id: "s8", title: "8. Credit Bureau" },
  { id: "s9", title: "9. Limitation of Liability" },
  { id: "s10", title: "10. Indemnity" },
  { id: "s11", title: "11. Grievance Redressal" },
  { id: "s12", title: "12. Governing Law" },
  { id: "s13", title: "13. Cybersecurity" },
  { id: "s14", title: "14. Amendment" },
  { id: "s15", title: "15. Breach & Remedies" },
];

function SecNum({ n }: { n: string | number }) {
  return (
    <span className="inline-flex items-center justify-center w-7 h-7 rounded-full shrink-0 text-white text-[0.75rem] font-extrabold bg-gradient-to-br from-pr-accent to-pr-accent-h">
      {n}
    </span>
  );
}

const CalendarIcon = () => (
  <svg
    viewBox="0 0 24 24"
    className="w-3.5 h-3.5 shrink-0"
    fill="none"
    stroke="var(--color-pr-accent-h)"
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

export default function TncPage() {
  return (
    <>
      <PageHero
        badge="Legal Agreement"
        title="Terms & Conditions"
        subtitle="By using the PocketRupee app or website, you agree to these terms. Please read them carefully before using our services."
        currentPage="Terms & Conditions"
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
                className="flex items-center justify-between flex-wrap gap-4 rounded-[var(--r-md)] px-7 py-6 mb-14 bg-[linear-gradient(135deg,rgba(245,158,11,0.07),rgba(12,31,63,0.05))] border border-[rgba(245,158,11,0.2)]"
              >
                <div>
                  <h4 className="text-[1rem] font-bold text-pr-text mb-1 [font-family:var(--font-plus-jakarta)]">
                    Full Terms &amp; Conditions Document
                  </h4>
                  <p className="text-[0.875rem] text-pr-muted">Download the complete terms as a PDF for offline reference.</p>
                </div>
                <a
                  href="/assets/pdf/terms-and-conditions.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-[0.875rem] font-bold text-white px-[22px] py-[11px] rounded-lg no-underline whitespace-nowrap transition-transform duration-150 hover:-translate-y-px [font-family:var(--font-plus-jakarta)] bg-[linear-gradient(135deg,var(--c-accent),var(--c-accent-h))] shadow-[0_4px_16px_rgba(245,158,11,0.25)]"
                >
                  <DownloadIcon />
                  Download PDF
                </a>
              </div>

              {/* Intro */}
              <div id="intro" className="mb-14 scroll-mt-[calc(var(--nav-h)+24px)]">
                {[
                  "This document is an electronic record in terms of The Information Technology Act, 2000 and the rules thereunder as applicable and the amended provisions pertaining to electronic records in various statutes as amended by The Information Technology Act, 2000. The electronic record is generated by a computer system and does not require any physical or digital signatures.",
                  'These Terms and Conditions ("Terms") apply to the use of the website operated by PHRENOLOGICAL INFO AUDIT AND APP SOLUTION PRIVATE LIMITED ("Company"), as well as to all information, recommendations, and/or services provided to you through the website, the mobile application, or through Customer Support ("CS") services.',
                  'The term "You" refers to any user accessing or using our services through the website, the mobile application, or the CS services ("User").',
                  "These Terms along with the Company's Privacy Policy, as amended and updated from time to time, constitute the entire agreement between the User(s) and Company with respect to access to and use of the website/application/CS and the services.",
                ].map((p, i) => (
                  <p key={i} className="text-[0.9375rem] text-pr-muted leading-[1.82] mb-4">{p}</p>
                ))}
              </div>

              {/* Section 1 */}
              <div id="s1" className="mb-14 scroll-mt-[calc(var(--nav-h)+24px)]">
                <h2 className="flex items-center gap-3 font-extrabold text-[1.25rem] text-pr-text mb-4 pb-3 border-b-2 border-pr-bg-alt">
                  <SecNum n="1" /> Restrictions on Use
                </h2>
                <p className="text-[0.9375rem] text-pr-muted leading-[1.82] mb-4">
                  The Website is owned, operated, and maintained by PHRENOLOGICAL INFO AUDIT AND APP SOLUTION PRIVATE LIMITED ("Company"). Subject to these Terms, the Subscriber is granted a limited, non-exclusive, non-transferable, revocable license to access and use the Website and its Content strictly for personal, informational, and non-commercial purposes. Except as expressly authorized in writing by the Company, the Subscriber shall not:
                </p>
                <ul className="ml-5 flex flex-col gap-2.5 [&>li::marker]:text-[var(--color-pr-accent-h)]">
                  {[
                    "Modify, adapt, translate, reverse engineer, decompile, or create derivative works from any Content.",
                    "Copy, reproduce, republish, upload, post, publicly display, encode, or distribute any Content.",
                    "Remove, alter, obscure, or cover any trademark, copyright, or other proprietary rights notice.",
                    "Use any automated tool, bot, scraper, or data mining technology to access the Website.",
                    "Use the Website or any Content for any unlawful, harmful, fraudulent, or unauthorized purpose.",
                  ].map((item) => (
                    <li key={item} className="text-[0.9375rem] text-pr-muted leading-[1.72]">{item}</li>
                  ))}
                </ul>
              </div>

              {/* Section 2 */}
              <div id="s2" className="mb-14 scroll-mt-[calc(var(--nav-h)+24px)]">
                <h2 className="flex items-center gap-3 font-extrabold text-[1.25rem] text-pr-text mb-4 pb-3 border-b-2 border-pr-bg-alt">
                  <SecNum n="2" /> Compliance with Terms
                </h2>
                <p className="text-[0.9375rem] text-pr-muted leading-[1.82] mb-4">
                  By accessing or using the Website, you expressly acknowledge and agree to be bound by these Terms and Conditions, as amended from time to time. The right granted to you to access and use the Website is personal, limited, non-exclusive, non-transferable, and revocable.
                </p>
                <p className="text-[0.9375rem] text-pr-muted leading-[1.82] mb-4">Where access to certain features requires registration or login credentials, you shall:</p>
                <ul className="ml-5 flex flex-col gap-2.5 [&>li::marker]:text-[var(--color-pr-accent-h)]">
                  {[
                    "Be solely responsible for all activities conducted through or under your account.",
                    "Maintain the confidentiality and security of your account credentials.",
                    "Promptly notify the Company of any unauthorized access or security breach.",
                  ].map((item) => (
                    <li key={item} className="text-[0.9375rem] text-pr-muted leading-[1.72]">{item}</li>
                  ))}
                </ul>
              </div>

              {/* Section 3 */}
              <div id="s3" className="mb-14 scroll-mt-[calc(var(--nav-h)+24px)]">
                <h2 className="flex items-center gap-3 font-extrabold text-[1.25rem] text-pr-text mb-4 pb-3 border-b-2 border-pr-bg-alt">
                  <SecNum n="3" /> Changed Terms
                </h2>
                <p className="text-[0.9375rem] text-pr-muted leading-[1.82] mb-4">
                  The Company reserves the absolute right, at its sole discretion, to amend, modify, supplement, or replace these Terms and Conditions at any time. Any such amendment shall become effective upon notification via publication on the Website, electronic communication, or any other mode recognized under applicable law.
                </p>
                <p className="text-[0.9375rem] text-pr-muted leading-[1.82]">
                  Continued access to or use of the Website after the effective date of revised Terms shall constitute deemed acceptance of such revised Terms.
                </p>
              </div>

              {/* Section 4 */}
              <div id="s4" className="mb-14 scroll-mt-[calc(var(--nav-h)+24px)]">
                <h2 className="flex items-center gap-3 font-extrabold text-[1.25rem] text-pr-text mb-4 pb-3 border-b-2 border-pr-bg-alt">
                  <SecNum n="4" /> Use of Information and Materials
                </h2>
                <p className="text-[0.9375rem] text-pr-muted leading-[1.82] mb-4">
                  The information and materials on this Website are provided solely for general informational purposes and do not constitute an offer, invitation, solicitation, or commitment to lend or provide any financial accommodation. Nothing contained on this Website shall be construed as financial, legal, tax, or professional advice.
                </p>
                <p className="text-[0.9375rem] text-pr-muted leading-[1.82]">
                  Any eligibility indication, EMI computation, or loan illustration is indicative and for illustrative purposes only. The actual sanction of any loan facility shall be subject to the Company&apos;s internal credit policies and applicable regulatory requirements.
                </p>
              </div>

              {/* Section 5 */}
              <div id="s5" className="mb-14 scroll-mt-[calc(var(--nav-h)+24px)]">
                <h2 className="flex items-center gap-3 font-extrabold text-[1.25rem] text-pr-text mb-4 pb-3 border-b-2 border-pr-bg-alt">
                  <SecNum n="5" /> Loan Specific Disclaimers
                </h2>
                <p className="text-[0.9375rem] text-pr-muted leading-[1.82] mb-4">
                  The submission of any loan application through the Website shall not constitute approval or offer of finance. All loan facilities are subject to the Company&apos;s sole discretion and shall be sanctioned only upon:
                </p>
                <ul className="ml-5 flex flex-col gap-2.5 [&>li::marker]:text-[var(--color-pr-accent-h)]">
                  {[
                    "Verification of identity and address in accordance with applicable KYC norms.",
                    "Satisfactory credit assessment and underwriting by Allen's Housing & Finance Limited.",
                    "Submission of complete documentation as required.",
                    "Compliance with all applicable regulatory requirements.",
                  ].map((item) => (
                    <li key={item} className="text-[0.9375rem] text-pr-muted leading-[1.72]">{item}</li>
                  ))}
                </ul>
              </div>

              {/* Section 6 */}
              <div id="s6" className="mb-14 scroll-mt-[calc(var(--nav-h)+24px)]">
                <h2 className="flex items-center gap-3 font-extrabold text-[1.25rem] text-pr-text mb-4 pb-3 border-b-2 border-pr-bg-alt">
                  <SecNum n="6" /> Fair Practices Code and Regulatory Compliance
                </h2>
                <p className="text-[0.9375rem] text-pr-muted leading-[1.82] mb-4">
                  The Company has adopted and implemented a Fair Practices Code ("FPC") in accordance with applicable RBI directions. The Company ensures transparency in its dealings with customers, including clear disclosure of interest rate policy, penal charges, foreclosure norms, and all applicable fees and charges.
                </p>
                <p className="text-[0.9375rem] text-pr-muted leading-[1.82]">
                  The Company shall not discriminate on grounds prohibited under applicable law and shall process loan applications in a fair, objective, and non-discriminatory manner.
                </p>
              </div>

              {/* Section 7 */}
              <div id="s7" className="mb-14 scroll-mt-[calc(var(--nav-h)+24px)]">
                <h2 className="flex items-center gap-3 font-extrabold text-[1.25rem] text-pr-text mb-4 pb-3 border-b-2 border-pr-bg-alt">
                  <SecNum n="7" /> Data Privacy and Consent
                </h2>
                <p className="text-[0.9375rem] text-pr-muted leading-[1.82] mb-4">
                  By accessing the Website and applying for any loan or financial facility, the user expressly consents to the collection, storage, use, processing, and retention of their personal information in accordance with applicable laws and the Company&apos;s{" "}
                  <Link href="/privacy-policy" className="text-pr-secondary font-semibold no-underline hover:underline">
                    Privacy Policy
                  </Link>
                  , as amended from time to time.
                </p>
                <p className="text-[0.9375rem] text-pr-muted leading-[1.82]">
                  All personal data collected and processed shall be handled in accordance with the Digital Personal Data Protection Act, 2023, and applicable regulations.
                </p>
              </div>

              {/* Section 8 */}
              <div id="s8" className="mb-14 scroll-mt-[calc(var(--nav-h)+24px)]">
                <h2 className="flex items-center gap-3 font-extrabold text-[1.25rem] text-pr-text mb-4 pb-3 border-b-2 border-pr-bg-alt">
                  <SecNum n="8" /> Credit Bureau Authorization and Reporting
                </h2>
                <p className="text-[0.9375rem] text-pr-muted leading-[1.82] mb-4">
                  The user authorizes the Company to obtain, access, and verify their credit information from Credit Information Companies (CICs) including TransUnion CIBIL, Experian, Equifax, and CRIF High Mark, for purposes of processing loan applications.
                </p>
                <p className="text-[0.9375rem] text-pr-muted leading-[1.82]">
                  The user acknowledges that any delay, default, or non-payment of dues may be reflected in their credit report and may adversely impact their creditworthiness.
                </p>
              </div>

              {/* Section 9 */}
              <div id="s9" className="mb-14 scroll-mt-[calc(var(--nav-h)+24px)]">
                <h2 className="flex items-center gap-3 font-extrabold text-[1.25rem] text-pr-text mb-4 pb-3 border-b-2 border-pr-bg-alt">
                  <SecNum n="9" /> Limitation of Liability
                </h2>
                <p className="text-[0.9375rem] text-pr-muted leading-[1.82]">
                  To the fullest extent permitted under applicable law, the Company shall not be liable for any loss, damage, cost, or expense (whether direct, indirect, incidental, consequential, special, punitive, or exemplary) arising out of or in connection with the access to, use of, or inability to use the Website or any Services.
                </p>
              </div>

              {/* Section 10 */}
              <div id="s10" className="mb-14 scroll-mt-[calc(var(--nav-h)+24px)]">
                <h2 className="flex items-center gap-3 font-extrabold text-[1.25rem] text-pr-text mb-4 pb-3 border-b-2 border-pr-bg-alt">
                  <SecNum n="10" /> Indemnity
                </h2>
                <p className="text-[0.9375rem] text-pr-muted leading-[1.82]">
                  The user agrees to indemnify, defend, and hold harmless the Company, its directors, officers, employees, agents, successors, and assigns from and against any and all claims, damages, losses, costs, and expenses (including legal fees) arising from or related to the user&apos;s use of the Website, violation of these Terms, or infringement of any third-party rights.
                </p>
              </div>

              {/* Section 11 */}
              <div id="s11" className="mb-14 scroll-mt-[calc(var(--nav-h)+24px)]">
                <h2 className="flex items-center gap-3 font-extrabold text-[1.25rem] text-pr-text mb-4 pb-3 border-b-2 border-pr-bg-alt">
                  <SecNum n="11" /> Grievance Redressal
                </h2>
                <p className="text-[0.9375rem] text-pr-muted leading-[1.82] mb-4">
                  In accordance with the guidelines issued by the Reserve Bank of India, the Company has established a structured grievance redressal mechanism to address complaints and concerns raised by customers.
                </p>
                <p className="text-[0.9375rem] text-pr-muted leading-[1.82] mb-4">
                  <strong className="text-pr-text">Grievance Redressal Officer (GRO):</strong> The Company has designated a Grievance Redressal Officer to handle and resolve customer complaints. All complaints may be submitted via email, written communication, or through the customer care channels provided on the Website.
                </p>
                <p className="text-[0.9375rem] text-pr-muted leading-[1.82] mb-4">
                  <strong className="text-pr-text">Escalation Matrix:</strong> If a complaint is not resolved to the satisfaction of the customer within the specified time, the customer may escalate the matter to senior authority designated by the Company for dispute resolution.
                </p>
                <ul className="ml-5 flex flex-col gap-2.5 [&>li::marker]:text-[var(--color-pr-accent-h)]">
                  <li className="text-[0.9375rem] text-pr-muted leading-[1.72]"><strong className="text-pr-text">Name:</strong> Shailendra Pandey</li>
                  <li className="text-[0.9375rem] text-pr-muted leading-[1.72]"><strong className="text-pr-text">Phone:</strong> 7208002957</li>
                  <li className="text-[0.9375rem] text-pr-muted leading-[1.72]">
                    <strong className="text-pr-text">Email:</strong>{" "}
                    <a href="mailto:operation@pocketrupee.in" className="text-pr-secondary font-semibold no-underline hover:underline">
                      operation@pocketrupee.in
                    </a>
                  </li>
                </ul>
              </div>

              {/* Section 12 */}
              <div id="s12" className="mb-14 scroll-mt-[calc(var(--nav-h)+24px)]">
                <h2 className="flex items-center gap-3 font-extrabold text-[1.25rem] text-pr-text mb-4 pb-3 border-b-2 border-pr-bg-alt">
                  <SecNum n="12" /> Governing Law and Jurisdiction
                </h2>
                <p className="text-[0.9375rem] text-pr-muted leading-[1.82] mb-4">
                  These Terms and Conditions, the use of the Website, and any transactions, applications, or agreements entered into through the Website shall be governed by and construed in accordance with the laws of India.
                </p>
                <p className="text-[0.9375rem] text-pr-muted leading-[1.82] mb-4">
                  The courts and tribunals in Kolkata shall have exclusive jurisdiction to adjudicate any disputes, claims, or proceedings arising out of or in connection with these Terms, the Website, or any loan, financial facility, or related service provided by the Company.
                </p>
                <p className="text-[0.9375rem] text-pr-muted leading-[1.82]">
                  Notwithstanding the foregoing, the Company reserves the right, at its sole discretion, to refer any dispute, controversy, or claim arising under or in connection with these Terms to arbitration in accordance with the provisions of the Arbitration and Conciliation Act, 1996, as amended from time to time.
                </p>
              </div>

              {/* Section 13 */}
              <div id="s13" className="mb-14 scroll-mt-[calc(var(--nav-h)+24px)]">
                <h2 className="flex items-center gap-3 font-extrabold text-[1.25rem] text-pr-text mb-4 pb-3 border-b-2 border-pr-bg-alt">
                  <SecNum n="13" /> Cybersecurity Disclaimer
                </h2>
                <p className="text-[0.9375rem] text-pr-muted leading-[1.82] mb-4">
                  The Company has implemented industry-standard security measures to protect the integrity, confidentiality, and availability of its Website, digital platforms, and services. However, the Company does not guarantee that its systems, applications, or communications are immune to unauthorized access, hacking, malware, viruses, phishing attacks, or other cybersecurity threats.
                </p>
                <p className="text-[0.9375rem] text-pr-muted leading-[1.82] mb-4">By accessing or using the Website, the user acknowledges and agrees that:</p>
                <ul className="ml-5 flex flex-col gap-2.5 [&>li::marker]:text-[var(--color-pr-accent-h)]">
                  {[
                    "The user is responsible for maintaining the confidentiality of their login credentials, passwords, OTPs, and any other authentication information.",
                    "The Company shall not be liable for any loss, damage, or liability arising from unauthorized access, cyberattacks, data breaches, system failures, or any other security incident beyond its reasonable control.",
                    "Users must ensure that their devices, networks, and systems are adequately secured and free from malware, viruses, or other vulnerabilities when accessing the Website.",
                    "The Company reserves the right to suspend, restrict, or block access to the Website or Services if it reasonably suspects any security threat, fraudulent activity, or breach of these Terms.",
                  ].map((item) => (
                    <li key={item} className="text-[0.9375rem] text-pr-muted leading-[1.72]">{item}</li>
                  ))}
                </ul>
              </div>

              {/* Section 14 */}
              <div id="s14" className="mb-14 scroll-mt-[calc(var(--nav-h)+24px)]">
                <h2 className="flex items-center gap-3 font-extrabold text-[1.25rem] text-pr-text mb-4 pb-3 border-b-2 border-pr-bg-alt">
                  <SecNum n="14" /> Amendment to the Terms
                </h2>
                <p className="text-[0.9375rem] text-pr-muted leading-[1.82] mb-4">
                  The Company reserves the right, at its sole discretion, to amend, modify, update, or supplement these Terms and Conditions, including any provisions relating to the Website, Services, or the processing of personal data.
                </p>
                <ul className="ml-5 flex flex-col gap-2.5 [&>li::marker]:text-[var(--color-pr-accent-h)]">
                  <li className="text-[0.9375rem] text-pr-muted leading-[1.72]">
                    <strong className="text-pr-text">Notification:</strong> The Company may notify users of such amendments by posting on the Website, sending electronic communication, or any other reasonable means.
                  </li>
                  <li className="text-[0.9375rem] text-pr-muted leading-[1.72]">
                    <strong className="text-pr-text">Consent Requirement:</strong> Where an amendment involves changes to the collection, use, or sharing of personal data, the Company shall obtain the user&apos;s explicit consent in accordance with the Digital Personal Data Protection Act, 2023, before such amendments take effect.
                  </li>
                  <li className="text-[0.9375rem] text-pr-muted leading-[1.72]">
                    <strong className="text-pr-text">Deemed Acceptance:</strong> Continued use of the Website or Services after such notification shall constitute acceptance of the amended Terms, except where fresh consent is required for personal data processing.
                  </li>
                </ul>
              </div>

              {/* Section 15 */}
              <div id="s15" className="mb-14 scroll-mt-[calc(var(--nav-h)+24px)]">
                <h2 className="flex items-center gap-3 font-extrabold text-[1.25rem] text-pr-text mb-4 pb-3 border-b-2 border-pr-bg-alt">
                  <SecNum n="15" /> Breach and Remedies
                </h2>
                <p className="text-[0.9375rem] text-pr-muted leading-[1.82] mb-4">
                  In the event of any breach of these Terms by the user, including misuse of the Website or provision of false, fraudulent, or misleading information, the Company shall have the right to:
                </p>
                <ul className="ml-5 flex flex-col gap-2.5 [&>li::marker]:text-[var(--color-pr-accent-h)]">
                  {[
                    "Suspend, restrict, or terminate the user's access to the Website or Services.",
                    "Take any legal or regulatory action, including reporting the matter to relevant authorities.",
                    "Recover any dues or enforce any security or contractual rights without prejudice to other remedies available under law.",
                    "Pursue remedies for any loss, damage, or liability arising from such breach.",
                  ].map((item) => (
                    <li key={item} className="text-[0.9375rem] text-pr-muted leading-[1.72]">{item}</li>
                  ))}
                </ul>
                <p className="text-[0.9375rem] text-pr-muted leading-[1.82] mt-4">
                  The rights and remedies of the Company under this clause are cumulative and without prejudice to any other rights or remedies available under applicable law or these Terms.
                </p>
              </div>

            </div>
          </div>
        </div>
      </section>
    </>
  );
}
