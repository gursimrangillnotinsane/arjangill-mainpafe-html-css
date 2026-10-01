import Link from "next/link";
import { PhoneCall } from "lucide-react";
import { site } from "@/lib/site";

export default function RootNotFound() {
  return (
    <div className="flex min-h-svh flex-col items-center justify-center px-6 text-center">
      <p className="text-sm font-semibold uppercase tracking-widest text-brand-600">404</p>
      <h1 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-fg sm:text-4xl">
        Page not found
      </h1>
      <p className="mt-4 max-w-md text-lg text-subtle">
        The page you were looking for does not exist. You can still call us or head back home.
      </p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Link href="/" className="btn btn-primary">
          Go to home
        </Link>
        <a href={`tel:${site.contacts[0].phoneRaw}`} className="btn btn-ghost">
          <PhoneCall className="h-5 w-5 text-brand-600" aria-hidden />
          {site.contacts[0].phone}
        </a>
      </div>
    </div>
  );
}
