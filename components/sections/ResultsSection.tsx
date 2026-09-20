export default function ResultsSection() {
  const results = [
    { number: "1,200+", label: "卒業生数" },
    { number: "85%", label: "目標達成率" },
    { number: "平均+150点", label: "スコアアップ" },
    { number: "4.9/5", label: "満足度" },
  ];

  return (
    <section className="py-16 md:py-20 bg-blue-600 text-white">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">実績・成果</h2>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
          {results.map((result, index) => (
            <div key={index} className="text-center">
              <div className="text-4xl md:text-5xl font-bold mb-2">{result.number}</div>
              <div className="text-blue-100">{result.label}</div>
            </div>
          ))}
        </div>

        <div className="bg-blue-700 rounded-lg p-8">
          <h3 className="text-2xl font-bold mb-4">生徒の成功事例</h3>
          <ul className="space-y-4 text-blue-100">
            <li>✓ 初心者から半年でTOEIC600点を達成</li>
            <li>✓ ビジネス英語コースで昇進・海外赴任実現</li>
            <li>✓ 小学生の時から中学受験に合格</li>
            <li>✓ 大学入試の英語で満点取得</li>
          </ul>
        </div>
      </div>
    </section>
  );
}