import { Link } from "@tanstack/react-router";
import { CalendarCheck, Check, HeartPulse, Phone } from "lucide-react";
import type { ReactNode } from "react";

import { faqs, practice } from "@/lib/practice";

export function StatusNotice() {
  return (
    <p className="inline-flex items-center gap-3 rounded-xl border-2 border-primary bg-accent px-4 py-3 font-bold text-accent-foreground">
      <HeartPulse className="size-6 shrink-0" aria-hidden="true" />
      {practice.status}
    </p>
  );
}

export function RequestButtons() {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
      <Link to="/contact" hash="request" className="btn-primary">
        <CalendarCheck className="size-5 shrink-0" aria-hidden="true" />
        Request an appointment
      </Link>
      <a href={practice.phoneHref} className="btn-outline">
        <Phone className="size-5 shrink-0" aria-hidden="true" />
        Call {practice.phone}
      </a>
    </div>
  );
}

export function PageIntro({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="mx-auto max-w-6xl px-5 pt-12 md:pt-16">
      <h1 className="max-w-3xl text-4xl font-semibold md:text-5xl">{title}</h1>
      <div className="mt-5 max-w-2xl space-y-4 text-xl text-muted-foreground">{children}</div>
    </div>
  );
}

export function ServiceList({ items }: { items: readonly string[] }) {
  return (
    <ul className="mt-6 space-y-3">
      {items.map((item) => (
        <li key={item} className="grid grid-cols-[auto_minmax(0,1fr)] gap-3">
          <Check className="mt-1 size-5 shrink-0 text-primary" aria-hidden="true" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export function HoursList() {
  return (
    <dl className="space-y-3">
      <div>
        <dt className="font-bold">{practice.hoursOpen.days}</dt>
        <dd>{practice.hoursOpen.time}</dd>
      </div>
      <div>
        <dt className="font-bold">{practice.hoursClosed.days}</dt>
        <dd>{practice.hoursClosed.time}</dd>
      </div>
    </dl>
  );
}

export function FaqList() {
  return (
    <dl className="mt-8 grid gap-5 md:grid-cols-2">
      {faqs.map((f) => (
        <div key={f.question} className="rounded-2xl border bg-card p-6">
          <dt className="font-display text-xl font-semibold">{f.question}</dt>
          <dd className="mt-2 break-words text-muted-foreground">{f.answer}</dd>
        </div>
      ))}
    </dl>
  );
}
