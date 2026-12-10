import { createFileRoute } from "@tanstack/react-router";

import { PageIntro, RequestButtons, ServiceList, StatusNotice } from "@/components/site/Bits";
import { cardiologyServices, primaryCareServices } from "@/lib/practice";

const title = "Primary care and cardiology services | Westlund Wellness & Care";
const description =
  "See the primary care and cardiology services at Westlund Wellness & Care in Kailua-Kona, including EKG, Holter monitoring and home visits for homebound patients.";

export const Route = createFileRoute("/services")({
  component: ServicesPage,
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/services" },
      { name: "twitter:card", content: "summary" },
    ],
    links: [{ rel: "canonical", href: "/services" }],
  }),
});

function ServicesPage() {
  return (
    <>
      <PageIntro title="Our services">
        <p>We offer primary care and cardiology in Kailua-Kona.</p>
        <StatusNotice />
      </PageIntro>
      <div className="mx-auto mt-12 grid max-w-6xl gap-5 px-5 md:grid-cols-2">
        <section
          id="primary-care"
          aria-labelledby="primary-care-title"
          className="rounded-2xl border bg-card p-7 shadow-soft"
        >
          <h2 id="primary-care-title" className="text-3xl font-semibold">
            Primary care
          </h2>
          <ServiceList items={primaryCareServices} />
        </section>
        <section
          id="cardiology"
          aria-labelledby="cardiology-title"
          className="rounded-2xl border bg-card p-7 shadow-soft"
        >
          <h2 id="cardiology-title" className="text-3xl font-semibold">
            Cardiology
          </h2>
          <ServiceList items={cardiologyServices} />
        </section>
      </div>
      <div className="mx-auto mt-12 max-w-6xl px-5">
        <RequestButtons />
      </div>
    </>
  );
}
