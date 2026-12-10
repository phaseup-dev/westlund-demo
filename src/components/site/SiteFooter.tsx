import { Link } from "@tanstack/react-router";

import logo from "@/assets/westlund-logo.png.asset.json";
import { practice } from "@/lib/practice";

const footLink =
  "inline-flex min-h-11 items-center font-bold underline underline-offset-4 decoration-2 hover:decoration-4";

export function SiteFooter() {
  return (
    <footer className="mt-20 bg-navy pb-24 text-navy-foreground md:pb-0 dark:border-t">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-[auto_1fr_1fr]">
        <img
          src={logo.url}
          alt={`${practice.name} icon: a sunset over ocean waves with palm trees and flowers`}
          width={519}
          height={450}
          loading="lazy"
          className="h-auto w-48"
        />
        <div>
          <h2 className="text-xl font-semibold">Reach the office</h2>
          <address className="mt-3 not-italic">
            {practice.street}
            <br />
            {practice.cityLine}
          </address>
          <p className="mt-3">
            <a href={practice.phoneHref} className={footLink}>
              Call {practice.phone}
            </a>
            <br />
            Fax {practice.fax}
            <br />
            <a href={practice.emailHref} className={`${footLink} break-all`}>
              {practice.email}
            </a>
          </p>
        </div>
        <div>
          <h2 className="text-xl font-semibold">Office hours</h2>
          <p className="mt-3">
            {practice.hoursOpen.days}
            <br />
            {practice.hoursOpen.time}
          </p>
          <p className="mt-3">
            {practice.hoursClosed.days}
            <br />
            {practice.hoursClosed.time}
          </p>
          <ul className="mt-4">
            <li>
              <a href={practice.instagram} className={footLink} rel="noopener">
                {practice.name} on Instagram
              </a>
            </li>
            <li>
              <a href={practice.facebook} className={footLink} rel="noopener">
                {practice.name} on Facebook
              </a>
            </li>
            <li>
              <Link to="/contact" hash="request" className={footLink}>
                Request an appointment
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
