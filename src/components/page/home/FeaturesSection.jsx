// src/components/home/FeaturesSection.jsx
export default function FeaturesSection() {
  const features = [
    {
      title: '96% Client Satisfaction',
      desc: 'Our Members Love Their Results And Experience.'
    },
    {
      title: '+5 Years Of Experience',
      desc: 'Trust In Our Proven Track Record Of Transforming.'
    },
    {
      title: '+800 Active Members',
      desc: 'Join Our Thriving Fitness Community.'
    },
    {
      title: 'Tập online hoặc trực tiếp',
      desc: 'Linh hoạt theo nhu cầu & lịch làm việc.'
    }
  ]

  return (
    <section className="py-20 bg-gradient-to-b from-white to-orange-50/20">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
          Why choose FITNESSEASY?
        </h2>

        <div className="grid md:grid-cols-4 gap-6">
          {features.map((f, i) => (
            <div
              key={i}
              className="p-6 rounded-2xl bg-white shadow hover:shadow-lg transition"
            >
              <h3 className="font-semibold text-lg mb-2">{f.title}</h3>
              <p className="text-gray-600">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
