import { SCHOOL_CONFIG } from "@/config/school";

const ACADEMIC_PROGRAMMES = [
  {
    stage: "Early Years Foundation",
    classes: ["Nursery", "LKG", "UKG"],
    emoji: "🧸",
    accentColor: "border-amber-400 bg-amber-50/60",
    description:
      "Joyful play-based learning that sparks curiosity, builds early language and numeracy, and helps little ones love coming to school.",
    focus: [
      "Phonics & Storytelling",
      "Hands-on Number Play",
      "Art, Music & Movement",
      "Social & Motor Skills",
    ],
  },
  {
    stage: "Primary School",
    classes: ["Class I", "Class II", "Class III", "Class IV", "Class V"],
    emoji: "📖",
    accentColor: "border-sky-400 bg-sky-50/60",
    description:
      "Strong foundational skills in reading, writing, mathematics, and environmental awareness with caring individual attention.",
    focus: [
      "Fluent Reading & Writing",
      "Conceptual Mathematics",
      "Science & Nature Discovery",
      "Confident Communication",
    ],
  },
  {
    stage: "Upper Primary",
    classes: ["Class VI"],
    emoji: "🚀",
    accentColor: "border-emerald-400 bg-emerald-50/60",
    description:
      "Deepening analytical thinking, subject mastery, and independent problem-solving to prepare students for higher classes.",
    focus: [
      "Subject-Based Mastery",
      "Logical & Critical Thinking",
      "Project & Lab Activities",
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
            Thoughtfully designed stages from Nursery to Class VI, nurturing every child&apos;s
            curiosity, confidence, and love for learning.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {ACADEMIC_PROGRAMMES.map((programme) => (
            <div
              key={programme.stage}
              className={`rounded-2xl border-t-4 ${programme.accentColor} p-7 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between`}
            >
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-4xl">{programme.emoji}</span>
                  <div>
                    <h3 className="font-heading text-xl font-bold text-foreground">
                      {programme.stage}
                    </h3>
                    <p className="text-sm font-semibold text-primary">
                      {programme.classes.join(" • ")}
                    </p>
                  </div>
                </div>
                <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                  {programme.description}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-2.5 pt-4 border-t border-slate-200/70">
                {programme.focus.map((item) => (
                  <div key={item} className="flex items-center gap-2.5">
                    <span className="h-2 w-2 bg-accent rounded-full flex-shrink-0" />
                    <span className="text-sm font-medium text-foreground">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Capacity Information */}
        <div className="mt-14 bg-gradient-to-r from-primary to-accent rounded-2xl p-8 md:p-10 text-white text-center shadow-lg">
          <h3 className="font-heading text-2xl md:text-3xl font-bold mb-3">
            Limited Seats. Unlimited Possibilities.
          </h3>
          <p className="text-base md:text-lg text-white/90 max-w-2xl mx-auto mb-4">
            Every class from Nursery to Class VI has a focused capacity of{" "}
            <span className="font-bold underline decoration-white/60">
              {SCHOOL_CONFIG.classCapacity} students
            </span>{" "}
            so each child receives personal care and guidance.
          </p>
          <p className="text-sm text-white/80">
            9 Classes (Nursery – Class VI) • {SCHOOL_CONFIG.classCapacity} Seats per Class •{" "}
            {SCHOOL_CONFIG.classCapacity * SCHOOL_CONFIG.classes.length} Total Planned Capacity
          </p>
        </div>
      </div>
    </section>
  );
}
