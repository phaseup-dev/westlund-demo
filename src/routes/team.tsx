import { createFileRoute } from "@tanstack/react-router";

import teamPhoto from "@/assets/westlund-team.jpg.asset.json";
import { PageIntro, RequestButtons } from "@/components/site/Bits";
import { practice, team } from "@/lib/practice";

const title = "Our team | Westlund Wellness & Care, Kailua-Kona";
const description =
  "Meet Dr. Jaime A. Westlund, Family and Cardiac Nurse Practitioner, and the front and back office team at Westlund Wellness & Care in Kailua-Kona.";

export const Route = createFileRoute("/team")({
  component: TeamPage,
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/team" },
      { name: "twitter:card", content: "summary" },
    ],
    links: [{ rel: "canonical", href: "/team" }],
  }),
});

function TeamPage() {
  return (
    <>
      <PageIntro title="Our team">
        <p>Our team is bound by respect, trust and care for each other.</p>
      </PageIntro>
      <div className="mx-auto mt-10 max-w-6xl px-5">
        <img
          src={teamPhoto.url}
          alt="The three members of the Westlund Wellness & Care team, smiling in blue scrubs on a rocky beach"
          width={694}
          height={454}
          fetchPriority="high"
          className="h-auto w-full max-w-3xl rounded-3xl shadow-soft"
        />
        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {team.map((person) => (
            <section
              key={person.name}
              className="rounded-2xl border bg-card p-7 shadow-soft"
              aria-label={person.name}
            >
              <h2 className="text-2xl font-semibold">{person.name}</h2>
              <p className="mt-2 font-bold text-primary">{person.role}</p>
              <div className="mt-4 space-y-3">
                {person.about.map((line) => (
                  <p key={line}>{line}</p>
                ))}
              </div>
            </section>
          ))}
        </div>
        <p className="mt-10 max-w-2xl text-xl">
          <a href={practice.article} className="text-link" rel="noopener">
            Read the Frontier Nursing University graduate spotlight on Jaime Westlund
          </a>
        </p>
        <div className="mt-10">
          <RequestButtons />
        </div>
      </div>
    </>
  );
}
