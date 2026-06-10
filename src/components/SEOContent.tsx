interface Props {
  title: string;
}

export default function SEOContent({
  title,
}: Props) {
  return (
    <section className="mt-20 prose max-w-none">

      <h2>
        What Is a {title}?
      </h2>

      <p>
        A {title} helps estimate monthly
        payments, total interest costs,
        and total repayment amounts.
      </p>

      <h2>
        How It Works
      </h2>

      <p>
        Enter your loan amount,
        interest rate,
        and loan term.
      </p>

      <h2>
        Benefits
      </h2>

      <p>
        Compare loan scenarios,
        estimate repayment costs,
        and make informed decisions.
      </p>

      <h2>
        Tips
      </h2>

      <p>
        Compare multiple lenders,
        reduce borrowing costs,
        and choose shorter loan terms
        when possible.
      </p>

    </section>
  );
}