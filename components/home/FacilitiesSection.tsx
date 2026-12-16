import { BookOpen, Computer, Palette, Dumbbell, Shield, Users } from "lucide-react";

const FACILITIES = [
  {
    icon: BookOpen,
    title: "Well-Equipped Classrooms",
    description:
      "Bright, spacious and comfortable classrooms designed for effective learning.",
  },
  {
    icon: BookOpen,
    title: "Library & Reading Space",
    description:
      "Age-appropriate books and resources to encourage reading and research skills.",
  },
  {
    icon: Computer,
    title: "Digital Learning",
    description:
      "Introduction to age-appropriate educational technology and digital literacy.",
  },
  {
    icon: Palette,
    title: "Activity Areas",
    description:
      "Dedicated spaces for creative activities, art and hands-on learning experiences.",
  },
  {
    icon: Dumbbell,
    title: "Sports & Physical Activities",
    description:
      "Opportunities for physical development, coordination and teamwork through sports.",
  },
  {
    icon: Shield,
    title: "Safe Learning Environment",
    description:
      "A secure, well-maintained campus with student safety as the top priority.",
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
            Creating an environment that supports learning, growth and development
            at every stage.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {FACILITIES.map((facility) => {
            const Icon = facility.icon;
            return (
              <div
                key={facility.title}
                className="group bg-gradient-to-br from-secondary/50 to-white p-6 rounded-xl hover:shadow-lg transition-all"
              >
                <div className="h-14 w-14 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <Icon className="h-7 w-7 text-white" />
                </div>
                <h3 className="font-heading text-lg font-bold mb-2">
                  {facility.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {facility.description}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mt-12 bg-primary/5 border-l-4 border-primary rounded-lg p-6">
          <p className="text-sm text-muted-foreground">
            <strong className="text-foreground">Note:</strong> The facilities
            listed represent the planned infrastructure. Some facilities may be in
            the development phase. For the most current information, please contact
            the school directly.
          </p>
        </div>
      </div>
    </section>
  );
}
