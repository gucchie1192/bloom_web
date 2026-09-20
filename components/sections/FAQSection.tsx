import Accordion from "@/components/ui/Accordion";
import { faqs } from "@/data/faq";

export default function FAQSection() {
  const accordionItems = faqs.map((faq) => ({
    id: faq.id,
    title: faq.question,
    content: faq.answer,
  }));

  return (
    <section id="faq" className="py-16 md:py-20 bg-white">
      <div className="container mx-auto px-4 max-w-2xl">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">よくある質問</h2>
        <p className="text-center text-gray-600 mb-12">ご質問にお答えします</p>
        
        <Accordion items={accordionItems} />
      </div>
    </section>
  );
}