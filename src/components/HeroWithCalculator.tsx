"use client";

import { useState } from "react";
import { calculateLoan } from "@/lib/calculator";

export default function HeroWithCalculator({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  const [amount, setAmount] = useState(100000);
  const [interestRate, setInterestRate] = useState(5);
  const [years, setYears] = useState(10);

  const result = calculateLoan({
    amount,
    interestRate,
    years,
  });

  return (
    <section className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 py-14">

      {/* LEFT：价值表达 */}
      <div className="flex flex-col justify-center">
        <h1 className="text-4xl font-bold leading-tight">
          {title}
        </h1>

        <p className="mt-4 text-lg text-gray-600">
          {description}
        </p>

        <div className="mt-6 text-sm text-gray-400 space-y-1">
          <p>✔ No signup required</p>
          <p>✔ Free to use</p>
          <p>✔ Instant calculation</p>
        </div>
      </div>

      {/* RIGHT：计算器 */}
      <div className="bg-white shadow-lg rounded-xl p-6 space-y-6">

        {/* Inputs */}
        <div className="space-y-4">

          <div>
            <label className="block mb-1 text-sm font-medium">
              Loan Amount
            </label>
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(Number(e.target.value))}
              className="w-full border rounded-lg px-4 py-3"
            />
          </div>

          <div>
            <label className="block mb-1 text-sm font-medium">
              Interest Rate (%)
            </label>
            <input
              type="number"
              value={interestRate}
              onChange={(e) => setInterestRate(Number(e.target.value))}
              className="w-full border rounded-lg px-4 py-3"
            />
          </div>

          <div>
            <label className="block mb-1 text-sm font-medium">
              Loan Term (Years)
            </label>
            <input
              type="number"
              value={years}
              onChange={(e) => setYears(Number(e.target.value))}
              className="w-full border rounded-lg px-4 py-3"
            />
          </div>

        </div>

        {/* Result（核心KPI） */}
        <div className="bg-gray-50 rounded-lg p-4 text-center">
          <p className="text-sm text-gray-500">
            Monthly Payment
          </p>
          <p className="text-3xl font-bold text-green-600">
            ${result.monthlyPayment.toFixed(2)}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 text-sm">
          <div className="bg-white border rounded-lg p-3 text-center">
            <p className="text-gray-500">Interest</p>
            <p className="font-semibold text-red-500">
              ${result.totalInterest.toFixed(2)}
            </p>
          </div>

          <div className="bg-white border rounded-lg p-3 text-center">
            <p className="text-gray-500">Total Cost</p>
            <p className="font-semibold">
              ${result.totalCost.toFixed(2)}
            </p>
          </div>
        </div>

      </div>

    </section>
  );
}