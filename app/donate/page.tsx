import Image from "next/image";
import Link from "next/link";
import { AlertTriangle } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";

const supporters = [
  {
    name: "Province of British Columbia",
    file: "/donate/province-bc.png",
    category: "Government",
  },
  {
    name: "Town of Ladysmith, BC",
    file: "/donate/town-ladysmith.png",
    category: "Government",
  },
  {
    name: "Cowichan Valley Regional District",
    file: "/donate/cowichan-valley-regional-district.png",
    category: "Government",
  },
  {
    name: "David Stalker Excavation",
    file: "/donate/david-stalker-excavation.jpg",
    category: "Corporate",
  },
  {
    name: "Rotary Club of Chemainus",
    file: "/donate/rotary-chemainus.jpg",
    category: "Service Club",
  },
  {
    name: "Ladysmith Health Care Auxiliary",
    file: "/donate/ladysmith-health-care-auxiliary.jpg",
    category: "Service Club",
  },
  {
    name: "Royal Canadian Legion Branch #171 Ladysmith and Branch #191 Chemainus",
    file: "/donate/royal-canadian-legion.jpg",
    category: "Service Club",
  },
  {
    name: "Fraternal Order of Eagles Aeries #2101 of Ladysmith, BC",
    file: "/donate/fraternal-order-eagles.gif",
    category: "Service Club",
  },
  {
    name: "Ladysmith Lions Club",
    file: "/donate/ladysmith-lions-club.png",
    category: "Service Club",
  },
] as const;

export default function DonatePage() {
  const supportersByCategory = {
    Government: supporters.filter((s) => s.category === "Government"),
    Corporate: supporters.filter((s) => s.category === "Corporate"),
    "Service Club": supporters.filter((s) => s.category === "Service Club"),
  };

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_right,rgba(247,209,164,0.42),transparent_45%),linear-gradient(180deg,#fbf8f2_0%,#f2ede2_100%)] text-zinc-900">
      <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        {/* Hero Section */}
        <section className="rounded-3xl border border-zinc-200/80 bg-white/85 p-7 shadow-xl shadow-amber-200/30 sm:p-10">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-zinc-500">
            Donate to LSAR
          </p>
          <h1 className="mt-3 max-w-3xl text-4xl font-black tracking-tight sm:text-5xl">
            Your support shows up in the field.
          </h1>
          <p className="mt-4 max-w-2xl text-pretty text-lg leading-relaxed text-zinc-700">
            We&apos;re 35 volunteers. We don&apos;t get paid. Your donations fund
            the training, equipment, and vehicle maintenance that keep us ready to
            respond at 2 AM on a Tuesday.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href="tel:2507341897" className={cn(buttonVariants({ size: "lg" }))}>
              Call to donate: (250) 734-1897
            </a>
            <Link
              href="/"
              className={cn(buttonVariants({ variant: "outline", size: "lg" }))}
            >
              Back to Home
            </Link>
          </div>
        </section>

        {/* How to Donate */}
        <section className="mt-8">
          <Card className="border-zinc-200/80 bg-white/80">
            <CardHeader>
              <CardTitle>How to donate</CardTitle>
              <CardDescription>
                We accept cash and equipment donations.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4 text-sm text-zinc-700">
              <div>
                <p className="font-semibold text-zinc-900">Mailing address:</p>
                <p className="mt-1">
                  Ladysmith Search and Rescue
                  <br />
                  P.O. Box 1808
                  <br />
                  Ladysmith, BC, Canada V9G 1B4
                </p>
              </div>
              <div>
                <p className="font-semibold text-zinc-900">Phone:</p>
                <p className="mt-1">
                  <a
                    href="tel:2507341897"
                    className="text-zinc-900 underline hover:text-zinc-700"
                  >
                    (250) 734-1897
                  </a>
                </p>
              </div>
              <div>
                <p className="font-semibold text-zinc-900">What we accept:</p>
                <p className="mt-1">Cash and equipment donations.</p>
              </div>
              <div>
                <p className="font-semibold text-zinc-900">
                  Where the money goes:
                </p>
                <p className="mt-1">
                  All donations go toward training, equipment purchase and
                  maintenance, and keeping our members field-ready. Nothing is
                  wasted.
                </p>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Fraud Warning - Prominent Alert Style */}
        <section className="mt-8">
          <div className="rounded-xl border-2 border-amber-600/40 bg-amber-50/80 p-6 shadow-md">
            <div className="flex items-start gap-4">
              <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-amber-600 text-white">
                <AlertTriangle className="size-5" aria-hidden />
              </div>
              <div className="flex-1">
                <h2 className="text-lg font-bold text-amber-950">
                  BC SAR groups do not solicit funds by telephone.
                </h2>
                <p className="mt-2 text-sm text-amber-900">
                  If someone calls you claiming to raise money for search and
                  rescue, do not donate. Verify directly with us first.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Supporters Section - Grouped by Category */}
        <section className="mt-10">
          <Card className="border-zinc-200/80 bg-white/85">
            <CardHeader>
              <CardTitle>Our Supporters</CardTitle>
              <CardDescription>
                Organizations and community partners who make our work possible.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-8">
              {(Object.keys(supportersByCategory) as Array<keyof typeof supportersByCategory>).map(
                (category) => (
                  <div key={category}>
                    <h3 className="mb-4 text-lg font-semibold text-zinc-900">
                      {category}
                    </h3>
                    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                      {supportersByCategory[category].map((supporter) => (
                        <article
                          key={supporter.name}
                          className="rounded-xl border border-zinc-200 bg-white p-4"
                        >
                          <div className="relative h-28 w-full overflow-hidden rounded-md bg-zinc-50">
                            <Image
                              src={supporter.file}
                              alt={supporter.name}
                              fill
                              className="object-contain p-2"
                              sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 95vw"
                            />
                          </div>
                          <p className="mt-3 text-sm font-semibold leading-snug">
                            {supporter.name}
                          </p>
                          <p className="mt-1 text-xs uppercase tracking-wide text-zinc-500">
                            {supporter.category}
                          </p>
                        </article>
                      ))}
                    </div>
                  </div>
                )
              )}
            </CardContent>
          </Card>
        </section>

        {/* Funding Context */}
        <section className="mt-8">
          <Card className="border-zinc-200/80 bg-white/80">
            <CardContent className="pt-6">
              <p className="text-sm leading-relaxed text-zinc-700">
                As a not-for-profit society, LSAR funds operations through
                donations, sponsorship, gaming grants, and community funding
                opportunities. Every contribution — corporate, private, or in-kind
                — directly supports our ability to respond.
              </p>
            </CardContent>
          </Card>
        </section>
      </main>
    </div>
  );
}
