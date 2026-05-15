import { ShieldCheck, Zap, Shield, User, Home, Calendar, Percent, FileText, type LucideIcon } from "lucide-react";
import { NBFC_NAME, NBFC_RBI_REG, type NumberFormat } from "@/lib/constants";

export const WHY_FEATURE_CARDS: { icon: LucideIcon; title: string; desc: string }[] = [
  { icon: ShieldCheck, title: "Compliance & Transparency", desc: `Provided by ${NBFC_NAME}, an NBFC registered with RBI Registration No. ${NBFC_RBI_REG}.` },
  { icon: Zap,         title: "Convenient & Efficient",   desc: "A fully online process that saves time and effort. No paperwork required, apply from your phone." },
  { icon: Shield,      title: "Safe & Reliable",          desc: "User data is transmitted through secure HTTPS encryption and will not be shared without your consent." },
  { icon: User,        title: "User-Centric Experience",  desc: "Unnecessary steps are minimized to improve your application experience at every stage." },
];

export const LOAN_STATS: { count: number; prefix: string; suffix: string; label: string; format: NumberFormat }[] = [
  { count: 120000, prefix: "\u20b9", suffix: "",      label: "Maximum Loan Amount",  format: "IN" },
  { count: 35,     prefix: "",  suffix: "%",      label: "Max APR Per Year",     format: "INT" },
  { count: 180,    prefix: "",  suffix: " Days",  label: "Maximum Loan Tenure",  format: "INT" },
];

export const PROCESS_STEPS = [
  { num: "1", img: "/assets/img/step-download.png", title: "Download the App",  desc: "Install the PocketRupee App on your Android device from Google Play." },
  { num: "2", img: "/assets/img/step-register.png", title: "Register",           desc: "Create an account using your mobile number \u2014 quick and easy." },
  { num: "3", img: "/assets/img/step-kyc.png",      title: "Submit KYC",         desc: "Provide identity proof, address proof, PAN card, and more." },
  { num: "4", img: "/assets/img/step-review.png",   title: "Get Reviewed",       desc: "We review your application; result is shown directly in the app." },
  { num: "5", img: "/assets/img/step-disburse.png", title: "Receive Funds",      desc: "Once approved, the loan amount is disbursed to your bank account." },
];

export const LOAN_PRODUCT_ITEMS: { icon: LucideIcon; text: React.ReactNode }[] = [
  { icon: Home,     text: <><strong>Loan Amount:</strong> INR 3,000 \u2013 INR 1,20,000</> },
  { icon: Calendar, text: <><strong>Loan Tenure:</strong> 15 days \u2013 180 days</> },
  { icon: Percent,  text: <><strong>Maximum APR:</strong> Not exceeding 35% per year</> },
  { icon: FileText, text: <><strong>Processing Fee:</strong> Based on amount and tenure; 18% GST applies on processing fee.</> },
];
