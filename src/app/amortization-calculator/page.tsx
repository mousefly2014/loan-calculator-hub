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
          "Amortization Calculator",
          "Amortization payments."
        );
export default function Page() {
  return (
    <main className="container-custom">

      <PageHero
        title="Amortization Calculator"
        description="View repayment costs over the life of a loan."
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