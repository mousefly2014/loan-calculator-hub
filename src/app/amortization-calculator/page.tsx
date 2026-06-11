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
          "Amortization Calculator",
          "Amortization payments."
        );
export default function Page() {
  return (
    <CalculatorLayout>

      <PageHero
        title="Amortization Calculator"
        description="View repayment costs over the life of a loan."
      />

      <LoanCalculator />

  
        <SEOContent
         title="Amortization Calculator"
        />
     
      <FAQSection
       faqs={defaultFaqs}
        />
     

     </CalculatorLayout>
  );
}