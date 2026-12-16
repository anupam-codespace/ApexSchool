import { SCHOOL_CONFIG } from "@/config/school";

export default function AboutSection() {
  return (
    <section id="about" className="py-16 lg:py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div>
            <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
              More Than Education. A Foundation for Life.
            </h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p className="text-lg">
                At <span className="font-semibold text-foreground">{SCHOOL_CONFIG.name}</span>, 
                we believe every child deserves an environment where curiosity is encouraged, 
                learning is meaningful and every achievement is valued.
              </p>
              <p>
                Our aim is to nurture confident, responsible and thoughtful learners through 
                a balanced approach to education. We focus on building strong academic 
                foundations while encouraging creativity, communication and problem-solving skills.
              </p>
              <p>
                From our Early Years programme through Upper Primary, we provide a supportive 
                learning environment where children feel safe to explore, question and grow.
              </p>
              <p>
                With a commitment to individual attention and holistic development, we prepare 
                young minds not just for exams, but for life itself.
              </p>
            </div>
          </div>

          {/* Image */}
          <div className="relative">
            <div className="aspect-[4/3] bg-gradient-to-br from-primary/20 to-accent/20 rounded-2xl overflow-hidden">
              <div className="absolute inset-0 flex items-center justify-center text-muted-foreground">
                <div className="text-center">
                  <p className="text-sm">[Professional School Photo]</p>
                  <p className="text-xs mt-2">Teacher interacting with students</p>
                </div>
              </div>
            </div>
            {/* Decorative element */}
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-accent/20 rounded-2xl -z-10" />
          </div>
        </div>
      </div>
    </section>
  );
}
