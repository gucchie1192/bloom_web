import ContactForm from "@/components/forms/ContactForm";

export const metadata = {
  title: "お問い合わせ - English Academy",
  description: "ご質問やお申し込みはこちらからお願いします。",
};

export default function Contact() {
  return (
    <div className="container mx-auto px-4 py-16">
      <h1 className="text-4xl font-bold text-center mb-8">お問い合わせ</h1>
      <p className="text-lg text-gray-600 text-center mb-12">
        ご質問やお申し込みは以下のフォームからお送りください。
      </p>
      <ContactForm />
    </div>
  );
}