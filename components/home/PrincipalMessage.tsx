export default function PrincipalMessage() {
  return (
    <section className="py-16 lg:py-24 bg-gradient-to-b from-white to-secondary/30">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-8">
            <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-2">
              A Message from Our Principal
            </h2>
            <div className="h-1 w-24 bg-primary mx-auto" />
          </div>

          <div className="grid lg:grid-cols-5 gap-8 items-start bg-white rounded-2xl shadow-lg p-8 md:p-12">
            {/* Portrait */}
            <div className="lg:col-span-2">
              <div className="aspect-[3/4] bg-gradient-to-br from-primary/10 to-accent/10 rounded-xl overflow-hidden flex items-center justify-center">
                <div className="text-center text-muted-foreground text-sm">
                  <p>[Principal&apos;s Photo]</p>
                  <p className="text-xs mt-2">Professional portrait</p>
                </div>
              </div>
              <div className="mt-4 text-center">
                <p className="font-heading font-bold text-lg">[Principal Name]</p>
                <p className="text-sm text-muted-foreground">Principal</p>
                <p className="text-xs text-muted-foreground mt-1">
                  Apex Public Central School
                </p>
              </div>
            </div>

            {/* Message */}
            <div className="lg:col-span-3 space-y-4 text-muted-foreground leading-relaxed">
              <p className="text-lg font-medium text-foreground">
                Every child&apos;s journey begins with encouragement, understanding and the
                opportunity to explore.
              </p>
              <p>
                At Apex Public Central School, our vision is to create an environment
                where students feel supported, discover their abilities and develop a
                lifelong love for learning.
              </p>
              <p>
                We believe that quality education goes beyond textbooks. It&apos;s about
                nurturing curiosity, building character and helping every child develop
                the confidence to reach their full potential.
              </p>
              <p>
                Our dedicated team of educators is committed to providing personalized
                attention, fostering creativity and creating meaningful learning
                experiences that prepare children for the challenges and opportunities
                ahead.
              </p>
              <p>
                We invite you to join us in this journey of learning, growth and
                discovery.
              </p>
              
              <div className="pt-4">
                <p className="font-medium text-foreground">[Principal Name]</p>
                <p className="text-sm">Principal</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
