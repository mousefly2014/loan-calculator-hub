"use client";

import { useState } from "react";
import { calculateLoan } from "@/lib/calculator";

import InputField from "@/components/InputField";
import ResultPanel from "@/components/ResultPanel";

export default function LoanCalculator() {
  const [amount, setAmount] = useState(100000);
  const [interestRate, setInterestRate] = useState(5);
  const [years, setYears] = useState(10);

  const [result, setResult] = useState<null | any>(null);

  function handleCalculate() {
    setResult(
      calculateLoan({
        amount,
        interestRate,
        years,
      })
    );
  }

  return (
    <section className="space-y-6">

      {/* INPUT */}
      <div className="grid gap-4 md:grid-cols-3">
        <InputField label="Loan Amount" value={amount} onChange={setAmount} />
        <InputField label="Interest Rate (%)" value={interestRate} onChange={setInterestRate} />
        <InputField label="Loan Term (Years)" value={years} onChange={setYears} />
      </div>

      {/* BUTTON */}
      <button
        onClick={handleCalculate}
        className="w-full bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700"
      >
        Calculate
      </button>

      {/* RESULT */}
      {result && <ResultPanel result={result} />}

    </section>
  );
}