"use client";

import { useState, useMemo } from "react";

export function RepaymentCalculator() {
  const [amount, setAmount] = useState(10000);
  const [tenure, setTenure] = useState(30);
  const [apr, setApr] = useState(35);

  const { interest, processingFee, gst, total, emi } = useMemo(() => {
    const dailyRate = apr / 100 / 365;
    const interest = Math.round(amount * dailyRate * tenure);
    const pf = Math.round(amount * 0.02); // 2% processing fee (approx)
    const gst = Math.round(pf * 0.18);
    const total = amount + interest + pf + gst;
    const emi = tenure <= 30 ? total : Math.round(total / Math.ceil(tenure / 30));
    return { interest, processingFee: pf, gst, total, emi };
  }, [amount, tenure, apr]);

  const fmt = (n: number) => `₹${n.toLocaleString("en-IN")}`;

  return (
    <div className="bg-white rounded-[var(--r-xl)] border border-[var(--c-border)] shadow-[var(--shadow-card)] overflow-hidden">
      <div className="p-6 bg-gradient-to-br from-pr-primary to-pr-primary-light">
        <h3 className="text-white font-extrabold text-[1.125rem] mb-1">Repayment Calculator</h3>
        <p className="text-white/60 text-[0.875rem]">Estimate your repayment — for illustration only.</p>
      </div>

      <div className="p-6 flex flex-col gap-6">
        {/* Loan Amount */}
        <div>
          <div className="flex justify-between mb-2">
            <label className="text-[0.85rem] font-semibold text-pr-text">Loan Amount</label>
            <span className="text-[0.9rem] font-extrabold text-pr-secondary">{fmt(amount)}</span>
          </div>
          <input type="range" min={3000} max={120000} step={1000} value={amount}
            onChange={e => setAmount(Number(e.target.value))}
            className="w-full accent-pr-secondary cursor-pointer" />
          <div className="flex justify-between text-[0.75rem] text-pr-muted mt-1"><span>₹3,000</span><span>₹1,20,000</span></div>
        </div>

        {/* Tenure */}
        <div>
          <div className="flex justify-between mb-2">
            <label className="text-[0.85rem] font-semibold text-pr-text">Loan Tenure</label>
            <span className="text-[0.9rem] font-extrabold text-pr-secondary">{tenure} days</span>
          </div>
          <input type="range" min={15} max={180} step={15} value={tenure}
            onChange={e => setTenure(Number(e.target.value))}
            className="w-full accent-pr-secondary cursor-pointer" />
          <div className="flex justify-between text-[0.75rem] text-pr-muted mt-1"><span>15 days</span><span>180 days</span></div>
        </div>

        {/* Results */}
        <div className="rounded-[var(--r-md)] bg-pr-bg p-5 flex flex-col gap-3">
          {[
            { label: "Principal Amount", value: fmt(amount), bold: false },
            { label: "Interest Charges", value: fmt(interest), bold: false },
            { label: "Processing Fee (~2%)", value: fmt(processingFee), bold: false },
            { label: "GST on Processing Fee (18%)", value: fmt(gst), bold: false },
          ].map((row) => (
            <div key={row.label} className="flex justify-between text-[0.875rem] border-b border-[var(--c-border)] pb-2">
              <span className="text-pr-muted">{row.label}</span>
              <span className="font-semibold text-pr-text">{row.value}</span>
            </div>
          ))}
          <div className="flex justify-between pt-1">
            <span className="text-[0.9375rem] font-bold text-pr-text">Total Repayable</span>
            <span className="text-[1.0625rem] font-extrabold text-pr-secondary">{fmt(total)}</span>
          </div>
        </div>
        <p className="text-[0.75rem] text-pr-muted leading-[1.6]">
          * This is an approximate estimate for illustration purposes only. Actual charges depend on your loan agreement with Allen&apos;s Housing &amp; Finance Limited. Processing fee may vary. APR not exceeding 35%.
        </p>
      </div>
    </div>
  );
}
