import { GraduationCap, Users, Heart, Award, BookOpen, Lightbulb } from "lucide-react";

const FEATURES = [
  {
    icon: GraduationCap,
    title: "Student-Centred Learning",
    description:
      "Every child&apos;s unique learning style and pace is respected and supported.",
  },
  {
    icon: Users,
    title: "Supportive Teaching Environment",
    description:
      "Experienced educators create a warm, encouraging atmosphere for learning.",
  },
  {
    icon: BookOpen,
    title: "Focus on Foundational Education",
    description:
      "Strong academic foundations in literacy, numeracy and critical thinking.",
  },
  {
    icon: Lightbulb,
    title: "Creativity & Critical Thinking",
    description:
      "Encouraging curiosity, problem-solving and innovative thinking.",
  },
  {
    icon: Heart,
    title: "Individual Attention",
    description:
      "Small class sizes ensure personalized guidance for every student.",
  },
  {
    icon: Award,
    title: "Holistic Child Development",
    description:
      "Balanced focus on academics, sports, creativity and social skills.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="py-16 lg:py-24 bg-gradient-to-b from-white to-secondary/30">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-12 lg:mb-16">
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Why Choose Apex Public Central School?
          </h2>
          <p className="text-lg text-muted-foreground">
            A nurturing environment where every child can discover their potential
            and develop a lifelong love for learning.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {FEATURES.map((feature) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="h-12 w-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <Icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-heading text-xl font-bold mb-2">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
