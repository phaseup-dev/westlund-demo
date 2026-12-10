import { createFileRoute } from "@tanstack/react-router";
import { Mail, MapPin, Phone } from "lucide-react";

import { HoursList, PageIntro, StatusNotice } from "@/components/site/Bits";
import { clinicJsonLd, practice } from "@/lib/practice";

const title = "Contact, hours and appointments | Westlund Wellness & Care";
const description =
  "Call 808-895-8334 to request an appointment at Westlund Wellness & Care, 77-6399 Nalani Street Ste 105, Kailua-Kona. Open Monday through Thursday, 7:30 am to 4:30 pm.";

export const Route = createFileRoute("/contact")({
  component: ContactPage,
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/contact" },
      { name: "twitter:card", content: "summary" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(clinicJsonLd) }],
  }),
});

const card = "rounded-2xl border bg-card p-7 shadow-soft";

function ContactPage() {
  return (
    <>
      <PageIntro title="Contact and hours">
        <p>Here is how to reach the office, when it is open, and how to request an appointment.</p>
      </PageIntro>

      <div className="mx-auto mt-12 max-w-6xl space-y-5 px-5">
        <section
          id="request"
          aria-labelledby="request-title"
          className="rounded-3xl bg-navy p-8 text-navy-foreground md:p-12 dark:border"
        >
          <h2 id="request-title" className="text-3xl font-semibold md:text-4xl">
            Request an appointment
          </h2>
          <p className="mt-4 max-w-2xl text-xl">
            Call the office during office hours, or send us an email.
          </p>
          <p className="mt-4 font-bold text-gold">{practice.status}</p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a
              href={practice.phoneHref}
              className="inline-flex min-h-14 items-center justify-center gap-2 rounded-full bg-gold px-7 py-3 text-xl font-bold text-navy hover:bg-navy-foreground"
            >
              <Phone className="size-6 shrink-0" aria-hidden="true" />
              Call {practice.phone}
            </a>
            <a
              href={practice.emailHref}
              className="inline-flex min-h-14 items-center justify-center gap-2 rounded-full border-2 border-navy-foreground px-7 py-3 font-bold hover:bg-navy-foreground hover:text-navy"
            >
              <Mail className="size-6 shrink-0" aria-hidden="true" />
              Email the front office
            </a>
          </div>
        </section>

        <div className="grid gap-5 md:grid-cols-2">
          <section aria-labelledby="reach-title" className={card}>
            <h2 id="reach-title" className="text-2xl font-semibold">
              Reach the office
            </h2>
            <dl className="mt-4 space-y-3">
              <div>
                <dt className="font-bold">Phone</dt>
                <dd>
                  <a href={practice.phoneHref} className="text-link">
                    Call {practice.phone}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="font-bold">Fax</dt>
                <dd>{practice.fax}</dd>
              </div>
              <div>
                <dt className="font-bold">Email</dt>
                <dd>
                  <a href={practice.emailHref} className="text-link break-all">
                    {practice.email}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="font-bold">Address</dt>
                <dd>
                  <address className="not-italic">
                    {practice.street}
                    <br />
                    {practice.cityLine}
                  </address>
                  <a href={practice.directions} className="text-link mt-2 inline-flex items-center gap-2" rel="noopener">
                    <MapPin className="size-5 shrink-0" aria-hidden="true" />
                    Get directions to the office
                  </a>
                </dd>
              </div>
            </dl>
          </section>

          <section aria-labelledby="hours-title" className={card}>
            <h2 id="hours-title" className="text-2xl font-semibold">
              Office hours
            </h2>
            <div className="mt-4">
              <HoursList />
            </div>
            <h3 id="holidays" className="mt-8 text-xl font-semibold">
              Holiday closures
            </h3>
            <p className="mt-2">The office is also closed on holidays. In 2026 these include:</p>
            <ul className="mt-2 list-disc space-y-1 pl-6">
              {practice.holidays2026.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
          </section>
        </div>

        <section aria-labelledby="insurance-title" className={card}>
          <h2 id="insurance-title" className="text-2xl font-semibold">
            Insurance
          </h2>
          <p className="mt-3 max-w-3xl">{practice.insurance}</p>
          <p className="mt-2 max-w-3xl">{practice.insuranceNote}</p>
          <div className="mt-6">
            <StatusNotice />
          </div>
        </section>

        <section aria-labelledby="social-title" className={card}>
          <h2 id="social-title" className="text-2xl font-semibold">
            Follow the practice
          </h2>
          <ul className="mt-3 space-y-2">
            <li>
              <a href={practice.instagram} className="text-link" rel="noopener">
                {practice.name} on Instagram
              </a>
            </li>
            <li>
              <a href={practice.facebook} className="text-link" rel="noopener">
                {practice.name} on Facebook
              </a>
            </li>
          </ul>
        </section>
      </div>
    </>
  );
}
