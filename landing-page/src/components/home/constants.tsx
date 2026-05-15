import { NBFC_NAME, NBFC_RBI_REG, type NumberFormat } from "@/lib/constants";

export const WHY_FEATURE_CARDS = [
  {
    icon: <path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />,
    title: "Compliance & Transparency",
    desc: `Provided by ${NBFC_NAME}, an NBFC registered with RBI Registration No. ${NBFC_RBI_REG}.`,
  },
  {
    icon: <path d="M13 10V3L4 14h7v7l9-11h-7z" />,
    title: "Convenient & Efficient",
    desc: "A fully online process that saves time and effort. No paperwork required, apply from your phone.",
  },
  {
    icon: <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />,
    title: "Safe & Reliable",
    desc: "User data is transmitted through secure HTTPS encryption and will not be shared without your consent.",
  },
  {
    icon: <path d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />,
    title: "User-Centric Experience",
    desc: "Unnecessary steps are minimized to improve your application experience at every stage.",
  },
];

export const LOAN_STATS: { count: number; prefix: string; suffix: string; label: string; format: NumberFormat }[] = [
  { count: 120000, prefix: "₹", suffix: "",      label: "Maximum Loan Amount",  format: "IN" },
  { count: 35,     prefix: "",  suffix: "%",      label: "Max APR Per Year",     format: "INT" },
  { count: 180,    prefix: "",  suffix: " Days",  label: "Maximum Loan Tenure",  format: "INT" },
];

export const PROCESS_STEPS = [
  { num: "1", img: "/assets/img/step-download.png", title: "Download the App",  desc: "Install the PocketRupee App on your Android device from Google Play." },
  { num: "2", img: "/assets/img/step-register.png", title: "Register",           desc: "Create an account using your mobile number — quick and easy." },
  { num: "3", img: "/assets/img/step-kyc.png",      title: "Submit KYC",         desc: "Provide identity proof, address proof, PAN card, and more." },
  { num: "4", img: "/assets/img/step-review.png",   title: "Get Reviewed",       desc: "We review your application; result is shown directly in the app." },
  { num: "5", img: "/assets/img/step-disburse.png", title: "Receive Funds",      desc: "Once approved, the loan amount is disbursed to your bank account." },
];

export const LOAN_PRODUCT_ITEMS = [
  {
    icon: <><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/><polyline points="9,22 9,12 15,12 15,22"/></>,
    text: <><strong>Loan Amount:</strong> INR 3,000 – INR 1,20,000</>,
  },
  {
    icon: <><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></>,
    text: <><strong>Loan Tenure:</strong> 15 days – 180 days</>,
  },
  {
    icon: <><line x1="19" y1="5" x2="5" y2="19"/><circle cx="6.5" cy="6.5" r="2.5"/><circle cx="17.5" cy="17.5" r="2.5"/></>,
    text: <><strong>Maximum APR:</strong> Not exceeding 35% per year</>,
  },
  {
    icon: <><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14 2 14 8 20 8"/></>,
    text: <><strong>Processing Fee:</strong> Based on amount and tenure; 18% GST applies on processing fee.</>,
  },
];
