"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useState } from "react";

const schema = z.object({
  name: z.string().min(1, "名前を入力してください"),
  email: z.string().email("有効なメールアドレスを入力してください"),
  phone: z.string().min(10, "電話番号を入力してください"),
  grade: z.string().min(1, "学年を選択してください"),
  course: z.string().min(1, "希望コースを選択してください"),
  message: z.string().min(10, "メッセージは10文字以上で入力してください"),
});

type FormData = z.infer<typeof schema>;

export default function ContactForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  const onSubmit = (data: FormData) => {
    console.log("Contact form submitted:", data);
    setIsSubmitted(true);
    reset();
    setTimeout(() => setIsSubmitted(false), 5000);
  };

  return (
    <div className="max-w-2xl mx-auto">
      {isSubmitted && (
        <div className="mb-6 p-4 bg-green-100 border border-green-400 text-green-700 rounded">
          <p className="font-semibold">送信完了！</p>
          <p className="text-sm">お問い合わせありがとうございます。近日中にご連絡いたします。</p>
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="bg-white rounded-lg shadow-md p-8 space-y-6">
        <div>
          <label htmlFor="name" className="block text-gray-700 font-semibold mb-2">
            お名前 <span className="text-red-500">*</span>
          </label>
          <input
            id="name"
            type="text"
            {...register("name")}
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="山田太郎"
          />
          {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label htmlFor="email" className="block text-gray-700 font-semibold mb-2">
              メールアドレス <span className="text-red-500">*</span>
            </label>
            <input
              id="email"
              type="email"
              {...register("email")}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="example@email.com"
            />
            {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>}
          </div>

          <div>
            <label htmlFor="phone" className="block text-gray-700 font-semibold mb-2">
              電話番号 <span className="text-red-500">*</span>
            </label>
            <input
              id="phone"
              type="tel"
              {...register("phone")}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="090-1234-5678"
            />
            {errors.phone && <p className="text-red-500 text-sm mt-1">{errors.phone.message}</p>}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label htmlFor="grade" className="block text-gray-700 font-semibold mb-2">
              学年 <span className="text-red-500">*</span>
            </label>
            <select
              id="grade"
              {...register("grade")}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">選択してください</option>
              <option value="elementary1">小学1年生</option>
              <option value="elementary2">小学2年生</option>
              <option value="elementary3">小学3年生</option>
              <option value="elementary4">小学4年生</option>
              <option value="elementary5">小学5年生</option>
              <option value="elementary6">小学6年生</option>
              <option value="junior1">中学1年生</option>
              <option value="junior2">中学2年生</option>
              <option value="junior3">中学3年生</option>
              <option value="high1">高校1年生</option>
              <option value="high2">高校2年生</option>
              <option value="high3">高校3年生</option>
              <option value="adult">大人</option>
            </select>
            {errors.grade && <p className="text-red-500 text-sm mt-1">{errors.grade.message}</p>}
          </div>

          <div>
            <label htmlFor="course" className="block text-gray-700 font-semibold mb-2">
              希望コース <span className="text-red-500">*</span>
            </label>
            <select
              id="course"
              {...register("course")}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">選択してください</option>
              <option value="beginner">初心者向けコース</option>
              <option value="business">ビジネス英語コース</option>
              <option value="toeic">TOEIC対策コース</option>
              <option value="conversation">会話特化コース</option>
              <option value="kids">子供向けコース</option>
              <option value="advanced">上級者コース</option>
              <option value="other">その他</option>
            </select>
            {errors.course && <p className="text-red-500 text-sm mt-1">{errors.course.message}</p>}
          </div>
        </div>

        <div>
          <label htmlFor="message" className="block text-gray-700 font-semibold mb-2">
            お問い合わせ内容 <span className="text-red-500">*</span>
          </label>
          <textarea
            id="message"
            {...register("message")}
            rows={6}
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="ご質問やお申し込みの詳細をお書きください"
          />
          {errors.message && <p className="text-red-500 text-sm mt-1">{errors.message.message}</p>}
        </div>

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-3 px-4 rounded-md font-semibold hover:bg-blue-700 transition"
        >
          送信する
        </button>
      </form>
    </div>
  );
}