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
  "Loan Calculator",
  "Calculate monthly loan payments."
);


export default function Page() {
  return (
    <main className="container-custom">

      <PageHero
        title="Loan Calculator"
        description="Calculate monthly payments and total loan costs."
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