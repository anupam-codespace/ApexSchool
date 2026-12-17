const FACILITIES = [
  {
    emoji: "🏫",
    color: "from-blue-500 to-sky-500",
    title: "Bright & Child-Friendly Classrooms",
    description:
      "Spacious, well-ventilated classrooms designed for joyful, interactive learning from Nursery to Class VI.",
  },
  {
    emoji: "📖",
    color: "from-emerald-500 to-teal-500",
    title: "Library & Reading Corner",
    description:
      "Age-appropriate storybooks and learning resources that nurture reading habits and curiosity early.",
  },
  {
    emoji: "💻",
    color: "from-indigo-500 to-purple-500",
    title: "Digital & Smart Learning",
    description:
      "Guided introduction to age-appropriate educational technology and visual learning tools.",
  },
  {
    emoji: "🎨",
    color: "from-amber-500 to-orange-500",
    title: "Creative Activity Zones",
    description:
      "Dedicated spaces for art, craft, music, and hands-on group activities that build confidence.",
  },
  {
    emoji: "⚽",
    color: "from-rose-500 to-pink-500",
    title: "Sports & Physical Play",
    description:
      "Structured physical activities and outdoor play for healthy growth, coordination, and teamwork.",
  },
  {
    emoji: "🛡️",
    color: "from-cyan-500 to-blue-500",
    title: "Safe & Caring Campus",
    description:
      "A secure, welcoming, and closely supervised environment where every child feels protected.",
  },
];

export default function FacilitiesSection() {
  return (
    <section id="facilities" className="py-16 lg:py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-12 lg:mb-16">
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            School Facilities
          </h2>
          <p className="text-lg text-muted-foreground">
            Designed to give young learners a safe, joyful, and inspiring environment
            every day.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {FACILITIES.map((facility) => (
            <div
              key={facility.title}
              className="group bg-gradient-to-br from-secondary/40 to-white p-6 rounded-2xl border border-slate-100 hover:shadow-lg transition-all duration-300"
            >
              <div
                className={`h-14 w-14 bg-gradient-to-br ${facility.color} rounded-xl flex items-center justify-center text-3xl mb-4 shadow-sm group-hover:scale-110 transition-transform`}
              >
                {facility.emoji}
              </div>
              <h3 className="font-heading text-lg font-bold mb-2 text-foreground">
                {facility.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {facility.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
