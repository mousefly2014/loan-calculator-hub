interface FAQItem {
  question: string;
  answer: string;
}

interface Props {
  faqs: FAQItem[];
}

export default function FAQSection({
  faqs,
}: Props) {
  return (
    <section className="mt-20">

      <h2 className="text-3xl font-bold mb-8">
        Frequently Asked Questions
      </h2>

      <div className="space-y-6">

        {faqs.map((faq) => (
          <div
            key={faq.question}
            className="border rounded-xl p-6"
          >
            <h3 className="font-semibold">
              {faq.question}
            </h3>

            <p className="mt-3 text-gray-600">
              {faq.answer}
            </p>
          </div>
        ))}

      </div>

    </section>
  );
}