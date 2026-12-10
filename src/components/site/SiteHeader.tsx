import { Link } from "@tanstack/react-router";
import { CalendarCheck } from "lucide-react";
import { useEffect, useRef } from "react";

import emblem from "@/assets/westlund-emblem.png.asset.json";
import { practice } from "@/lib/practice";
import { ThemeToggle } from "./ThemeToggle";

const navLink =
  "inline-flex min-h-11 items-center rounded-md px-3 font-bold text-foreground underline-offset-8 decoration-2 hover:underline data-[status=active]:underline data-[status=active]:decoration-sunset data-[status=active]:decoration-4";

export function SiteHeader() {
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;
    const updateHeight = () => {
      document.documentElement.style.setProperty("--site-header-height", `${header.offsetHeight}px`);
    };
    updateHeight();
    const observer = new ResizeObserver(updateHeight);
    observer.observe(header);
    return () => observer.disconnect();
  }, []);

  return (
    <header ref={headerRef} className="sticky top-0 z-40 border-b bg-background shadow-soft">
      <div className="sunset-bar h-2" aria-hidden="true" />
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-5 py-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex min-w-0 items-center justify-between gap-3 lg:flex-1">
        <Link to="/" className="flex min-w-0 items-center gap-3 rounded-lg" aria-label={`${practice.name}, home`}>
          <img
            src={emblem.url}
            alt=""
            width={56}
            height={56}
            className="size-14 shrink-0 rounded-xl"
          />
          <span className="min-w-0">
            <span className="block font-display text-xl font-semibold leading-tight">
              {practice.name}
            </span>
            <span className="hidden text-sm text-muted-foreground sm:block">
              Primary care and cardiology in Kailua-Kona
            </span>
          </span>
        </Link>
        <ThemeToggle />
        </div>
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between lg:justify-end lg:gap-4">
          <nav aria-label="Main" className="-mx-3 flex flex-wrap items-center gap-x-1">
            <Link to="/" className={navLink} activeOptions={{ exact: true }}>
              Home
            </Link>
            <Link to="/services" className={navLink}>
              Services
            </Link>
            <Link to="/team" className={navLink}>
              Our team
            </Link>
            <Link to="/contact" className={navLink}>
              Contact and hours
            </Link>
          </nav>
          <Link to="/contact" hash="request" className="btn-primary hidden md:inline-flex">
            <CalendarCheck className="size-5 shrink-0" aria-hidden="true" />
            Request an appointment
          </Link>
        </div>
      </div>
    </header>
  );
}

export function MobileRequestBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t bg-background p-3 md:hidden">
      <Link to="/contact" hash="request" className="btn-primary w-full">
        <CalendarCheck className="size-5 shrink-0" aria-hidden="true" />
        Request an appointment
      </Link>
    </div>
  );
}
