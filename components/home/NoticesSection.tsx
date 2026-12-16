"use client";

import { Bell, Calendar } from "lucide-react";

const NOTICES = [
  {
    id: 1,
    title: "Admission Enquiries Open",
    date: "2026-12-15",
    category: "Admission",
    description:
      "Admission enquiries are now open for the academic session 2027-2028. Parents interested in enrolling their children from Nursery to Class VI may submit their enquiries through our admission form.",
  },
  {
    id: 2,
    title: "School Information Session",
    date: "2026-12-10",
    category: "Events",
    description:
      "Join us for an information session to learn more about our academic programmes, teaching methodology and admission process. Contact us to schedule your visit.",
  },
  {
    id: 3,
    title: "Academic Session 2027-2028",
    date: "2026-12-01",
    category: "Academic",
    description:
      "The upcoming academic session 2027-2028 will begin in [Month]. Detailed information regarding the academic calendar will be shared with enrolled families.",
  },
];

export default function NoticesSection() {
  return (
    <section id="notices" className="py-16 lg:py-24 bg-gradient-to-b from-secondary/30 to-white">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Latest Announcements
          </h2>
          <p className="text-lg text-muted-foreground">
            Stay updated with important news and announcements from the school.
          </p>
        </div>

        <div className="max-w-4xl mx-auto space-y-6">
          {NOTICES.map((notice) => (
            <div
              key={notice.id}
              className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow p-6 md:p-8"
            >
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-4">
                <div className="flex items-start gap-3">
                  <div className="h-10 w-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Bell className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-heading text-xl font-bold mb-1">
                      {notice.title}
                    </h3>
                    <div className="inline-block px-3 py-1 bg-accent/10 text-accent text-xs font-semibold rounded-full">
                      {notice.category}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground md:flex-shrink-0">
                  <Calendar className="h-4 w-4" />
                  <span>
                    {new Date(notice.date).toLocaleDateString("en-IN", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </span>
                </div>
              </div>
              <p className="text-muted-foreground leading-relaxed">
                {notice.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-8 text-center">
          <p className="text-sm text-muted-foreground">
            For more information, please{" "}
            <button
              onClick={() => {
                const element = document.querySelector("#contact");
                if (element) element.scrollIntoView({ behavior: "smooth" });
              }}
              className="text-primary hover:underline font-medium"
            >
              contact us
            </button>
          </p>
        </div>
      </div>
    </section>
  );
}
