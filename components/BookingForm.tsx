"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

const schema = z.object({
  course: z.string().min(1, "コースを選択してください"),
  datetime: z.string().min(1, "日時を選択してください"),
  name: z.string().min(1, "名前を入力してください"),
  email: z.string().email("有効なメールアドレスを入力してください"),
});

type FormData = z.infer<typeof schema>;

export default function BookingForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const onSubmit = (data: FormData) => {
    console.log("Booking submitted:", data);
    alert("予約が完了しました。確認メールをお送りします。");
    reset();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="max-w-md mx-auto bg-white p-6 rounded-lg shadow-md">
      <div className="mb-4">
        <label htmlFor="course" className="block text-gray-700 font-semibold mb-2">
          コース選択
        </label>
        <select
          id="course"
          {...register("course")}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="">選択してください</option>
          <option value="beginner">初心者向けコース</option>
          <option value="business">ビジネス英語コース</option>
          <option value="toeic">TOEIC対策コース</option>
          <option value="conversation">会話特化コース</option>
          <option value="kids">子供向けコース</option>
          <option value="advanced">上級者コース</option>
        </select>
        {errors.course && <p className="text-red-500 text-sm mt-1">{errors.course.message}</p>}
      </div>

      <div className="mb-4">
        <label htmlFor="datetime" className="block text-gray-700 font-semibold mb-2">
          希望日時
        </label>
        <input
          id="datetime"
          type="datetime-local"
          {...register("datetime")}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        {errors.datetime && <p className="text-red-500 text-sm mt-1">{errors.datetime.message}</p>}
      </div>

      <div className="mb-4">
        <label htmlFor="name" className="block text-gray-700 font-semibold mb-2">
          お名前
        </label>
        <input
          id="name"
          type="text"
          {...register("name")}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>}
      </div>

      <div className="mb-4">
        <label htmlFor="email" className="block text-gray-700 font-semibold mb-2">
          メールアドレス
        </label>
        <input
          id="email"
          type="email"
          {...register("email")}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>}
      </div>

      <button
        type="submit"
        className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition"
      >
        予約する
      </button>
    </form>
  );
}