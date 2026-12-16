import { SCHOOL_CONFIG } from "@/config/school";

const ACADEMIC_PROGRAMMES = [
  {
    category: "Early Years",
    classes: ["Nursery", "LKG", "UKG"],
    description:
      "Foundational learning through play-based activities, language development, early numeracy, creativity and social interaction.",
    focus: [
      "Language & Communication",
      "Early Numeracy Skills",
      "Creative Expression",
      "Social & Emotional Development",
    ],
  },
  {
    category: "Primary Education",
    classes: ["Class I", "Class II", "Class III", "Class IV", "Class V"],
    description:
      "Building essential academic skills in reading, writing, mathematics, environmental awareness and creative exploration.",
    focus: [
      "Reading & Writing",
      "Mathematical Understanding",
      "Environmental Awareness",
      "Independent Learning",
    ],
  },
  {
    category: "Upper Primary",
    classes: ["Class VI"],
    description:
      "Developing conceptual understanding, analytical thinking and subject-based learning to prepare for secondary education.",
    focus: [
      "Conceptual Understanding",
      "Analytical Thinking",
      "Subject-Based Learning",
      "Academic Confidence",
    ],
  },
];

export default function AcademicProgrammes() {
  return (
    <section id="academics" className="py-16 lg:py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-12 lg:mb-16">
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Our Academic Programmes
          </h2>
          <p className="text-lg text-muted-foreground">
            Comprehensive education from Nursery to Class VI, designed to build 
            strong foundations and foster lifelong learning.
          </p>
        </div>

        <div className="space-y-12">
          {ACADEMIC_PROGRAMMES.map((programme, index) => (
            <div
              key={programme.category}
              className={`grid lg:grid-cols-5 gap-8 items-start ${
                index % 2 === 1 ? "lg:flex-row-reverse" : ""
              }`}
            >
              {/* Content */}
              <div className="lg:col-span-3">
                <div className="inline-block px-4 py-1 bg-primary/10 text-primary text-sm font-semibold rounded-full mb-4">
                  {programme.category}
                </div>
                <h3 className="font-heading text-2xl font-bold mb-3">
                  {programme.classes.join(", ")}
                </h3>
                <p className="text-muted-foreground mb-6">
                  {programme.description}
                </p>
                <div className="grid sm:grid-cols-2 gap-3">
                  {programme.focus.map((item) => (
                    <div
                      key={item}
                      className="flex items-start gap-2"
                    >
                      <div className="h-1.5 w-1.5 bg-accent rounded-full mt-2 flex-shrink-0" />
                      <span className="text-sm">{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Visual */}
              <div className="lg:col-span-2">
                <div className="aspect-[4/3] bg-gradient-to-br from-secondary to-accent/10 rounded-xl flex items-center justify-center">
                  <div className="text-center text-muted-foreground text-sm">
                    <p>[{programme.category} Visual]</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Capacity Information */}
        <div className="mt-16 bg-gradient-to-r from-primary/5 to-accent/5 rounded-2xl p-8 md:p-12 text-center">
          <h3 className="font-heading text-2xl md:text-3xl font-bold mb-4">
            Limited Seats. Unlimited Possibilities.
          </h3>
          <p className="text-lg text-muted-foreground mb-2">
            Each class has a planned capacity of <span className="font-bold text-foreground">{SCHOOL_CONFIG.classCapacity} students</span> to 
            support a focused learning environment.
          </p>
          <p className="text-sm text-muted-foreground">
            Total capacity across all classes: {SCHOOL_CONFIG.classCapacity * SCHOOL_CONFIG.classes.length} students
          </p>
        </div>
      </div>
    </section>
  );
}
