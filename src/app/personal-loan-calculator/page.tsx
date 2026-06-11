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
    
    import { defaultFaqs }
    from "@/data/faqs";
    
    import { createPageMetadata }
    from "@/lib/seo";
    
    export const metadata =
    createPageMetadata(
      "Personal Loan Calculator",
      "Calculate Personal Loan payments."
    );
export default function Page() {
  console.log("PageHero =", typeof PageHero, PageHero);

  return (

      <CalculatorLayout>

     <PageHero
        title="Personal Loan Calculator"
        description="Calculate personal loan payments and interest."
      />

      <LoanCalculator />
      <SEOContent
       title="Personal Loan Calculator"
        />
      <FAQSection
             faqs={defaultFaqs}
       />
        
  </CalculatorLayout>
   
  );
}