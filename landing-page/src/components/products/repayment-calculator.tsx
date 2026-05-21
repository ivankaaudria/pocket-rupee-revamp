"use client";

import { useMemo } from "react";
import { cn } from "@/lib/utils";

const SAMPLE_AMOUNT = 5000;
const SAMPLE_TENURE = 15;
const INTEREST_RATE = "35% per annum";
const DOCUMENT_FEE = 100;

function formatCurrency(value: number) {
  return `₹${value.toLocaleString("en-IN")}`;
}

function HeaderRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-4 border-b border-white/[0.08] px-7 py-3 last:border-b-0">
      <span className="text-[0.8rem] tracking-[0.02em] text-white/55">
        {label}
      </span>
      <strong className="text-right text-[1rem] font-bold text-white">
        {value}
      </strong>
    </div>
  );
}

function BreakdownRow({
  label,
  value,
  highlight = false,
}: {
  label: string;
  value: string;
  highlight?: boolean;
}) {
  return (
    <div
      className={cn(
        "flex items-center justify-between gap-4 border-b border-[#f0f4f8] px-7 py-3.5 last:border-b-0",
        highlight &&
          "border-t border-[rgba(245,158,11,0.18)] bg-[rgba(245,158,11,0.06)]",
      )}
    >
      <span
        className={cn(
          "text-[0.875rem] text-pr-muted",
          highlight && "font-semibold text-pr-accent-h",
        )}
      >
        {label}
      </span>
      <span
        className={cn(
          "whitespace-nowrap text-[0.875rem] font-semibold text-pr-text transition-opacity duration-200",
          highlight && "text-[0.9375rem] font-bold text-pr-accent-h",
        )}
      >
        {value}
      </span>
    </div>
  );
}

export function RepaymentCalculator() {
  const {
    processingFee,
    documentFee,
    gst,
    interest,
    disbursalAmount,
    totalAmountDue,
  } = useMemo(() => {
    const processingFee = Math.round(SAMPLE_AMOUNT * 0.05);
    const documentFee = DOCUMENT_FEE;
    const gst = Math.round((processingFee + documentFee) * 0.18);
    const interest = Math.round((0.35 / 365) * SAMPLE_AMOUNT * SAMPLE_TENURE);
    const disbursalAmount = SAMPLE_AMOUNT - processingFee - documentFee - gst;
    const totalAmountDue = SAMPLE_AMOUNT + interest;

    return {
      processingFee,
      documentFee,
      gst,
      interest,
      disbursalAmount,
      totalAmountDue,
    };
  }, []);

  return (
    <div className="space-y-6">
      <div className="overflow-hidden rounded-[20px] border border-[rgba(12,31,63,0.08)] bg-white shadow-[0_28px_80px_rgba(12,31,63,0.18)]">
        <div className="h-1 bg-[linear-gradient(90deg,var(--c-secondary),var(--c-accent))]" />

        <div className="bg-[linear-gradient(135deg,var(--c-primary)_0%,var(--c-primary-light)_100%)] py-2">
          <HeaderRow label="Loan Amount" value={formatCurrency(SAMPLE_AMOUNT)} />
          <HeaderRow label="Loan Tenure" value={`${SAMPLE_TENURE} days`} />
          <HeaderRow label="Interest Rate" value={INTEREST_RATE} />
        </div>

        <div className="bg-white">
          {[
            {
              label: "Processing Fee (5%)",
              value: formatCurrency(processingFee),
            },
            { label: "Document Fee", value: formatCurrency(documentFee) },
            { label: "GST on Fees (18%)", value: formatCurrency(gst) },
            { label: "Interest", value: formatCurrency(interest) },
          ].map((row) => (
            <BreakdownRow key={row.label} {...row} />
          ))}
          <BreakdownRow
            label="Disbursal Amount*"
            value={formatCurrency(disbursalAmount)}
            highlight
          />
        </div>

        <div className="flex flex-col gap-2 bg-pr-primary px-7 py-[22px] sm:flex-row sm:items-center sm:justify-between">
          <span className="text-[0.7rem] font-bold uppercase tracking-[0.1em] text-white/50">
            Total Amount Due
          </span>
          <span className="bg-gradient-to-br from-pr-accent to-[#fcd34d] bg-clip-text text-[1.875rem] font-extrabold leading-none tracking-normal text-transparent">
            {formatCurrency(totalAmountDue)}
          </span>
        </div>
      </div>

      <div className="flex flex-col gap-1.5 font-medium">
        <p className="text-[0.8rem] leading-[1.65] text-pr-muted">
          * Disbursal amount is the net amount received after upfront fee
          deductions.
        </p>
        <p className="text-[0.8rem] font-bold text-pr-text">
          Important Disclosures
        </p>
        <p className="text-[0.8rem] leading-[1.65] text-pr-muted">
          PocketRupee is a Lending Service Provider (LSP) we facilitate loans,
          we do not lend directly. All credit is extended by RBI registered NBFC
          partners. Loan amount, interest rate, tenure, and credit limit are
          determined by the lending partner following eligibility and KYC
          verification. Late or missed payments may result in penalties as
          defined in your loan agreement. All approvals are subject to the
          lending partner&apos;s credit assessment and policies.
        </p>
      </div>
    </div>
  );
}
