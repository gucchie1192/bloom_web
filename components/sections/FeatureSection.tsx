export default function FeatureSection() {
  const features = [
    {
      icon: "👨‍🏫",
      title: "経験豊富な講師",
      description: "海外の教授経験を持つネイティブ講師が、分かりやすく丁寧に指導。",
    },
    {
      icon: "📚",
      title: "最新の教材",
      description: "国際標準に対応した教材を使用し、実践的な英語を習得できます。",
    },
    {
      icon: "💻",
      title: "オンライン対応",
      description: "自宅からでも気軽にレッスンが受けられます。忙しい方にぴったり。",
    },
    {
      icon: "🎓",
      title: "資格対応",
      description: "英検、IELTSなど、目的に合わせた資格対策に対応。現在のレベルと目標に応じて、無理のない学習計画を提案します。",
    },
    {
      icon: "🎯",
      title: "個別対応",
      description: "各生徒のレベルに合わせたカリキュラムで、確実なステップアップ。",
    },
    {
      icon: "🏆",
      title: "充実したサポート",
      description: "レッスン外でも質問可能。学習を全面的にサポートします。",
    },
  ];

  return (
    <section className="py-16 md:py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">当塾の特徴</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="bg-white p-8 rounded-lg shadow-md text-center hover:shadow-lg transition">
              <div className="text-5xl mb-4">{feature.icon}</div>
              <h3 className="text-xl font-semibold mb-3 text-gray-800">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}