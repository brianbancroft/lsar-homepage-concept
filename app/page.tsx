import Link from "next/link";
import { ArrowRight, Heart, LifeBuoy, ShieldCheck, Users } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";

const userStories = [
  {
    id: "curious",
    icon: LifeBuoy,
    title: "I want to learn what LSAR does",
    description:
      "See what we do, what we do not do, and where non-emergency services fit.",
    action: "Explore Services",
  },
  {
    id: "join",
    icon: Users,
    title: "I want to join the team",
    description:
      "Understand training, time commitment, and the path that fits your strengths.",
    action: "See Join Paths",
  },
  {
    id: "donate",
    icon: Heart,
    title: "I want to donate and be recognized",
    description:
      "Give with confidence and see the people and groups who already support LSAR.",
    action: "Go to Donate",
    href: "/donate",
  },
] as const;

export default function Home() {
  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,rgba(196,221,234,0.45),transparent_45%),linear-gradient(180deg,#f8fafc_0%,#eef3f7_100%)] text-zinc-900">
      <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        <section className="overflow-hidden rounded-3xl border border-zinc-200/70 bg-white/85 p-7 shadow-xl shadow-zinc-300/25 backdrop-blur-sm sm:p-10">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-zinc-500">
            Ladysmith Search and Rescue
          </p>
          <h1 className="mt-3 max-w-3xl text-4xl font-black tracking-tight text-zinc-900 sm:text-6xl">
            When someone is missing, we move.
          </h1>
          <p className="mt-5 max-w-2xl text-pretty text-lg leading-relaxed text-zinc-700">
            We are volunteer ground search and rescue members serving Ladysmith and
            area. We train year-round. We respond 24/7.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a href="tel:911" className={cn(buttonVariants({ size: "lg" }))}>
              Emergency: Call 911
            </a>
            <Link
              href="/donate"
              className={cn(buttonVariants({ variant: "outline", size: "lg" }))}
            >
              Donate to LSAR
            </Link>
          </div>
          <div className="mt-8 flex items-center gap-2 text-sm text-zinc-600">
            <ShieldCheck className="size-4" aria-hidden />
            <span>
              You do not pay for rescue in British Columbia. Call early. It helps.
            </span>
          </div>
        </section>

        <section className="mt-8 grid gap-4 md:grid-cols-3">
          {userStories.map((story) => {
            const Icon = story.icon;

            return (
              <Card
                key={story.id}
                className="h-full border-zinc-200/70 bg-white/80 transition-transform duration-200 hover:-translate-y-1"
              >
                <CardHeader>
                  <div className="mb-2 inline-flex size-9 items-center justify-center rounded-full bg-zinc-900 text-white">
                    <Icon className="size-4" aria-hidden />
                  </div>
                  <CardTitle className="text-xl">{story.title}</CardTitle>
                  <CardDescription>{story.description}</CardDescription>
                </CardHeader>
                <CardFooter>
                  {story.href ? (
                    <Link
                      href={story.href}
                      className={cn(
                        buttonVariants({ variant: "ghost" }),
                        "px-0 text-sm"
                      )}
                    >
                      {story.action}
                      <ArrowRight className="size-4" aria-hidden />
                    </Link>
                  ) : (
                    <a
                      href={`#${story.id}`}
                      className={cn(
                        buttonVariants({ variant: "ghost" }),
                        "px-0 text-sm"
                      )}
                    >
                      {story.action}
                      <ArrowRight className="size-4" aria-hidden />
                    </a>
                  )}
                </CardFooter>
              </Card>
            );
          })}
        </section>

        <section id="curious" className="mt-12 scroll-mt-8">
          <Card className="border-zinc-200/70 bg-white/80">
            <CardHeader>
              <CardTitle className="text-2xl">Curious or need non-emergency help?</CardTitle>
              <CardDescription>
                Fast facts first. Details second.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4 text-zinc-700">
              <p>
                LSAR is a non-profit society with more than 30 members. We train for
                ground search, rope rescue, and swiftwater response.
              </p>
              <p>
                We also offer the AdventureSmart program to help people make safer
                choices before heading outdoors.
              </p>
              <p>
                Non-emergency requests and public education inquiries can be sent to
                lsar@ladysmithsearchandrescue.com.
              </p>
              <p className="text-sm text-zinc-500">
                Placeholder: additional non-emergency service details and public
                workshop schedule.
              </p>
            </CardContent>
          </Card>
        </section>

        <section id="join" className="mt-8 scroll-mt-8">
          <Card className="border-zinc-200/70 bg-white/80">
            <CardHeader>
              <CardTitle className="text-2xl">Interested in joining?</CardTitle>
              <CardDescription>
                Pick a path. See what it takes.
              </CardDescription>
            </CardHeader>
            <CardContent className="grid gap-4 md:grid-cols-2">
              <div className="rounded-xl border border-zinc-200 bg-white p-4">
                <h3 className="font-semibold">Operational Pathways</h3>
                <ul className="mt-2 space-y-1 text-sm text-zinc-700">
                  <li>Ground search</li>
                  <li>Swiftwater</li>
                  <li>Rope rescue</li>
                  <li>Tracking and navigation</li>
                </ul>
              </div>
              <div className="rounded-xl border border-zinc-200 bg-white p-4">
                <h3 className="font-semibold">Support Pathways</h3>
                <ul className="mt-2 space-y-1 text-sm text-zinc-700">
                  <li>Team logistics</li>
                  <li>Fundraising and community events</li>
                  <li>Admin and behind-the-scenes operations</li>
                </ul>
              </div>
              <div className="rounded-xl border border-zinc-200 bg-white p-4 md:col-span-2">
                <h3 className="font-semibold">Training and commitment</h3>
                <p className="mt-2 text-sm text-zinc-700">
                  Members complete GSAR training (75 hours), then continue with weekly
                  practice and specialized courses. Typical task volume is 20-25 per
                  year, often nights and weekends.
                </p>
                <p className="mt-2 text-sm text-zinc-500">
                  Placeholder: updated application form and intake timeline.
                </p>
              </div>
            </CardContent>
          </Card>
        </section>

        <section className="mt-8">
          <Card className="border-zinc-200/70 bg-zinc-900 text-zinc-100">
            <CardHeader>
              <CardTitle className="text-2xl text-white">Support saves time. Time saves lives.</CardTitle>
              <CardDescription className="text-zinc-300">
                Donations fund training, equipment, and readiness.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Link href="/donate" className={cn(buttonVariants({ variant: "secondary" }))}>
                Open Donate Page
              </Link>
            </CardContent>
          </Card>
        </section>
      </main>
    </div>
  );
}
