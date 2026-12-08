const questions = [
  {
    question: 'Are your smartphones brand new and authentic?',
    answer: 'Yes! Every phone we sell is 100% brand new, sealed, and comes with an official manufacturer warranty.',
  },
  {
    question: 'How long does delivery take?',
    answer: 'Standard delivery takes 2–4 business days. Express delivery is available for 24-hour shipment.',
  },
  {
    question: 'Can I get help choosing a phone?',
    answer: 'Yes, we offer flexible 3, 6, and 12-month installment plans on selected smartphones.',
  },
];

export default function Faq() {
  return (
    <section className="bg-white py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <h2 className="mb-8 text-center text-3xl font-bold text-gray-900">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {questions.map(({ question, answer }) => (
            <details key={question} className="rounded-xl border border-gray-200 bg-white p-5">
              <summary className="cursor-pointer font-semibold text-gray-900">{question}</summary>
              <p className="mt-3 text-gray-600">{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
