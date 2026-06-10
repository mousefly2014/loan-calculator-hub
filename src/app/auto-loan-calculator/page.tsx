import LoanCalculator
  from "@/components/LoanCalculator";

import PageHero
  from "@/components/PageHero";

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
        "Auto Loan Calculator",
        "Auto Loan payments."
      );
export default function Page() {
  return (
    <main className="container-custom">

      <PageHero
        title="Auto Loan Calculator"
        description="Estimate your monthly car loan payments."
      />

      <LoanCalculator />

      <AdPlaceholder />
       <SEOContent
         title="Loan Calculator"
      />
      <AdPlaceholder />
       <FAQSection
       faqs={defaultFaqs}
        />
     <RelatedCalculators />

    </main>
  );
}