import BookingForm from "@/components/forms/BookingForm";

export const metadata = {
  title: "レッスン予約・無料体験 - English Academy",
  description: "無料体験レッスンの予約はこちらから。",
};

export default function Booking() {
  return (
    <div className="container mx-auto px-4 py-16">
      <h1 className="text-4xl font-bold text-center mb-8">夏期講習・無料体験のご予約</h1>
      <p className="text-lg text-gray-600 text-center mb-12">
        夏期講習や無料体験をご希望の方は、以下のフォームよりご相談ください。内容を確認後、担当者よりご連絡いたします。
      </p>
      <BookingForm />
    </div>
  );
}