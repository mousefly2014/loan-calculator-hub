"use client";

import { useState } from "react";

import ResultCard from "./ResultCard";

import { calculateLoan }
  from "@/lib/calculator";

export default function LoanCalculator() {

  const [amount, setAmount] =
    useState(100000);

  const [interestRate,
    setInterestRate] =
    useState(5);

  const [years, setYears] =
    useState(10);

  const [result,
    setResult] =
    useState<null | {
      monthlyPayment: number;
      totalInterest: number;
      totalCost: number;
    }>(null);

  function handleCalculate() {

    const calculation =
      calculateLoan({
        amount,
        interestRate,
        years,
      });

    setResult(calculation);
  }
console.log({
  ResultCard,
  calculateLoan
});
  return (
    <section
      className="
      mt-12
      space-y-6
    "
    >

      <div
        className="
        grid
        gap-4
        md:grid-cols-3
      "
      >

        <div>
          <label
            className="
            block
            mb-2
            font-medium
          "
          >
            Loan Amount
          </label>

          <input
            type="number"
            value={amount}
            onChange={(e) =>
              setAmount(
                Number(e.target.value)
              )
            }
            className="
            w-full
            border
            rounded-lg
            px-4
            py-3
            "
          />
        </div>

        <div>
          <label
            className="
            block
            mb-2
            font-medium
          "
          >
            Interest Rate (%)
          </label>

          <input
            type="number"
            value={interestRate}
            onChange={(e) =>
              setInterestRate(
                Number(e.target.value)
              )
            }
            className="
            w-full
            border
            rounded-lg
            px-4
            py-3
            "
          />
        </div>

        <div>
          <label
            className="
            block
            mb-2
            font-medium
          "
          >
            Loan Term (Years)
          </label>

          <input
            type="number"
            value={years}
            onChange={(e) =>
              setYears(
                Number(e.target.value)
              )
            }
            className="
            w-full
            border
            rounded-lg
            px-4
            py-3
            "
          />
        </div>

      </div>

      <button
        onClick={handleCalculate}
        className="
        bg-blue-600
        text-white
        px-6
        py-3
        rounded-lg
        font-semibold
        hover:bg-blue-700
      "
      >
        Calculate
      </button>

      {result && (
        <div
          className="
          grid
          gap-4
          md:grid-cols-3
          mt-8
        "
        >

          <ResultCard
            title="Monthly Payment"
            value={`$${result.monthlyPayment.toFixed(2)}`}
          />

          <ResultCard
            title="Total Interest"
            value={`$${result.totalInterest.toFixed(2)}`}
          />

          <ResultCard
            title="Total Cost"
            value={`$${result.totalCost.toFixed(2)}`}
          />

        </div>
      )}

    </section>
  );
}