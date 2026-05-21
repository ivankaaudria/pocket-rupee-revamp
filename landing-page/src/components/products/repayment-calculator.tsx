"use client";

import { useState, useMemo } from "react";

export function RepaymentCalculator() {
  const [amount, setAmount] = useState(5000);
  const [tenure, setTenure] = useState(15);

  const {
    processingFee,
    documentFee,
    gst,
    interest,
    disbursalAmount,
    totalAmountDue,
  } = useMemo(() => {
    const processingFee = Math.round(amount * 0.05);
    const documentFee = Math.round(amount * 0.02);
    const gst = Math.round((processingFee + documentFee) * 0.18);
    const interest = Math.round((0.35 / 365) * amount * tenure);
    const disbursalAmount = amount - processingFee - documentFee - gst;
    const totalAmountDue = amount + interest;
    return {
      processingFee,
      documentFee,
      gst,
      interest,
      disbursalAmount,
      totalAmountDue,
    };
  }, [amount, tenure]);

  const fmt = (n: number) => `₹${n.toLocaleString("en-IN")}`;

  return (
    <div
      className="rounded-[var(--r-xl)] overflow-hidden shadow-[0_8px_40px_rgba(26,94,196,0.14)]"
      style={{
        background: "linear-gradient(160deg,#EBF2FF 0%,#FDF6E9 100%)",
        border: "1.5px solid rgba(26,94,196,0.16)",
      }}
    >
      {/* Header */}
      <div className="px-6 py-5 bg-gradient-to-br from-pr-primary to-pr-primary-light">
        <h3 className="text-white font-extrabold text-[1.125rem] mb-0.5">
          Repayment Calculator
        </h3>
        <p className="text-white/60 text-[0.875rem]">
          Estimate your repayment — for illustration only.
        </p>
      </div>

      <div className="px-6 pt-5 pb-6 flex flex-col gap-5">
        {/* Loan Amount */}
        <div>
          <div className="flex justify-between mb-2">
            <label className="text-[0.85rem] font-semibold text-pr-text">
              Loan Amount
            </label>
            <span className="text-[0.9rem] font-extrabold text-pr-secondary">
              {fmt(amount)}
            </span>
          </div>
          <input
            type="range"
            min={3000}
            max={120000}
            step={1000}
            value={amount}
            onChange={(e) => setAmount(Number(e.target.value))}
            className="w-full accent-pr-secondary cursor-pointer"
          />
          <div className="flex justify-between text-[0.75rem] text-pr-muted mt-1">
            <span>₹3,000</span>
            <span>₹1,20,000</span>
          </div>
        </div>

        {/* Tenure */}
        <div>
          <div className="flex justify-between mb-2">
            <label className="text-[0.85rem] font-semibold text-pr-text">
              Loan Tenure
            </label>
            <span className="text-[0.9rem] font-extrabold text-pr-secondary">
              {tenure} days
            </span>
          </div>
          <input
            type="range"
            min={15}
            max={180}
            step={15}
            value={tenure}
            onChange={(e) => setTenure(Number(e.target.value))}
            className="w-full accent-pr-secondary cursor-pointer"
          />
          <div className="flex justify-between text-[0.75rem] text-pr-muted mt-1">
            <span>15 days</span>
            <span>180 days</span>
          </div>
        </div>

        {/* Breakdown table */}
        <div
          className="rounded-[var(--r-md)] overflow-hidden"
          style={{ border: "1px solid rgba(26,94,196,0.14)" }}
        >
          {[
            { label: "Processing Fee (5%)", value: fmt(processingFee) },
            { label: "Document Fee (2%)", value: fmt(documentFee) },
            { label: "GST on Fees (18%)", value: fmt(gst) },
            { label: "Interest (35% p.a.)", value: fmt(interest) },
          ].map((row) => (
            <div
              key={row.label}
              className="flex justify-between px-5 py-[11px] text-[0.875rem]"
              style={{
                borderBottom: "1px solid rgba(26,94,196,0.08)",
                background: "rgba(255,255,255,0.55)",
              }}
            >
              <span className="text-pr-muted">{row.label}</span>
              <span className="font-semibold text-pr-text">{row.value}</span>
            </div>
          ))}

          {/* Disbursal */}
          <div
            className="flex justify-between px-5 py-[11px]"
            style={{
              borderBottom: "1px solid rgba(26,94,196,0.14)",
              background: "rgba(26,94,196,0.08)",
            }}
          >
            <span className="text-[0.875rem] font-semibold text-pr-secondary">
              Disbursal Amount*
            </span>
            <span className="text-[0.9375rem] font-extrabold text-pr-secondary">
              {fmt(disbursalAmount)}
            </span>
          </div>

          {/* Total */}
          <div
            className="flex justify-between px-5 py-[13px]"
            style={{
              background:
                "linear-gradient(135deg,var(--c-primary),var(--c-primary-light))",
            }}
          >
            <span className="text-[0.9375rem] font-bold text-white">
              Total Amount Due
            </span>
            <span className="text-[1.0625rem] font-extrabold text-pr-accent">
              {fmt(totalAmountDue)}
            </span>
          </div>
        </div>

        <div className="flex flex-col gap-2 font-medium">
          <p className="text-[0.7rem] text-pr-muted leading-[1.6]">
            * Disbursal amount is the net amount received after upfront fee
            deductions.
          </p>
          <p className="text-[0.8rem] font-bold text-pr-text">
            Important Disclosures
          </p>
          <p className="text-[0.7rem] text-pr-muted leading-[1.6]">
            PocketRupee is a Lending Service Provider (LSP) we facilitate loans,
            we do not lend directly. All credit is extended by RBI registered
            NBFC partners. Loan amount, interest rate, tenure, and credit limit
            are determined by the lending partner following eligibility and KYC
            verification. Late or missed payments may result in penalties as
            defined in your loan agreement. All approvals are subject to the
            lending partner&apos;s credit assessment and policies.
          </p>
        </div>
      </div>
    </div>
  );
}
