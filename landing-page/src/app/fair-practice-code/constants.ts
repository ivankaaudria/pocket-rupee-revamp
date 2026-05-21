export const FAIR_PRACTICE_TOC = [
  { id: "fpc-a-intro", title: "A. Introduction" },
  { id: "fpc-b-objectives", title: "B. Objectives" },
  { id: "fpc-c-fair-practices", title: "C. Fair Practices Code" },
  { id: "fpc-d-compliance", title: "D. Compliance Requirement" },
  { id: "fpc-d-i-disclosure", title: "I. Disclosure to Customers" },
  { id: "fpc-d-ii-applications", title: "II. Loan Applications" },
  { id: "fpc-d-iii-appraisal", title: "III. Loan Appraisal" },
  { id: "fpc-d-iv-disbursement", title: "IV. Disbursement" },
  { id: "fpc-v-recovery", title: "V. Recovery of Loan" },
  { id: "fpc-vi-general", title: "VI. General" },
  { id: "fpc-vii-grievance", title: "VII. Grievance Redressal" },
  { id: "fpc-viii-kyc", title: "VIII. KYC Guidelines" },
  { id: "fpc-ix-interest", title: "IX. Interest Charged" },
  { id: "fpc-x-dissemination", title: "X. Dissemination & Review" },
] as const;

type ParagraphItem = {
  type: "paragraph";
  text: string;
};

type SubheadingItem = {
  type: "subheading";
  id?: string;
  title: string;
};

type OrderedListItem = {
  type: "orderedList";
  items: string[];
};

type LinkParagraphItem = {
  type: "linkParagraph";
  before: string;
  href: string;
  label: string;
  after?: string;
};

type ContactItem = {
  type: "contact";
  rows: {
    label: string;
    value: string;
    href?: string;
  }[];
};

export type FairPracticeContentItem =
  | ParagraphItem
  | SubheadingItem
  | OrderedListItem
  | LinkParagraphItem
  | ContactItem;

export type FairPracticeSection = {
  id: string;
  marker: string;
  title: string;
  items: FairPracticeContentItem[];
};

export const FAIR_PRACTICE_SECTIONS: FairPracticeSection[] = [
  {
    id: "fpc-a-intro",
    marker: "A",
    title: "Introduction",
    items: [
      {
        type: "paragraph",
        text: "The Fair Practices Code (\"FPC\") is intended to furnish borrowers with a clear and comprehensive understanding of the standards and practices adopted by the Company in the conduct of its lending operations. The objective of the FPC is to promote transparency, fairness, and informed decision-making by ensuring that borrowers are adequately apprised of the financial facilities and services made available by the Company.",
      },
      {
        type: "paragraph",
        text: "The Code sets out the overarching principles governing the Company's dealings with borrowers, including the requirement to provide full and accurate disclosure of the terms and conditions applicable to loans, as well as the procedures to be adhered to in the processing, servicing, and administration of such facilities. Through these measures, the FPC seeks to uphold ethical business practices and foster trust and accountability in the Company's relationship with its borrowers.",
      },
      {
        type: "paragraph",
        text: "Allen's Housing & Finance Limited (\"The Company\") is a company incorporated under the Companies Act, 2013. It is a Non-Banking Financial Company registered with the Reserve Bank of India (\"RBI\") and is presently engaged in the business of providing microfinance services. The Company has framed and adopted this Fair Practice Code (\"Code\" or \"FPC\"), which sets out the principles for fair practice standards when dealing with customers in accordance with the RBI Master Direction - Reserve Bank of India (Non-Banking Financial Company - Scale Based Regulation) Directions, 2023, as amended from time to time.",
      },
      {
        type: "paragraph",
        text: "This FPC applies to all categories of products and services offered by the Company through digital lending platforms, whether currently offered or introduced in the future. This policy is effective from the date of Board approval and is subject to amendments in accordance with regulations, circulars, notifications, and other directions issued by regulatory authorities from time to time.",
      },
    ],
  },
  {
    id: "fpc-b-objectives",
    marker: "B",
    title: "Objectives",
    items: [
      {
        type: "orderedList",
        items: [
          "To promote fair, ethical, and trustworthy practices by establishing minimum standards in all dealings with customers.",
          "To enhance transparency by enabling customers to better understand the products offered, make informed decisions, and form reasonable expectations regarding the services provided.",
          "To ensure strict compliance with applicable legal and regulatory requirements, particularly in matters relating to the recovery of advances.",
          "To foster and maintain customer confidence in the Company.",
          "To encourage and sustain a fair, transparent, and cordial relationship between the Company and its customers.",
          "To strengthen and maintain effective mechanisms for the redressal of customer grievances.",
        ],
      },
    ],
  },
  {
    id: "fpc-c-fair-practices",
    marker: "C",
    title: "Fair Practices Code",
    items: [
      {
        type: "paragraph",
        text: "The Company shall conduct its business in accordance with all applicable statutory and regulatory requirements, while maintaining a strong emphasis on operational efficiency, customer orientation, and sound corporate governance practices. In addition, the Company shall adhere to the Fair Practices Code in the discharge of its functions.",
      },
      {
        type: "paragraph",
        text: "The Company shall act fairly and reasonably in all its dealings with customers by:",
      },
      {
        type: "orderedList",
        items: [
          "Complying with the commitments and standards prescribed under this Code in respect of the products and services offered, and ensuring that its procedures and practices, including those followed by its staff and employees, are consistent with the same.",
          "Ensuring that its products and services comply with all applicable laws and regulations in force in India.",
          "Conducting all dealings with customers in accordance with the ethical principles of integrity and transparency.",
          "Addressing issues and deficiencies promptly and empathetically by rectifying errors in a timely manner, handling customer grievances expeditiously, and informing customers of the escalation mechanism available to them if they remain dissatisfied with the resolution provided.",
          "Publicising this Code by displaying it on the Company's website and making copies available to customers upon request.",
          "Guiding customers on how to take their complaint forward if they are still not satisfied with the resolution.",
        ],
      },
    ],
  },
  {
    id: "fpc-d-compliance",
    marker: "D",
    title: "Compliance Requirement Under Fair Practice Code",
    items: [
      {
        type: "subheading",
        id: "fpc-d-i-disclosure",
        title: "I. Disclosure to Customers",
      },
      {
        type: "paragraph",
        text: "The Company shall assist customers in selecting products and services that best meet their needs and shall provide clear and comprehensive information outlining the key features of the products and services in which they express interest. The Company shall inform customers of the documentation required to establish their true identity and address, as well as any additional documents necessary to comply with applicable legal and regulatory requirements, including those prescribed under the Know Your Customer (KYC) framework. The Company shall also provide transparent information regarding applicable annualised interest rates, fees, charges, and any other costs associated with the products and services offered.",
      },
      {
        type: "subheading",
        id: "fpc-d-ii-applications",
        title: "II. Applications for Loan and Their Processing",
      },
      {
        type: "paragraph",
        text: "Loan application forms shall contain all material information that may affect the interests of the borrower, thereby enabling a meaningful comparison with the terms and conditions offered by other Non-Banking Financial Companies (NBFCs) and facilitating an informed decision. The application form shall clearly specify the documents required to be submitted along with the application. All communications with the borrower shall be in the vernacular language or in a language understood by the borrower.",
      },
      {
        type: "paragraph",
        text: "In the case of digital lending products, the sanction letter shall be accompanied by a standardized Key Fact Statement (KFS), providing details of the Annual Percentage Rate (APR), recovery mechanism, grievance redressal mechanism, and all applicable fees and charges in respect of the proposed loan. The Company shall establish a system for acknowledging receipt of all loan applications.",
      },
      {
        type: "paragraph",
        text: "Prior to sanctioning any loan, the Company shall assess the borrower's repayment capacity. For this purpose, it shall evaluate all documents and information submitted to verify the borrower's creditworthiness, which shall constitute an important parameter in processing the loan application. The proposal shall be evaluated at the Company's sole discretion and in accordance with its internal policies, norms, and procedures. As a matter of general policy and customer service, loan applications shall ordinarily be sanctioned or rejected within a reasonable timeframe.",
      },
      {
        type: "subheading",
        id: "fpc-d-iii-appraisal",
        title: "III. Loan Appraisal and Terms and Conditions",
      },
      {
        type: "paragraph",
        text: "All communications to the borrower shall be in the vernacular language or in a language understood by the borrower. The Company shall convey, in writing via email or other appropriate means, the sanction of the loan to the borrower in English or in a vernacular language understood by the borrower. Such communication, through the Key Fact Statement (KFS), Loan Agreement, sanction letter, or otherwise, shall specify the loan amount sanctioned and the key terms and conditions, including the annualized rate of interest, fees and charges, penal charges, loan tenure, commencement date, repayment schedule, and due dates. The Company shall retain on record the borrower's acceptance of these terms and conditions.",
      },
      {
        type: "paragraph",
        text: "Allen's Housing & Finance Limited shall verify loan applications within a reasonable period. If additional details or documents are required, the borrower shall be informed promptly.",
      },
      {
        type: "paragraph",
        text: "At the time of loan disbursement, Allen's Housing & Finance Limited shall furnish to the borrower a copy of the digitally signed loan agreement, along with a copy of all enclosures, preferably in the vernacular language or in English as understood by the borrower. Upon execution of the loan contract, the Company shall share the digitally signed documents including the KFS, loan application form, sanction letter, terms and conditions, and the privacy policy of the Lending Service Provider (LSP) or Digital Lending Application (DLA), as applicable through the borrower's registered email address and/or SMS.",
      },
      {
        type: "paragraph",
        text: "Penal charges for late repayment shall be prominently disclosed in bold in the loan agreement and sanction letter. No interest, charge, or fee other than those specified in the sanction letter or KFS shall be levied upon or be binding on the borrower.",
      },
      {
        type: "paragraph",
        text: "In case of receipt of request from the borrower for transfer of borrowal account, the consent or objection of Allen's Housing & Finance Limited, if any, should be conveyed within 21 days from the date of receipt of request. Such transfer shall be as per transparent contractual terms in consonance with law.",
      },
      {
        type: "subheading",
        id: "fpc-d-iv-disbursement",
        title: "IV. Disbursement of Loans Including Changes in Terms and Conditions",
      },
      {
        type: "paragraph",
        text: "The Company is committed to openness and transparency in its operations. The Company shall inform borrowers, in the language understood by the borrower, of any modifications in the terms and conditions of the loan, including changes relating to the disbursement schedule, interest rates, penal charges, service charges, prepayment charges, or any other material changes affecting the customer's relationship with the Company.",
      },
      {
        type: "paragraph",
        text: "Any changes in interest rates or charges shall be implemented only on a prospective basis, and prior notice of such changes shall be provided to the borrower. Appropriate provisions to this effect shall be incorporated in the loan agreement.",
      },
      {
        type: "paragraph",
        text: "Unless otherwise permitted or required under applicable laws or regulations, the complete disbursal of the loan amount shall be made directly to the borrower's bank account, without routing through any pass-through or intermediary accounts.",
      },
      {
        type: "paragraph",
        text: "The Company shall devise a system of giving acknowledgement of receipt of all loan applications. The timeframe within which the loan application will be disposed of shall be included in the application.",
      },
      {
        type: "paragraph",
        text: "The Company shall give written notice to the borrower of any changes in terms and conditions including disbursement schedule, interest rates, service charges, and pre-payment charges. The Company acknowledges its responsibility to ensure that changes in interest rates and charges are effected only prospectively. The Company shall release all dues on realisation of the outstanding amount of loan, subject to any legitimate right of lien for any other claim NBFCs may have against borrowers. If such right of set-off is exercised, the borrower shall be given notice with full particulars about the remaining claims and the conditions under which the Company is entitled to retain the relevant securities until the relevant claim is settled or paid.",
      },
    ],
  },
  {
    id: "fpc-v-recovery",
    marker: "V",
    title: "Recovery of Loan",
    items: [
      {
        type: "subheading",
        title: "Repayment and Recovery of Dues",
      },
      {
        type: "paragraph",
        text: "At the time of granting the loan, the Company shall clearly explain to the customer the repayment obligations, including the amount, tenure, and periodicity of repayment as specified in the EMI schedule.",
      },
      {
        type: "paragraph",
        text: "In the event of non-adherence to the repayment schedule, the Company shall follow a defined recovery process in accordance with applicable laws. Such process may include issuing reminders to the borrower through email, telephone calls, SMS, or through authorized collection agents from empanelled collection agencies, whose details shall be communicated to the borrower in advance. Any employee, representative, or third party authorized by the Company to collect dues shall identify himself or herself as an authorized representative of the Company and, upon request, display a valid identity card issued by the Company or by an authorized agency acting under its authority.",
      },
      {
        type: "paragraph",
        text: "The Company shall provide customers with relevant information regarding overdue amounts. Staff engaged in collection and recovery shall be adequately trained to interact with customers in a professional and appropriate manner. All repayments, collections, or recoveries shall be made strictly through the Allen's Housing & Finance Limited application or through a repayment link sent to the borrower's registered contact details, ensuring that funds are credited directly to the Company's designated bank account without any pass-through or intermediary accounts.",
      },
      {
        type: "paragraph",
        text: "During visits to a customer's premises for the purpose of dues collection and/or repossession of security, the following guidelines shall be observed:",
      },
      {
        type: "orderedList",
        items: [
          "The customer shall ordinarily be contacted at a place of his or her choice. In the absence of any specified place, contact shall be made at the place of residence and, if unavailable there, at the place of business or occupation.",
          "The identity of the representative and his or her authority to act on behalf of the Company shall be disclosed at the first instance.",
          "The customer's privacy shall be respected at all times.",
          "All interactions with the customer shall be conducted in a civil and respectful manner.",
          "The Company or its authorized representatives shall not use threatening or abusive language, nor resort to intimidation, coercion, or violence, or threaten harm to the borrower, the borrower's family, assets, or reputation. The Company shall not harass relatives, friends, or co-workers of the borrower.",
          "Representatives of the Company shall contact customers only between 8:00 a.m. and 7:00 p.m., unless special circumstances relating to the customer's business or occupation require otherwise.",
          "The Company shall not publish the names of borrowers.",
          "All reasonable assistance shall be provided to resolve disputes or differences in a mutually acceptable and orderly manner.",
          "Decency and decorum shall be maintained during visits to the customer's premises.",
          "The collection process shall strictly adhere to the Board-approved Collection Policy of the Company.",
        ],
      },
    ],
  },
  {
    id: "fpc-vi-general",
    marker: "VI",
    title: "General",
    items: [
      {
        type: "paragraph",
        text: "Non-Interference: The Company shall not interfere in the affairs of the borrower except as expressly permitted under the terms of the loan agreement, or where any material information, not previously disclosed by the borrower, comes to the notice of the Company. The Company shall remain responsible for any misconduct or inappropriate behaviour by its employees or by personnel of any outsourced agency and shall ensure prompt and effective grievance redressal.",
      },
      {
        type: "paragraph",
        text: "Recovery Process: If any recovery proceedings need to be initiated, these shall be conducted in accordance with the Company's policies and rights provided under the Agreement and also in accordance with legally accepted norms. Allen's Housing & Finance Limited staff or any person authorized to represent the Company, including the Lending Service Provider (LSP), in collection of dues shall identify himself or herself.",
      },
      {
        type: "paragraph",
        text: "In the matter of recovery of loans, the Company, its agents, and its LSP shall ensure that they do not resort to intimidation or harassment of any kind, either verbal or physical, against any person in their debt collection efforts, including acts intended to humiliate publicly or intrude upon the privacy of the borrower's family members, referees, and friends, sending inappropriate messages either on mobile or through social media, making threatening or anonymous calls, persistently calling the borrower before 8:00 a.m. or after 7:00 p.m. for recovery of overdue loans, or making false and misleading representations. The Company shall ensure that staff are adequately trained to deal with customers in an appropriate manner.",
      },
      {
        type: "paragraph",
        text: "The Company may not reveal transaction details of borrowers to any other persons except under the following circumstances:",
      },
      {
        type: "orderedList",
        items: [
          "The information is required to be disclosed by any applicable law, direction, request, or requirement of a government authority.",
          "The information is required by the auditor, professional advisors, agents, or any third-party service providers of the lenders who are under a duty of confidentiality.",
          "The information is required by any person with which the lender may enter into any transfer, assignment, participation, or other agreement.",
          "The information is required by other banks if the borrower has availed any facility from them, or by any credit information bureau.",
        ],
      },
      {
        type: "paragraph",
        text: "In case of loans sourced through digital lending platforms, the Company shall ensure the following:",
      },
      {
        type: "orderedList",
        items: [
          "Names of digital lending platforms engaged as agents shall be disclosed on the website of the Company.",
          "Digital lending platforms engaged as agents shall disclose upfront to the customer that they are interacting with the customer on behalf of the Company.",
          "Immediately after sanction but before execution of the loan agreement, the sanction letter shall be issued to the borrower on the letterhead of the Company.",
          "Effective oversight and monitoring shall be ensured over the digital lending platforms engaged by the Company.",
          "The Company shall take measures to create awareness about its grievance redressal mechanisms.",
        ],
      },
      {
        type: "paragraph",
        text: "The Company shall not charge foreclosure charges and pre-payment penalties on floating rate loans given to individual borrowers.",
      },
      {
        type: "paragraph",
        text: "The Company shall not discriminate on the grounds of gender, caste, religion, visual impairment, or physical disability in extending products, services, and facilities. It shall render all possible assistance to such persons for availing the loan facilities offered by it, subject to compliance with Board-approved policies and prescribed RBI directions and guidelines.",
      },
    ],
  },
  {
    id: "fpc-vii-grievance",
    marker: "VII",
    title: "Grievance Redressal Officer",
    items: [
      {
        type: "linkParagraph",
        before: "A grievance redressal mechanism within the organization has been set up to resolve disputes arising in this regard. This mechanism will ensure that all disputes arising from the decisions of the Company's functionaries are disposed of at least at the next higher level. The details of the grievance redressal policy and grievance redressal officer are available on the Company website at ",
        href: "https://allenhf.in/",
        label: "https://allenhf.in/",
      },
      {
        type: "paragraph",
        text: "The Company shall take steps to create awareness about its grievance redressal mechanism.",
      },
      {
        type: "paragraph",
        text: "As a measure of customer protection and to bring uniformity with regard to pre-payment of loans, the Company shall not charge foreclosure charges or pre-payment penalties on all floating rate term loans sanctioned to individual borrowers.",
      },
      {
        type: "paragraph",
        text: "The Board of Directors of Allen's Housing & Finance Limited should also lay down an appropriate grievance redressal mechanism within the organization to resolve disputes arising in this regard. Such mechanism should ensure that all disputes arising out of the decisions of lending institution functionaries are heard and disposed of at least at the next higher level. The Board of Directors should also provide for periodical review of the compliance of the Fair Practices Code and the functioning of the grievance redressal mechanism at various levels of management.",
      },
      {
        type: "paragraph",
        text: "Non-discrimination: The Company shall not discriminate on the grounds of gender, caste, religion, visual impairment, or physical disability in extending products, services, and facilities. It shall render all possible assistance to such persons for availing the loan facilities offered by it, subject to compliance with its Board-approved policies and prescribed RBI directions and guidelines.",
      },
      {
        type: "contact",
        rows: [
          { label: "Grievance Redressal Officer", value: "PocketRupee Support" },
          {
            label: "Address",
            value: "Centura Square, Unit 113, 1st Floor, Plot No B-44 & B-44A, Road No 27, Wagle Estate, MIDC, Thane (W) 400604",
          },
          { label: "Telephone Number", value: "7208002957", href: "tel:7208002957" },
          { label: "Email ID", value: "support@phrenological.com", href: "mailto:support@phrenological.com" },
        ],
      },
      {
        type: "paragraph",
        text: "If grievances or complaints are not resolved within a period of one month, the customer may appeal to the Officer-in-Charge of the Regional Office of DNBS of RBI at 15, Netaji Subhas Road, Kolkata - 700001, West Bengal.",
      },
    ],
  },
  {
    id: "fpc-viii-kyc",
    marker: "VIII",
    title: "Know Your Customer Guidelines",
    items: [
      {
        type: "paragraph",
        text: "Allen Housing Finance Ltd shall explain the KYC requirements to its customers and inform them regarding the documents required for establishing the identity of the customer before sanctioning the loan, account opening, or any kind of operations. The Company discloses that it shall obtain only that information which meets the Company's KYC, Anti Money Laundering, or any other statutory requirements. If additional information is asked for, it will be sought separately.",
      },
    ],
  },
  {
    id: "fpc-ix-interest",
    marker: "IX",
    title: "Interest Charged",
    items: [
      {
        type: "paragraph",
        text: "To ensure that customers are not charged excessive interest rates and charges on loans and advances by the Company, the Board of the Company has adopted a policy for determining interest rates, processing fees, and other charges. The rate of interest and the approach for gradations of risk and rationale for charging different rates shall be in accordance with the Company policy. The same is also available on the website of the Company.",
      },
      {
        type: "paragraph",
        text: "The quantum and penal charges of the interest charged are disclosed in the loan agreement of the Company as well as on the website.",
      },
      {
        type: "paragraph",
        text: "The Board of Allen's Housing & Finance Limited shall adopt an interest rate model taking into account relevant factors such as cost of funds, margin, and risk premium, and determine the rate of interest to be charged for loans and advances. The rate of interest and the approach for gradation of risk and rationale for charging different rates of interest to different categories of borrowers shall be disclosed to the borrower or customer in the application form and communicated explicitly in the sanction letter.",
      },
      {
        type: "paragraph",
        text: "The rates of interest and the approach for gradation of risks shall also be made available on the website of the Company or published in relevant newspapers. The information published on the website or otherwise published should be updated whenever there is a change in the rates of interest.",
      },
      {
        type: "paragraph",
        text: "The rate of interest will be annualised by Allen Housing Finance Ltd, so that the borrower is aware of the exact rates that would be charged to the account.",
      },
    ],
  },
  {
    id: "fpc-x-dissemination",
    marker: "X",
    title: "Wide Dissemination and Periodic Review",
    items: [
      {
        type: "paragraph",
        text: "The Company shall put the above Fair Practices Code on its website for the information of various stakeholders. The Company will also review and refine the Code as may be required periodically.",
      },
    ],
  },
];
