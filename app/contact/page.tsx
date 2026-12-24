import { pageMetadata } from '@/lib/seo';
import { ArrowUpRight, Check, Leaf } from "lucide-react";
import LocationAddress from "@/components/common/LocationAddress";

const contactFormUrl =
  "https://docs.google.com/forms/d/e/1FAIpQLSdHS8MINF64yEAE09oqSAZ7vngncAxU09GoS33ecNXBUQyeGg/viewform?usp=publish-editor";

const formFields = [
  "お名前",
  "メールアドレス",
  "電話番号",
  "希望コース",
  "お問い合わせ種別",
  "お問い合わせ内容",
];

export const metadata = pageMetadata('/contact', 'お問い合わせ | Bloom English', 'Bloom Englishへのお問い合わせページです。コース内容や無料体験について、Googleフォームよりお気軽にお問い合わせください。');

export default function Contact() {
  return (
    <section aria-labelledby="contact-heading" className="bg-[#FFFDF8] px-4 py-12 sm:px-6 sm:py-20">
      <div className="mx-auto max-w-3xl">
        <div className="text-center">
          <span className="mx-auto mb-5 flex size-14 items-center justify-center rounded-full bg-[#5F8A32]/10 text-[#5F8A32]">
            <Leaf aria-hidden="true" className="size-7" />
          </span>
          <h1 id="contact-heading" className="text-3xl font-bold leading-snug text-[#5F8A32] sm:text-4xl">
            お問い合わせ
          </h1>
          <div className="mx-auto mt-5 h-1 w-12 rounded-full bg-[#F26A1B]" />
          <p className="mt-7 text-base leading-8 text-stone-600 sm:text-lg">
            Bloom Englishへのお問い合わせは、以下のGoogleフォームよりお願いいたします。
            <br />
            内容を確認後、担当者よりご連絡いたします。
          </p>
        </div>

        <section aria-labelledby="contact-fields-heading" className="mt-10 rounded-3xl border border-[#5F8A32]/20 bg-white p-6 sm:mt-12 sm:p-10">
          <h2 id="contact-fields-heading" className="text-xl font-bold text-[#5F8A32]">
            入力内容のご案内
          </h2>
          <p className="mt-3 text-sm leading-7 text-stone-600 sm:text-base">
            Googleフォームでは、以下の内容をご入力いただきます。
          </p>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2">
            {formFields.map((field) => (
              <li key={field} className="flex items-start gap-3 text-base leading-7 text-stone-700">
                <Check aria-hidden="true" className="mt-1 size-5 shrink-0 text-[#5F8A32]" />
                <span>{field}</span>
              </li>
            ))}
          </ul>
        </section>

        <div className="mt-8 text-center">
          <a
            href={contactFormUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-describedby="contact-new-tab"
            className="inline-flex min-h-16 w-full items-center justify-center gap-2 rounded-full bg-[#F26A1B] px-4 py-4 text-base font-bold text-white shadow-md transition hover:bg-[#D9550E] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#5F8A32] sm:w-auto sm:gap-3 sm:px-12 sm:text-lg"
          >
            <span>お問い合わせフォームを開く</span>
            <ArrowUpRight aria-hidden="true" className="size-5 shrink-0" />
          </a>
          <p id="contact-new-tab" className="mt-3 text-sm leading-7 text-stone-500">
            Googleフォームが別タブで開きます。ご入力いただく連絡先・ご相談内容は、日程調整やご相談への対応に使用します。
            <br />
            送信後、担当者よりご連絡いたします。
          </p>
        </div>
        <section aria-labelledby="contact-location-heading" className="mt-10 rounded-3xl border border-[#5F8A32]/20 bg-white p-6 sm:p-10">
          <h2 id="contact-location-heading" className="text-xl font-bold text-[#5F8A32]">
            所在地
          </h2>
          <p className="mt-3 text-sm leading-7 text-stone-600">
            対面でのご相談をご希望の場合は、事前にお問い合わせフォームよりご連絡ください。
          </p>
          <div className="mt-4 text-stone-600">
            <LocationAddress />
          </div>
        </section>
      </div>
    </section>
  );
}
