import Image from "next/image";
import Link from "next/link";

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
  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_right,rgba(247,209,164,0.42),transparent_45%),linear-gradient(180deg,#fbf8f2_0%,#f2ede2_100%)] text-zinc-900">
      <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        <section className="rounded-3xl border border-zinc-200/80 bg-white/85 p-7 shadow-xl shadow-amber-200/30 sm:p-10">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-zinc-500">
            Donate to LSAR
          </p>
          <h1 className="mt-3 max-w-3xl text-4xl font-black tracking-tight sm:text-5xl">
            Your support shows up in the field.
          </h1>
          <p className="mt-4 max-w-2xl text-zinc-700">
            Every donation helps with training, team readiness, and equipment.
            Nothing is wasted.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href="tel:2507341897" className={cn(buttonVariants({ size: "lg" }))}>
              Call: 250-734-1897
            </a>
            <Link
              href="/"
              className={cn(buttonVariants({ variant: "outline", size: "lg" }))}
            >
              Back to Home
            </Link>
          </div>
        </section>

        <section className="mt-8 grid gap-4 md:grid-cols-2">
          <Card className="border-zinc-200/80 bg-white/80">
            <CardHeader>
              <CardTitle>How to donate</CardTitle>
              <CardDescription>Mail or contact us directly.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-2 text-sm text-zinc-700">
              <p>
                Ladysmith Search and Rescue<br />
                P.O. Box 1808<br />
                Ladysmith, BC, Canada V9G 1B4
              </p>
              <p>
                Cash and equipment donations are welcome. We appreciate every one.
              </p>
            </CardContent>
          </Card>

          <Card className="border-zinc-200/80 bg-white/80">
            <CardHeader>
              <CardTitle>Important fraud warning</CardTitle>
              <CardDescription>From BCSARA policy.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-2 text-sm text-zinc-700">
              <p>
                BC SAR groups do not solicit funds by telephone.
              </p>
              <p>
                If someone calls claiming to raise money for SAR, verify before you
                donate.
              </p>
            </CardContent>
          </Card>
        </section>

        <section className="mt-10">
          <Card className="border-zinc-200/80 bg-white/85">
            <CardHeader>
              <CardTitle>Supporters We Recognize</CardTitle>
              <CardDescription>
                Existing supporter assets and names carried over from the current site.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {supporters.map((supporter) => (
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
            </CardContent>
          </Card>
        </section>
      </main>
    </div>
  );
}
