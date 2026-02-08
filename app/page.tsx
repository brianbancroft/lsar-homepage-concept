import Link from "next/link";
import { ArrowRight, Binoculars, ChevronDown, Heart, Phone, ShieldCheck, Users } from "lucide-react";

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

const pathways = [
  {
    id: "curious",
    icon: Binoculars,
    title: "What do we actually do?",
    description:
      "Ground search, rope rescue, swiftwater ops, and why your neighbour volunteers weekends for it.",
    action: "Find out",
    href: "/about",
    isEmergency: false,
  },
  {
    id: "join",
    icon: Users,
    title: "Join the team",
    description:
      "Pick your path — field ops, rope work, logistics, or behind-the-scenes. We'll tell you what it actually takes.",
    action: "See the paths",
    href: "/join",
    isEmergency: false,
  },
  {
    id: "emergency",
    icon: Phone,
    title: "Someone is lost or hurt",
    description:
      "Call 911. That's it. Don't wait. Don't search alone. Don't feel bad about calling.",
    action: "Call 911",
    href: "tel:911",
    isEmergency: true,
  },
  {
    id: "donate",
    icon: Heart,
    title: "Fund the gear, fund the training",
    description:
      "Every dollar goes to equipment, courses, and keeping 35 volunteers ready to move at 2 AM.",
    action: "Donate",
    href: "/donate",
    isEmergency: false,
  },
] as const;

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-[#1a3a2e] via-[#0f1f19] to-black px-4 text-white">
        {/* Topographic texture overlay */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.15]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />

        {/* Content */}
        <div className="relative z-10 mx-auto max-w-4xl text-center lg:text-left">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-emerald-200/70">
            Ladysmith Search & Rescue
          </p>

          <h1 className="mt-4 text-4xl font-black tracking-tight sm:text-5xl lg:text-7xl">
            When someone is missing, we move.
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-zinc-300 lg:mx-0 lg:text-xl">
            Volunteer ground search and rescue serving Ladysmith and area.
            We train year-round. We respond 24/7. Rescue is always free.
          </p>

          {/* CTA Buttons */}
          <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row lg:justify-start">
            <a
              href="tel:911"
              className={cn(
                buttonVariants({ size: "lg" }),
                "bg-red-600 text-white hover:bg-red-700 font-bold text-base px-8 py-6"
              )}
            >
              I need help — Call 911
            </a>
            <button
              onClick={() => {
                document.getElementById('pathways')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "border-white/30 bg-transparent text-white hover:bg-white/10 hover:text-white text-base px-8 py-6"
              )}
            >
              Learn what we do
            </button>
          </div>

          {/* Trust line */}
          <div className="mt-6 flex items-center justify-center gap-2 text-sm text-emerald-100/80 lg:justify-start">
            <ShieldCheck className="size-5" aria-hidden />
            <span>
              Rescue is free in British Columbia. Calling early helps us find you faster.
            </span>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <ChevronDown className="size-8 text-white/50" aria-hidden />
        </div>
      </section>

      {/* Main content wrapper */}
      <main className="bg-[radial-gradient(circle_at_top,rgba(196,221,234,0.45),transparent_45%),linear-gradient(180deg,#f8fafc_0%,#eef3f7_100%)] dark:bg-[radial-gradient(circle_at_top,rgba(30,58,80,0.3),transparent_45%),linear-gradient(180deg,oklch(0.18_0_0)_0%,oklch(0.145_0_0)_100%)] text-zinc-900 dark:text-zinc-100">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
          <section id="pathways" className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-4">
            {pathways.map((pathway) => {
              const Icon = pathway.icon;

              return (
                <Card
                  key={pathway.id}
                  className={cn(
                    "h-full transition-transform duration-200 hover:-translate-y-1",
                    pathway.isEmergency
                      ? "border-red-700/30 bg-red-950/95 text-white sm:col-span-2 md:col-span-1"
                      : "border-zinc-200/70 dark:border-zinc-700/50 bg-white/80 dark:bg-zinc-800/80"
                  )}
                >
                  <CardHeader>
                    <div
                      className={cn(
                        "mb-2 inline-flex size-9 items-center justify-center rounded-full",
                        pathway.isEmergency
                          ? "bg-red-600 text-white"
                          : "bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900"
                      )}
                    >
                      <Icon className="size-4" aria-hidden />
                    </div>
                    <CardTitle
                      className={cn(
                        "text-xl",
                        pathway.isEmergency && "text-white"
                      )}
                    >
                      {pathway.title}
                    </CardTitle>
                    <CardDescription
                      className={cn(
                        pathway.isEmergency && "text-red-100"
                      )}
                    >
                      {pathway.description}
                    </CardDescription>
                  </CardHeader>
                  <CardFooter>
                    {pathway.isEmergency ? (
                      <a
                        href={pathway.href}
                        className={cn(
                          buttonVariants({ variant: "destructive" }),
                          "w-full bg-red-600 text-white hover:bg-red-700"
                        )}
                      >
                        {pathway.action}
                      </a>
                    ) : (
                      <Link
                        href={pathway.href}
                        className={cn(
                          buttonVariants({ variant: "ghost" }),
                          "px-0 text-sm"
                        )}
                      >
                        {pathway.action}
                        <ArrowRight className="size-4" aria-hidden />
                      </Link>
                    )}
                  </CardFooter>
                </Card>
              );
            })}
          </section>

          <section id="curious" className="mt-12 scroll-mt-8">
            <Card className="border-zinc-200/70 dark:border-zinc-700/50 bg-white/80 dark:bg-zinc-800/80">
              <CardHeader>
                <CardTitle className="text-2xl">Curious or need non-emergency help?</CardTitle>
                <CardDescription>
                  Fast facts first. Details second.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4 text-zinc-700 dark:text-zinc-300">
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

          <section className="mt-8 pb-8">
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
        </div>
      </main>
    </div>
  );
}
