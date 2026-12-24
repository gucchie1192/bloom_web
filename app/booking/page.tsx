import { pageMetadata } from '@/lib/seo';
import { ArrowUpRight, Check, Leaf } from "lucide-react";

const bookingFormUrl =
  "https://docs.google.com/forms/d/e/1FAIpQLSeGChpkBq7CFgVw8mbWj5Y4oDV6Z76k_DB3n-O26gcqCUGS2A/viewform?usp=header";

const formFields = [
  "お名前",
  "メールアドレス",
  "電話番号",
  "第一希望日時",
  "第二希望日時",
  "第三希望日時",
  "お問い合わせ内容・ご相談内容",
];

export const metadata = pageMetadata('/booking', '無料体験のご予約 - Bloom English', '無料体験をご希望の方は、以下のGoogleフォームよりお申し込みください。内容を確認後、担当者よりご連絡いたします。');

export default function Booking() {
  return (
    <section aria-labelledby="booking-heading" className="bg-[#FFFDF8] px-4 py-12 sm:px-6 sm:py-20">
      <div className="mx-auto max-w-3xl">
        <div className="text-center">
          <span className="mx-auto mb-5 flex size-14 items-center justify-center rounded-full bg-[#5F8A32]/10 text-[#5F8A32]">
            <Leaf aria-hidden="true" className="size-7" />
          </span>
          <h1 id="booking-heading" className="text-3xl font-bold leading-snug text-[#5F8A32] sm:text-4xl">
            無料体験のご予約
          </h1>
          <div className="mx-auto mt-5 h-1 w-12 rounded-full bg-[#F26A1B]" />
          <p className="mt-7 text-base leading-8 text-stone-600 sm:text-lg">
            無料体験をご希望の方は、以下のGoogleフォームよりお申し込みください。
            <br />
            内容を確認後、担当者よりご連絡いたします。
          </p>
          <a
            href={bookingFormUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-describedby="booking-new-tab"
            className="mt-8 inline-flex min-h-16 w-full items-center justify-center gap-3 rounded-full bg-[#F26A1B] px-6 py-4 text-lg font-bold text-white shadow-md transition hover:bg-[#D9550E] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#5F8A32] sm:w-auto sm:px-12"
          >
            予約フォームを開く
            <ArrowUpRight aria-hidden="true" className="size-5 shrink-0" />
          </a>
          <p id="booking-new-tab" className="mt-3 text-sm text-stone-500">
            Googleフォームが別タブで開きます。ご入力いただく連絡先・ご相談内容は、日程調整やご相談への対応に使用します。
          </p>
        </div>

        <section aria-labelledby="booking-fields-heading" className="mt-10 rounded-3xl border border-[#5F8A32]/20 bg-white p-6 sm:mt-12 sm:p-10">
          <h2 id="booking-fields-heading" className="text-xl font-bold text-[#5F8A32]">
            お申し込み内容のご案内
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
      </div>
    </section>
  );
}
