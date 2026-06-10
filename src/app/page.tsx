import LoanCalculator
  from "../components/LoanCalculator";

import AdPlaceholder
  from "../components/AdPlaceholder";

export default function HomePage() {
   console.log({
    LoanCalculator,
    AdPlaceholder
  });
  return (
     
    <main className="container-custom py-16">

      <h1
        className="
        text-5xl
        font-bold
        mb-4
      "
      >
        
        Smart Loan Calculator Hub
      </h1>

      <p
        className="
        text-lg
        text-gray-600
      "
      >
        Calculate monthly payments,
        interest costs,
        and total repayment amounts instantly.
      </p>

      <LoanCalculator />

      <AdPlaceholder />

    </main>
  );
}