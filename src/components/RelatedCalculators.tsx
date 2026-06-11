import Link from "next/link";

const calculators = [
  { title: "Loan Calculator", href: "/loan-calculator" },
  { title: "  Mortgage Calculator", href: "/mortgage-calculator" },
  { title: "  Personal Loan Calculator", href: "/personal-loan-calculator" },
  { title: "  Auto Loan Calculator", href: "/auto-loan-calculator" },
  { title: "  Interest Calculator", href: "/interest-calculator" },
  { title: "  Amortization Calculator", href: "/amortization-calculator" },
];

function formatTitle(text: string) {
  return text;
}

export default function RelatedCalculators() {
  return (
    <section className="space-y-6">
      
      <h2 className="text-xl font-bold">
        Related Calculators
      </h2>

      <div className="grid md:grid-cols-3 gap-6">
        {calculators.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="
              block
              bg-red-600
              text-white
              p-6
              rounded-xl
              text-center
              font-medium
              hover:shadow-lg
              transition
            "
          >
            {item.title}
          </Link>
        ))}
      </div>

    </section>
  );
}