import { publishedTestimonials } from "@/data/testimonials";

export default function TestimonialsSection() {
  return (
    <section
      id="voices"
      aria-labelledby="voices-heading"
      className="scroll-mt-28 bg-[#FFFDF8] px-6 py-12 sm:px-8 sm:py-16"
    >
      <div className="mx-auto max-w-5xl">
        <div className="mb-8 text-center sm:mb-10">
          <h2
            id="voices-heading"
            className="text-3xl font-bold text-[#5F8A32] md:text-4xl"
          >
            生徒・保護者の声
          </h2>
          <div
            aria-hidden="true"
            className="mx-auto mt-4 h-1 w-16 rounded-full bg-[#F26A1B]"
          />
        </div>

        <div className="space-y-6">
          {publishedTestimonials.map((testimonial) => (
            <article
              key={testimonial.id}
              aria-labelledby={testimonial.id}
              className="rounded-3xl border border-[#E5E8D9] bg-white p-6 shadow-sm sm:p-10"
            >
              <header className="border-b border-[#E5E8D9] pb-5">
                <p className="mb-2 text-sm font-bold text-[#5F8A32]">
                  回答者
                </p>
                <h3
                  id={testimonial.id}
                  className="text-xl font-bold text-[#5F8A32] sm:text-2xl"
                >
                  {testimonial.respondent}
                </h3>
              </header>
              <div className="mt-6">
                <p className="mb-3 text-sm font-bold text-[#5F8A32]">感想</p>
                <blockquote className="space-y-5 text-base leading-loose text-[#374151] sm:text-[17px]">
                  {testimonial.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </blockquote>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
