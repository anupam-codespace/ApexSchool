import AdmissionForm from "./AdmissionForm";

export default function AdmissionSection() {
  return (
    <section id="admissions" className="py-16 lg:py-24 bg-gradient-to-b from-secondary/30 to-white">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
              Take the First Step Towards a Brighter Future
            </h2>
            <p className="text-lg text-muted-foreground">
              Interested in joining Apex Public Central School? Share a few details 
              and our admission team will get in touch with you.
            </p>
          </div>

          <AdmissionForm />

          <div className="mt-8 text-center text-sm text-muted-foreground">
            <p>
              Have questions? Call us at{" "}
              <a
                href="tel:+918404068685"
                className="text-primary hover:underline font-medium"
              >
                +91 84040 68685
              </a>{" "}
              or{" "}
              <a
                href="tel:+918876505850"
                className="text-primary hover:underline font-medium"
              >
                +91 88765 05850
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
