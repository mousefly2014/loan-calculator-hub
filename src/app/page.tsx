import LoanCalculator
  from "../components/LoanCalculator";

import AdPlaceholder
  from "../components/AdPlaceholder";
  import HeroWithCalculator from "@/components/HeroWithCalculator";

export default function HomePage() {
   console.log({
    LoanCalculator,
    AdPlaceholder
  });
  return (
     
    <main>
      <HeroWithCalculator
        title="Estimate Your Monthly Loan Payment Instantly"
        description="Enter loan amount, interest rate, and term to see your real monthly cost."
      />
    </main>
  );
}