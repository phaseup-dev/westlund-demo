import { createFileRoute, Link } from "@tanstack/react-router";
import { CalendarCheck, Clock, Phone } from "lucide-react";

import teamPhoto from "@/assets/westlund-team.jpg.asset.json";
import { FaqList, HoursList, RequestButtons, ServiceList, StatusNotice } from "@/components/site/Bits";
import {
  cardiologyServices,
  clinicJsonLd,
  faqJsonLd,
  practice,
  primaryCareServices,
} from "@/lib/practice";

const title = "Westlund Wellness & Care | Primary care and cardiology in Kailua-Kona";
const description =
  "Primary care and cardiology in Kailua-Kona, Hawaii, led by Dr. Jaime A. Westlund. Find the office phone, hours and how to request an appointment.";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  component: Index,
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [
      { type: "application/ld+json", children: JSON.stringify(clinicJsonLd) },
      { type: "application/ld+json", children: JSON.stringify(faqJsonLd) },
    ],
  }),
});

const card = "rounded-2xl border bg-card p-7 shadow-soft";

function Index() {
  return (
    <>
      <section className="mx-auto grid max-w-6xl items-center gap-10 px-5 pt-10 md:pt-16 lg:grid-cols-2">
        <div>
          <p className="font-bold uppercase tracking-widest text-primary">Kailua-Kona, Hawaii</p>
          <h1 className="mt-3 text-4xl font-semibold sm:text-5xl lg:text-6xl">
            Primary care and cardiology in Kailua-Kona
          </h1>
          <p className="mt-5 text-xl text-muted-foreground">
            {practice.name} is led by Dr. Jaime A. Westlund, a Family and Cardiac Nurse
            Practitioner. We have served the Kona community since 2019.
          </p>
          <div className="mt-6">
            <StatusNotice />
          </div>
          <div className="mt-6">
            <RequestButtons />
          </div>
        </div>
        <img
          src={teamPhoto.url}
          alt="The three members of the Westlund Wellness & Care team, smiling in blue scrubs on a rocky beach"
          width={694}
          height={454}
          fetchPriority="high"
          className="h-auto w-full rounded-3xl shadow-soft"
        />
      </section>

      <section aria-labelledby="quick" className="mx-auto mt-16 max-w-6xl px-5">
        <h2 id="quick" className="sr-only">
          Phone, hours and appointments
        </h2>
        <div className="grid gap-5 md:grid-cols-3">
          <div className={card}>
            <Phone className="size-8 text-primary" aria-hidden="true" />
            <h3 className="mt-4 text-2xl font-semibold">Reach the office</h3>
            <p className="mt-3">
              <a href={practice.phoneHref} className="text-link text-xl">
                Call {practice.phone}
              </a>
            </p>
            <p className="mt-2">Fax {practice.fax}</p>
            <p className="mt-2">
              <a href={practice.emailHref} className="text-link break-all">
                {practice.email}
              </a>
            </p>
            <address className="mt-4 not-italic">
              {practice.street}
              <br />
              {practice.cityLine}
            </address>
          </div>
          <div className={card}>
            <Clock className="size-8 text-primary" aria-hidden="true" />
            <h3 className="mt-4 text-2xl font-semibold">Office hours</h3>
            <div className="mt-3">
              <HoursList />
            </div>
            <p className="mt-4">
              <Link to="/contact" hash="holidays" className="text-link">
                See holiday closures
              </Link>
            </p>
          </div>
          <div className={card}>
            <CalendarCheck className="size-8 text-primary" aria-hidden="true" />
            <h3 className="mt-4 text-2xl font-semibold">Request an appointment</h3>
            <p className="mt-3">Call the office during office hours, or send us an email.</p>
            <p className="mt-3 font-bold">{practice.status}</p>
            <p className="mt-4">
              <Link to="/contact" hash="request" className="text-link">
                How to request an appointment
              </Link>
            </p>
          </div>
        </div>
      </section>

      <section aria-labelledby="care" className="mx-auto mt-20 max-w-6xl px-5">
        <h2 id="care" className="text-3xl font-semibold md:text-4xl">
          Care we offer
        </h2>
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          <div className={card}>
            <h3 className="text-2xl font-semibold">Primary care</h3>
            <ServiceList items={primaryCareServices.slice(0, 5)} />
            <p className="mt-6">
              <Link to="/services" hash="primary-care" className="text-link">
                See all primary care services
              </Link>
            </p>
          </div>
          <div className={card}>
            <h3 className="text-2xl font-semibold">Cardiology</h3>
            <ServiceList items={cardiologyServices.slice(0, 5)} />
            <p className="mt-6">
              <Link to="/services" hash="cardiology" className="text-link">
                See all cardiology services
              </Link>
            </p>
          </div>
        </div>
        <p className="mt-6 rounded-2xl bg-secondary p-6 text-xl text-secondary-foreground">
          We offer home visits for homebound patients in Kona.
        </p>
      </section>

      <section aria-labelledby="insurance" className="mx-auto mt-20 max-w-6xl px-5">
        <div className="rounded-3xl bg-navy p-8 text-navy-foreground md:p-12 dark:border">
          <h2 id="insurance" className="text-3xl font-semibold md:text-4xl">
            Insurance
          </h2>
          <p className="mt-5 max-w-3xl text-xl">{practice.insurance}</p>
          <p className="mt-3 max-w-3xl text-xl">{practice.insuranceNote}</p>
        </div>
      </section>

      <section aria-labelledby="faq" className="mx-auto mt-20 max-w-6xl px-5">
        <h2 id="faq" className="text-3xl font-semibold md:text-4xl">
          Common questions
        </h2>
        <FaqList />
        <div className="mt-10">
          <RequestButtons />
        </div>
      </section>
    </>
  );
}
