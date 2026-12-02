// Questions and answers printed in full (no accordion), for pages whose FAQ is
// part of the content: every answer is on the page for readers, search and AI
// answer engines alike. Pair it with faqSchema() from lib/seo.
export default function FaqList({ faqs }: { faqs: { question: string; answer: string }[] }) {
  return (
    <div className="divide-y divide-gray-200">
      {faqs.map((faq) => (
        <div key={faq.question} className="py-6">
          <h3 className="text-lg font-semibold leading-snug text-grape">{faq.question}</h3>
          <p className="mt-2 text-base leading-relaxed text-gray-600">{faq.answer}</p>
        </div>
      ))}
    </div>
  );
}
