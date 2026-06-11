import LoanCalculator
  from "@/components/LoanCalculator";

import PageHero
  from "@/components/PageHero";
import CalculatorLayout from "@/components/CalculatorLayout";

import AdPlaceholder
  from "@/components/AdPlaceholder";

  import FAQSection
  from "@/components/FAQSection";
  
  import SEOContent
  from "@/components/SEOContent";
  
  import RelatedCalculators
  from "@/components/RelatedCalculators";
  
  import { defaultFaqs }
  from "@/data/faqs";
  
  import { createPageMetadata }
  from "@/lib/seo";
  
  export const metadata =
  createPageMetadata(
    "Mortgage Calculator",
    "Calculate mortgage payments."
  );

export default function Page() {
  return (
   <CalculatorLayout>

      <PageHero
        title="Mortgage Calculator"
        description="Estimate monthly mortgage payments instantly."
      />

      <LoanCalculator />
      <SEOContent
         title="Mortgage Calculator"
        />
      <FAQSection
       faqs={defaultFaqs}
      />
     
  </CalculatorLayout>
  );
}