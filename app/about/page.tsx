import Link from "next/link";
import {
  Compass,
  Mountain,
  Waves,
  Footprints,
  MapPin,
  GraduationCap,
  ChevronDown,
  Mail,
  MapPinned,
  Phone
} from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { cn } from "@/lib/utils";

const disciplines = [
  {
    icon: Compass,
    title: "Ground Search",
    description:
      "The core. Grid searches, containment, hasty teams. When someone's missing, this is what deploys first.",
  },
  {
    icon: Mountain,
    title: "Rope Rescue",
    description:
      "Cliffs, steep terrain, places where gravity works against you. Technical rope systems to get people out.",
  },
  {
    icon: Waves,
    title: "Swiftwater",
    description:
      "River and flood response. Fast water doesn't wait and neither do we.",
  },
  {
    icon: Footprints,
    title: "Tracking",
    description:
      "Reading the ground. Boot prints, broken branches, the trail someone didn't know they left.",
  },
  {
    icon: MapPin,
    title: "Navigation",
    description:
      "We teach it, we live it. Map, compass, GPS — knowing exactly where you are when it matters.",
  },
  {
    icon: GraduationCap,
    title: "AdventureSmart",
    description:
      "Community education program. Helping people not need us in the first place.",
  },
] as const;

const myths = [
  {
    question: "I'll get charged for a rescue",
    answer:
      "No. Rescue is free in BC. Always. We are volunteers funded by donations and grants. You will never receive a bill for being found.",
  },
  {
    question: "I should wait before calling",
    answer:
      "No. Call early. Delays cost time and time costs lives. If someone is overdue or you think they're in trouble, call 911 immediately.",
  },
  {
    question: "I should try to find them myself first",
    answer:
      "No. You'll contaminate the search area. Call 911 and stay put. Let trained searchers do what they're trained to do.",
  },
  {
    question: "SAR only does wilderness rescues",
    answer:
      "We go where we're tasked. Urban, rural, backcountry. If someone needs to be found, we're equipped to respond.",
  },
  {
    question: "Volunteers aren't real professionals",
    answer:
      "75+ hours of base training. Ongoing specialized courses. We train constantly. Our volunteers meet the same standards as paid SAR teams across BC.",
  },
] as const;

export const metadata = {
  title: "About | Ladysmith Search and Rescue",
  description:
    "Learn about LSAR: who we are, what we do, and how 35 volunteers respond 24/7 to search and rescue calls in Ladysmith and surrounding area.",
};

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,rgba(196,221,234,0.45),transparent_45%),linear-gradient(180deg,#f8fafc_0%,#eef3f7_100%)] text-zinc-900">
      <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        {/* Hero Section */}
        <section className="overflow-hidden rounded-3xl border border-zinc-200/70 bg-white/85 p-7 shadow-xl shadow-zinc-300/25 backdrop-blur-sm sm:p-10">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-zinc-500">
            About LSAR
          </p>
          <h1 className="mt-3 max-w-3xl text-4xl font-black tracking-tight text-zinc-900 sm:text-6xl">
            35 volunteers. One job.
          </h1>
          <div className="mt-5 max-w-3xl space-y-4 text-lg leading-relaxed text-zinc-700">
            <p>
              We are a volunteer ground search and rescue team serving Ladysmith, BC
              and the surrounding area. Founded in 1963, we respond 24/7 to find people
              who are lost, injured, or in distress.
            </p>
            <p>
              As members of the BC Search and Rescue Association (BCSARA), our ~35
              volunteers maintain professional standards, train year-round, and deploy
              when called — day or night, rain or shine.
            </p>
            <p className="font-semibold text-zinc-900">
              Rescue is free in British Columbia. No one pays for being found.
            </p>
          </div>
        </section>

        {/* Disciplines Section */}
        <section className="mt-12">
          <div className="mb-6">
            <h2 className="text-3xl font-bold tracking-tight text-zinc-900">
              What we do
            </h2>
            <p className="mt-2 text-lg text-zinc-600">
              Six core disciplines. One unified response.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {disciplines.map((discipline) => {
              const Icon = discipline.icon;

              return (
                <Card
                  key={discipline.title}
                  className="border-zinc-200/70 bg-white/80 transition-transform duration-200 hover:-translate-y-1"
                >
                  <CardHeader>
                    <div className="mb-2 inline-flex size-10 items-center justify-center rounded-full bg-zinc-900 text-white">
                      <Icon className="size-5" aria-hidden />
                    </div>
                    <CardTitle className="text-xl">{discipline.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm leading-relaxed text-zinc-700">
                      {discipline.description}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </section>

        {/* Myths Section */}
        <section className="mt-12">
          <div className="mb-6">
            <h2 className="text-3xl font-bold tracking-tight text-zinc-900">
              Common misconceptions
            </h2>
            <p className="mt-2 text-lg text-zinc-600">
              What people get wrong about search and rescue.
            </p>
          </div>

          <Card className="border-zinc-200/70 bg-white/80">
            <CardContent className="pt-6">
              <Accordion type="single" collapsible className="w-full">
                {myths.map((myth, index) => (
                  <AccordionItem key={index} value={`item-${index}`}>
                    <AccordionTrigger className="text-left font-semibold">
                      {myth.question}
                    </AccordionTrigger>
                    <AccordionContent className="text-zinc-700">
                      {myth.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </CardContent>
          </Card>
        </section>

        {/* Contact Section */}
        <section className="mt-12">
          <div className="mb-6">
            <h2 className="text-3xl font-bold tracking-tight text-zinc-900">
              Get in touch
            </h2>
            <p className="mt-2 text-lg text-zinc-600">
              For non-emergency inquiries and public education.
            </p>
          </div>

          <Card className="border-zinc-200/70 bg-white/80">
            <CardContent className="pt-6">
              <div className="space-y-6">
                <div className="rounded-xl border-2 border-red-200 bg-red-50 p-4">
                  <p className="flex items-center gap-2 font-bold text-red-900">
                    <Phone className="size-5" aria-hidden />
                    This is not an emergency line
                  </p>
                  <p className="mt-2 text-sm text-red-800">
                    For emergencies, always call <strong>911</strong>. The contact
                    information below is for non-emergency inquiries only.
                  </p>
                </div>

                <div className="grid gap-6 sm:grid-cols-2">
                  <div className="flex gap-3">
                    <Mail className="size-5 shrink-0 text-zinc-500" aria-hidden />
                    <div>
                      <p className="font-semibold text-zinc-900">Email</p>
                      <a
                        href="mailto:lsar@ladysmithsearchandrescue.com"
                        className="text-sm text-zinc-700 underline decoration-zinc-300 underline-offset-2 hover:decoration-zinc-500"
                      >
                        lsar@ladysmithsearchandrescue.com
                      </a>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <Phone className="size-5 shrink-0 text-zinc-500" aria-hidden />
                    <div>
                      <p className="font-semibold text-zinc-900">Phone (non-emergency)</p>
                      <a
                        href="tel:+12507341897"
                        className="text-sm text-zinc-700 underline decoration-zinc-300 underline-offset-2 hover:decoration-zinc-500"
                      >
                        (250) 734-1897
                      </a>
                    </div>
                  </div>

                  <div className="flex gap-3 sm:col-span-2">
                    <MapPinned className="size-5 shrink-0 text-zinc-500" aria-hidden />
                    <div>
                      <p className="font-semibold text-zinc-900">Mailing address</p>
                      <p className="text-sm text-zinc-700">
                        P.O. Box 1808<br />
                        Ladysmith, BC V9G 1B4
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-6 pt-6 border-t border-zinc-200">
                  <p className="text-sm text-zinc-600">
                    Interested in joining our team or supporting our work?
                  </p>
                  <div className="mt-3 flex flex-wrap gap-3">
                    <Link
                      href="/join"
                      className={cn(buttonVariants({ variant: "default" }))}
                    >
                      Learn about joining
                    </Link>
                    <Link
                      href="/donate"
                      className={cn(buttonVariants({ variant: "outline" }))}
                    >
                      Support LSAR
                    </Link>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>
      </main>
    </div>
  );
}
