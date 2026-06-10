import Link from "next/link";

const calculators = [
  {
    title: "Loan Calculator",
    href: "/loan-calculator",
  },

  {
    title: "Mortgage Calculator",
    href: "/mortgage-calculator",
  },

  {
    title: "Personal Loan Calculator",
    href: "/personal-loan-calculator",
  },

  {
    title: "Auto Loan Calculator",
    href: "/auto-loan-calculator",
  },

  {
    title: "Interest Calculator",
    href: "/interest-calculator",
  },

  {
    title: "Amortization Calculator",
    href: "/amortization-calculator",
  },
];

export default function RelatedCalculators() {
  return (
    <section className="mt-16">

      <h2 className="text-2xl font-bold mb-6">
        Related Calculators
      </h2>

      <div className="grid md:grid-cols-3 gap-4">

        {calculators.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="
            border
            rounded-xl
            p-4
            hover:shadow-md
          "
          >
            {item.title}
          </Link>
        ))}

      </div>
    </section>
  );
}