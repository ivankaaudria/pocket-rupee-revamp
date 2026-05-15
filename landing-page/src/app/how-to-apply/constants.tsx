export const APPLICATION_STEPS = [
  { num: "1", title: "Download the App", desc: "Install the PocketRupee app from Google Play Store on your Android device. The app is free to download and requires Android 6.0 or higher.", img: "/assets/img/step-download.png", badge: "Step 01 — Download", tips: ["Search \"PocketRupee\" on Google Play Store", "Compatible with Android 6.0+", "App size is lightweight — under 20MB"] },
  { num: "2", title: "Register Your Account", desc: "Create an account using your active mobile number. You'll receive an OTP for verification. This takes less than 2 minutes to complete.", img: "/assets/img/step-register.png", badge: "Step 02 — Register", tips: ["Enter your mobile number and verify via OTP", "Mobile number should be linked to your Aadhaar", "Set a secure 4-digit PIN for future logins"] },
  { num: "3", title: "Complete Your KYC", desc: "Submit your Know Your Customer documents digitally within the app. No physical documents or branch visit required.", img: "/assets/img/step-kyc.png", badge: "Step 03 — KYC", tips: ["Upload PAN card (clear photo, all details visible)", "Upload Aadhaar card (front & back)", "Take a live selfie as instructed by the app", "Upload 3-month bank statement (PDF format preferred)"] },
  { num: "4", title: "Get Reviewed", desc: "After submission, Allen's Housing & Finance Limited reviews your application. The result is shown directly in the app.", img: "/assets/img/step-review.png", badge: "Step 04 — Review", tips: ["Review is handled by AHFL (our NBFC partner)", "You'll receive a push notification when complete", "Review result and loan terms are shown in the app"] },
  { num: "5", title: "Receive Your Funds", desc: "Once your loan is approved and you accept the terms, the funds are disbursed directly to your registered bank account.", img: "/assets/img/step-disburse.png", badge: "Step 05 — Disbursement", tips: ["Review and accept the loan agreement in-app", "Funds credited directly to your bank account", "Repayment schedule provided upfront"] },
];

export const LOAN_REQUIREMENTS = [
  { icon: <><rect x="2" y="5" width="20" height="14" rx="2"/><line x1="2" y1="10" x2="22" y2="10"/></>, title: "PAN Card", desc: "Valid PAN card — clear, unlaminated photo where all details are legible.", delay: 1 },
  { icon: <><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/></>, title: "Aadhaar Card", desc: "Aadhaar linked to your active mobile number for OTP verification.", delay: 2 },
  { icon: <><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/><polyline points="9,22 9,12 15,12 15,22"/></>, title: "Bank Account Details", desc: "Active bank account with valid IFSC code where funds will be disbursed.", delay: 3 },
  { icon: <><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14,2 14,8 20,8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></>, title: "Bank Statement", desc: "Last 3 months' bank statement (PDF format, all pages visible).", delay: 4 },
];

export const FREQUENTLY_ASKED_QUESTIONS = [
  { q: "How long does the loan approval take?", a: "Loan approval time depends on the completeness of your documents and AHFL's credit assessment. Typically, you can expect a decision within 1–3 business days after submitting all required documents." },
  { q: "Can I apply if I'm self-employed?", a: "Yes, self-employed individuals can apply. You may need to provide additional income proof such as bank statements showing business transactions or ITR documents. Final approval is at AHFL's discretion." },
  { q: "What if my loan application is rejected?", a: "If rejected, the reason will be communicated to you in the app. You may be able to reapply after addressing the reason for rejection. Rejection is at AHFL's sole discretion." },
  { q: "Is my personal data safe with PocketRupee?", a: "Yes. All data is transmitted via secure HTTPS encryption. We do not share your personal information with third parties without your explicit consent, except as required for loan processing by AHFL." },
  { q: "How do I repay my loan?", a: "Repayment is done through the PocketRupee app using UPI, net banking, or debit card. The repayment schedule is clearly shown in your loan agreement before you accept the loan." },
];

export const CTA_LABEL_CLASS =
  "block [font-family:var(--font-plus-jakarta)] text-[0.6875rem] font-extrabold tracking-[2.5px] uppercase [color:rgba(255,255,255,0.5)] mb-4";

export const CTA_TITLE_CLASS =
  "[font-family:var(--font-plus-jakarta)] text-[clamp(1.5rem,4vw,2.125rem)] font-extrabold text-white mb-4 tracking-[-0.02em] leading-[1.18]";
